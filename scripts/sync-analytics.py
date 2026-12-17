"""在 GitHub Actions 上把 GA4 / GSC 数据同步成工作台可读的快照。

为什么需要它：工作台运行的沙箱到 Google API 的 TCP 443 不通，但 GitHub
Actions 的机器可以出网。于是让 Actions 每天取一次数，写成
data/analytics/latest.json 提交到本仓库；工作台通过已有的 GitHub 后台
通道读取该文件，等于「自动从后台抓取」，不需要手工导入、上传表格或换服务器。

凭据只来自 Actions Secret（GA4_SERVICE_ACCOUNT_JSON），不写进仓库、
不打印到日志、不回传前端。Secret 未配置时安静跳过，不制造失败通知。

用法（由 workflow 调用）：
    python3 scripts/sync-analytics.py
"""
import datetime
import json
import os
import sys
import time
import urllib.parse

import jwt
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "analytics", "latest.json")
TOKEN_URL = "https://oauth2.googleapis.com/token"
GA4_URL = "https://analyticsdata.googleapis.com/v1beta/properties/{}:runReport"
GSC_URL = "https://www.googleapis.com/webmasters/v3/sites/{}/searchAnalytics/query"
GSC_SITEMAPS = "https://www.googleapis.com/webmasters/v3/sites/{}/sitemaps"
TIMEOUT = 20


def log(msg):
    print("[analytics-sync] " + msg, flush=True)


def fail(msg):
    log("失败：" + msg)
    sys.exit(1)


class SyncError(Exception):
    """单组取数失败：不影响另一组，原因会写进快照 errors，如实呈现给工作台。"""


def service_account():
    raw = os.environ.get("GA4_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw:
        log("未配置 Secret GA4_SERVICE_ACCOUNT_JSON，跳过本次同步（不产生失败通知）。")
        sys.exit(0)
    try:
        d = json.loads(raw)
    except ValueError:
        fail("Secret 不是合法 JSON，请粘贴服务账号密钥文件的完整内容")
    for k in ("client_email", "private_key", "token_uri"):
        if not d.get(k):
            fail("Secret 缺少字段 " + k)
    return d


def access_token(cred, scope):
    now = int(time.time())
    claims = {"iss": cred["client_email"], "scope": scope,
              "aud": TOKEN_URL, "iat": now, "exp": now + 3600}
    assertion = jwt.encode(claims, cred["private_key"], algorithm="RS256")
    r = requests.post(TOKEN_URL, data={
        "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
        "assertion": assertion,
    }, timeout=TIMEOUT)
    if r.status_code != 200:
        fail("换取 access_token 失败 HTTP %s：%s（检查密钥是否有效、系统时间是否准确）"
             % (r.status_code, r.text[:220]))
    return r.json()["access_token"]


def oauth_access_token():
    """可选通道：用用户自己的 OAuth refresh token 换 access token。

    GA4 与 GSC 网页端目前都拒绝把服务账号邮箱加进用户列表（Google 侧已知问题），
    但用「用户本人」授权拿到的 token 天然具备这两个产品的数据读取权限，
    无需任何加用户操作。凭据仍只来自 Actions Secret，不打印、不写进仓库。
    """
    refresh = os.environ.get("GOOGLE_REFRESH_TOKEN", "").strip()
    cid = os.environ.get("GOOGLE_OAUTH_CLIENT_ID", "").strip()
    secret = os.environ.get("GOOGLE_OAUTH_CLIENT_SECRET", "").strip()
    if not cid or not secret:
        fail("已配置 GOOGLE_REFRESH_TOKEN，但缺少 GOOGLE_OAUTH_CLIENT_ID / "
             "GOOGLE_OAUTH_CLIENT_SECRET（OAuth Playground 齿轮面板里可复制这两个值）")
    r = requests.post(TOKEN_URL, data={
        "grant_type": "refresh_token", "refresh_token": refresh,
        "client_id": cid, "client_secret": secret,
    }, timeout=TIMEOUT)
    if r.status_code != 200:
        fail("刷新 OAuth 令牌失败 HTTP %s：%s（检查 client id/secret 是否与 Playground 一致、"
             "refresh token 是否已失效；失效时重新走一次 Playground 授权）"
             % (r.status_code, r.text[:220]))
    return r.json()["access_token"]


def oauth_identity(token):
    """诊断用：确认 refresh token 实际代表哪个 Google 账号、能看见哪些 GA4 账号。

    GA4 报 403 时，「授权账号」和「在 GA4 后台加权限的账号」经常不是同一个；
    这里把身份查出来（邮箱脱敏），避免靠猜。任何探测失败都只记录、不影响取数。
    """
    try:
        r = requests.get("https://oauth2.googleapis.com/tokeninfo",
                         params={"access_token": token}, timeout=TIMEOUT)
        if r.status_code != 200:
            log("OAuth 身份探测：tokeninfo HTTP %s（不影响取数）" % r.status_code)
        else:
            d = r.json()
            email = d.get("email", "")
            masked = ((email[:3] + "***@" + email.split("@")[-1]) if "@" in email
                      else (email[:3] + "***" if email else "响应未含 email"))
            log("OAuth 身份：%s · scope=%s" % (masked, str(d.get("scope", ""))[:140]))
    except Exception as exc:  # noqa: BLE001
        log("OAuth 身份探测跳过：%s" % str(exc)[:100])
    try:
        # accountSummaries.list 接受 analytics.readonly scope，能列出该账号可见的全部
        # GA4 属性 ID；用它判断 GA4_PROPERTY_ID 是否配错、权限是否真的加到了这个账号。
        r = requests.get("https://analyticsadmin.googleapis.com/v1beta/accountSummaries",
                         params={"pageSize": 50},
                         headers={"Authorization": "Bearer " + token}, timeout=TIMEOUT)
        if r.status_code == 200:
            props = []
            for a in r.json().get("accountSummaries", []):
                for p in a.get("propertySummaries", []):
                    props.append("%s(%s)" % (p.get("displayName", "?"),
                                             p.get("property", "").split("/")[-1]))
            log("该账号可见的 GA4 属性：%s" % ("、".join(props[:20]) if props else "空列表（该账号没有可见属性）"))
        else:
            log("GA4 属性清单：HTTP %s（%s）" % (r.status_code, r.text[:120]))
    except Exception as exc:  # noqa: BLE001
        log("GA4 属性清单探测跳过：%s" % str(exc)[:100])


def token_pair():
    """优先用用户 OAuth 凭据；没配则回落到原服务账号通道，完全向下兼容。"""
    if os.environ.get("GOOGLE_REFRESH_TOKEN", "").strip():
        tok = oauth_access_token()
        log("认证方式：用户 OAuth 授权（无需把服务账号加进 GA4 / GSC 用户列表）")
        oauth_identity(tok)
        return tok, tok
    cred = service_account()
    log("服务账号：%s" % cred["client_email"])
    return (access_token(cred, "https://www.googleapis.com/auth/analytics.readonly"),
            access_token(cred, "https://www.googleapis.com/auth/webmasters.readonly"))


def ga4_report(token, prop, metrics, dimensions, order_by=None, limit=50):
    body = {"dateRanges": [{"startDate": "28daysAgo", "endDate": "today"}],
            "metrics": [{"name": m} for m in metrics],
            "dimensions": [{"name": d} for d in dimensions], "limit": str(limit)}
    if order_by:
        body["orderBys"] = [{"metric": {"metricName": order_by}, "desc": True}]
    r = requests.post(GA4_URL.format(prop), json=body, timeout=TIMEOUT,
                      headers={"Authorization": "Bearer " + token})
    if r.status_code != 200:
        raise SyncError("GA4 runReport 失败 HTTP %s：%s（OAuth 模式检查授权账号是否有该媒体资源读取权限；"
                        "服务账号模式检查是否已加入 GA4 查看者）" % (r.status_code, r.text[:220]))
    return r.json().get("rows", [])


def gsc_report(token, site, dimensions, limit=50):
    # GSC 有 2-3 天延迟，查到「今天」必然为空；与工作台口径一致：最近 28 天、截止 3 天前
    end = datetime.date.today() - datetime.timedelta(days=3)
    start = end - datetime.timedelta(days=27)
    r = requests.post(GSC_URL.format(urllib.parse.quote(site, safe="")),
                      json={"startDate": start.isoformat(), "endDate": end.isoformat(),
                            "dimensions": dimensions, "rowLimit": limit},
                      timeout=TIMEOUT, headers={"Authorization": "Bearer " + token})
    if r.status_code != 200:
        raise SyncError("GSC searchAnalytics 失败 HTTP %s：%s（OAuth 模式检查授权账号是否为该站点用户；"
                        "服务账号模式检查是否已加入 GSC 完整权限）" % (r.status_code, r.text[:220]))
    return r.json().get("rows", []), start.isoformat(), end.isoformat()


def gsc_sitemaps(token, site):
    r = requests.get(GSC_SITEMAPS.format(urllib.parse.quote(site, safe="")),
                     timeout=TIMEOUT, headers={"Authorization": "Bearer " + token})
    if r.status_code != 200:
        return []
    return r.json().get("sitemap", [])


def build():
    prop = os.environ.get("GA4_PROPERTY_ID", "").strip()
    site = os.environ.get("GSC_SITE_URL", "https://www.gdyfilm.com/").strip()
    if not prop.isdigit():
        fail("GA4_PROPERTY_ID 未配置或不是纯数字媒体资源 ID")
    log("GA4 媒体资源 %s · GSC 站点 %s" % (prop, site))

    ga4_token, gsc_token = token_pair()

    # 按组容错：GA4 与 GSC 的权限是两处独立授权，一处 403 不应让另一组数据也拿不到。
    # 失败原因写进 errors，工作台如实显示；绝不拿示例数据补齐缺的那一组。
    sources, errors, window = {}, {}, {"ga4": "28daysAgo~today"}

    try:
        # 1) 流量趋势（timeseries，结构与工作台 live.fetch_ga4_traffic 一致）
        labels, series = [], {"sessions": [], "users": [], "views": [], "leads": []}
        for r in ga4_report(ga4_token, prop,
                            ["sessions", "totalUsers", "screenPageViews", "keyEvents"], ["date"], limit=40):
            raw = r["dimensionValues"][0]["value"]
            labels.append("%s-%s-%s" % (raw[:4], raw[4:6], raw[6:8]))
            vals = [float(v["value"]) for v in r["metricValues"]]
            for k, v in zip(["sessions", "users", "views", "leads"], vals):
                series[k].append(v)
        sources["ga4_traffic"] = {"ok": True, "kind": "timeseries", "labels": labels,
                                 "series": [{"name": k, "data": v} for k, v in series.items()]}

        # 2) 访客国家
        rows = ga4_report(ga4_token, prop, ["sessions"], ["country"], order_by="sessions", limit=15)
        sources["ga4_geo"] = {"ok": True, "kind": "rank",
                              "rows": [{"name": r["dimensionValues"][0]["value"],
                                        "value": float(r["metricValues"][0]["value"])} for r in rows]}

        # 3) 样品/选型事件漏斗
        rows = ga4_report(ga4_token, prop, ["eventCount"], ["eventName"], order_by="eventCount", limit=20)
        wanted = ("selector_complete", "selector_sample_click", "generate_lead", "page_view")
        sources["samples"] = {"ok": True, "kind": "funnel",
                              "rows": [{"name": r["dimensionValues"][0]["value"],
                                        "value": float(r["metricValues"][0]["value"])} for r in rows
                                       if r["dimensionValues"][0]["value"] in wanted]}
    except SyncError as exc:
        errors["ga4"] = str(exc)
        log("GA4 组失败（3 个源本次无快照）：" + str(exc)[:220])

    def rank_rows(items):
        return [{"name": r["keys"][0], "clicks": r.get("clicks", 0),
                 "impressions": r.get("impressions", 0),
                 "ctr": round(r.get("ctr", 0) * 100, 2),
                 "position": round(r.get("position", 0), 1)} for r in items]

    try:
        # 4) 搜索词 / 落地页
        qrows, start, end = gsc_report(gsc_token, site, ["query"])
        prows, _, _ = gsc_report(gsc_token, site, ["page"])
        sources["gsc_queries"] = {"ok": True, "kind": "rank", "rows": rank_rows(qrows)}
        sources["gsc_pages"] = {"ok": True, "kind": "rank", "rows": rank_rows(prows)}
        window["gsc_start"], window["gsc_end"] = start, end

        # 5) 收录与站点地图（GSC 不提供索引原因明细，只列已提交站点地图及其状态）
        sitemaps = gsc_sitemaps(gsc_token, site)
        idx = [{"name": "已提交站点地图", "value": len(sitemaps)}]
        for s in sitemaps[:10]:
            idx.append({"name": (s.get("path") or "sitemap").split("/")[-1],
                        "value": s.get("contents", [{}])[0].get("submitted", 0) if s.get("contents") else 0})
        sources["gsc_index"] = {"ok": True, "kind": "index", "rows": idx}
    except SyncError as exc:
        errors["gsc"] = str(exc)
        log("GSC 组失败（3 个源本次无快照）：" + str(exc)[:220])

    # 两组都失败时不写空快照，避免把「同步成功」的假象传给工作台
    if not sources:
        fail("GA4 与 GSC 均未取到数据：" + "；".join("%s: %s" % (k, v[:160]) for k, v in errors.items()))

    payload = {
        "generated_at": datetime.datetime.now(datetime.timezone.utc)
                        .astimezone(datetime.timezone(datetime.timedelta(hours=8)))
                        .strftime("%Y-%m-%d %H:%M:%S"),
        "window": window,
        "sources": sources,
        "partial": bool(errors),
        "errors": errors,
    }
    counts = {k: (len(v.get("labels", [])) if v["kind"] == "timeseries" else len(v.get("rows", [])))
              for k, v in sources.items()}
    log("取数完成：" + json.dumps(counts, ensure_ascii=False))
    if errors:
        log("部分失败（已如实记录，不补齐假数据）：" + json.dumps(
            {k: v[:200] for k, v in errors.items()}, ensure_ascii=False))
    return payload


def main():
    payload = build()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    log("已写入 " + os.path.relpath(OUT, ROOT))
    # 提交由 workflow 的 git 步骤完成；此处只负责产出文件
    log("文件大小 %d 字节" % os.path.getsize(OUT))


if __name__ == "__main__":
    main()
