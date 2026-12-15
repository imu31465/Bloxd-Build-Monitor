# Changed — Bundle Modifications Report (Part 002 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `2 / 80` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 6. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L50-L57` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L62) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L50-L57)

```diff
-       var op, gp, Zp;
-       const Tp = "string" === typeof pp ? pp : "",
-         zp = "" === Tp ? null : null !== (op = null === (gp = document.getElementById(Tp)) || void 0 === gp ? void 0 : gp.closest(`[${lp.b}]`)) && void 0 !== op ? op : null,
-         Op = null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.getAttribute(lp.b)) && void 0 !== Zp ? Zp : "";
-       return {
-         placement: Ip.n.test(Op) ? Op : "",
-         adUnit: ((null === zp || void 0 === zp ? void 0 : zp.id) || Tp).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Ip.fb)
-       }
+       return DD === xD.Wb.Waiting ? 3e4 : 5e3
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L60-L81` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L65-L66) · [Before (L60-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L60-L81)

```diff
-       constructor() {
-         this.counts = new Map
-       }
-       add(pp) {
-         const op = JSON.stringify(pp),
-           gp = this.counts.get(op);
-         void 0 === gp ? (this.counts.set(op, {
-           count: pp,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : gp.ads = Math.min(gp.ads + 1, Ip.bb)
-       }
-       send() {
-         for (const {
-             count: pp,
-             ads: op
-           }
- ... (6 more removed lines; see GitHub link above)
+       constructor(DD, JD) {
+         this.line = DD, this.maxLines = JD, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L83-L90` → after: `L68-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L68-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L68-L138) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L83-L90)

```diff
-     }
- 
-     function Up(pp, op) {
-       return gp => {
-         try {
-           op(gp)
-         } catch (Zp) {
-           console.error(`AD: couldn't count ${pp}`, Zp)
+       recordsLost() {
+         this.lost = !0
+       }
+       staleLine(DD) {
+         this.lines < this.maxLines && (this.lines++, this.line(DD))
+       }
+       jobSent(DD, JD, FD) {
+         if (this.lastJobs.delete(DD), this.lastJobs.set(DD, {
+             jobId: JD,
+             sentAt: FD,
+             receivedAt: 0,
+             endedAt: 0,
+             end: null
+           }), this.lastJobs.size > 4096)
+           for (const kD of this.lastJobs.keys())
+             if (!this.staleChunks.has(kD)) {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L93-L104` → after: `L142-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L142-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L142-L159) · [Before (L93-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L93-L104)

```diff
-     }
- 
-     function rp(pp, op, gp) {
-       let Zp = 0,
-         Tp = null;
-       const zp = () => {
-         Tp = null;
-         const Op = op();
-         "function" === typeof(null === Op || void 0 === Op ? void 0 : Op.push) ? Op.push(gp): ++Zp < 120 ? Tp = setTimeout(zp, 1e3) : console.warn(`AD: no ${pp} to count ads from`)
-       };
-       return zp(), () => {
-         null !== Tp && clearTimeout(Tp)
+       anyStale() {
+         return null !== this.lastAudit && this.lastAudit.stale > 0
+       }
+       summary(DD) {
+         const JD = this.lastAudit;
+         if (null === JD) return "";
+         let FD = 0;
+         for (const sD of this.staleChunks.values()) !sD.reported && DD - sD.since >= pD(sD.flags) && FD++;
+         const kD = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
+         return ` | audit: ${JD.stale} stale, ${JD.due} due of ${JD.checked} chunks${FD>0?`, ${FD} stale unlisted`:""}${kD}`
+       }
+       foundLine(DD, JD, FD) {
+         const kD = Object.keys(dD).filter((DD => 0 !== (JD.flags & xD.Wb[DD]))).map((DD => `, ${dD[DD]}`)),
+           sD = JD.shown < 0 ? "no mesh on screen" : `mesh on screen v${JD.shown}`,
+           UD = this.lastJobs.get(DD),
+           pD = DD => `${uD(FD-DD)} s ago`,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L108-L158` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L166-L167) · [Before (L108-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L108-L158)

```diff
-     function dp() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const op = new ip;
-       let gp = !1;
-       const Zp = Up("a Prebid win", (pp => {
-           gp || function(pp, op) {
-             var gp;
-             pp.add({
-               ...Cp(null === op || void 0 === op ? void 0 : op.adUnitCode),
-               source: "prebid",
-               advertiserDomain: jp(null === op || void 0 === op || null === (gp = op.meta) || void 0 === gp ? void 0 : gp.advertiserDomains),
-               gptAdvertiserId: 0,
-               gptOrderId: 0
-             })
-           }(op, pp)
-         })),
- ... (35 more removed lines; see GitHub link above)
+     function yD(DD) {
+       return [...DD].sort(((DD, JD) => DD - JD))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L160-L163` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L169) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L160-L163)

```diff
-     var Vp = gp(7274),
-       vp = gp(7282),
-       Sp = gp(2318);
-     const Rp = "data-preroll-unseen";
+     const hD = [];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L165-L203` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L171-L174) · [Before (L165-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L165-L203)

```diff
-     function Fp() {
-       const pp = document.getElementById(Vp.f);
-       if (null === pp) return () => {};
-       let op = !1,
-         gp = null;
-       const Zp = () => {
-           if (op) return;
-           ! function(pp) {
-             const op = pp.ownerDocument.defaultView;
-             if (null === op) return;
-             const gp = (pp, Zp) => {
-               const Tp = Zp * (0, vp.i)(pp, op),
-                 zp = Tp < vp.j;
-               zp !== pp.hasAttribute(Rp) && (zp ? pp.setAttribute(Rp, "") : pp.removeAttribute(Rp));
-               for (const op of pp.children) gp(op, Tp)
-             };
- ... (23 more removed lines; see GitHub link above)
+     function rD(DD, JD, FD) {
+       return `${DD},${JD},${FD}`
+     }
+     class GD {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L205-L239` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L176-L178) · [Before (L205-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = sp, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, Op.canonicaliseZonesWhenIdle)(sp), (0, Dp.setUpGtag)({
-             tcfCmp: !0
-           }), Fp(), await (0, zp.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void Bp(window.__tcfapi);
-             let pp = 0;
-             const op = window.setInterval((() => {
-               pp++;
-               const gp = window.__tcfapi;
-               gp ? (window.clearInterval(op), Bp(gp)) : pp >= 150 && window.clearInterval(op)
-             }), 200)
-           }(), "bloxd" === Ap.siteUsed && (dp(), (0, Tp.c)() && "1" === yp.currentUrl.getSearchParam("hash") && gp.e(328).then((() => gp(42866))).then((pp => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.remote = (0, UD.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new zD((DD => {
+           this.line(DD)
+         }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L241-L246` → after: `L180-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L180-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L180-L186) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L241-L246)

```diff
-       playVideoAd(pp, op) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (op ? ` (alias: ${op})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: op
-           })
-         })), window.adStartSoPause(pp)) : (pp(), console.error("AIP ad lib not loaded, no ad playing"))
+       edit(DD, JD) {
+         var FD;
+         const kD = null !== (FD = this.pending.get(DD)) && void 0 !== FD ? FD : [];
+         kD.push({
+           editAt: JD,
+           meshJobId: 0
+         }), this.pending.set(DD, kD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L248-L249` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L188-L189) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L248-L249)

```diff
-       whenVideoAdShows(pp) {
-         return (0, Vp.b)(pp)
+       frame(DD) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, DD - this.lastFrameAt)), this.lastFrameAt = DD, this.frames++, DD - this.windowStart >= this.summaryMs && this.summarise(DD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L251-L253` → after: `L191-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L191-L204) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const pp = document.getElementById(Vp.f);
-         return null !== pp && pp.childElementCount > 0 && "none" !== getComputedStyle(pp).display
+       sent(DD, JD, FD, kD, sD, UD, xD) {
+         this.jobs.set(JD, {
+           key: DD,
+           sentAt: xD,
+           receivedAt: 0,
+           ahead: FD,
+           inFlight: kD,
+           capacity: sD,
+           jobMs: 0
+         }), this.staleMeshes.jobSent(DD, JD, xD), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, FD), this.maxCapacity = Math.max(this.maxCapacity, sD);
+         for (const uD of null !== (dD = this.pending.get(DD)) && void 0 !== dD ? dD : []) {
+           var dD;
+           UD.includes(uD.meshJobId) || (uD.meshJobId = JD)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L255-L271` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L206-L218) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const pp = document.getElementById(Vp.f);
-         if (null === pp) return;
-         const op = () => {
-           null !== pp.firstChild && pp.replaceChildren(), "none" !== pp.style.display && (pp.style.display = "none")
-         };
-         op(), this.stopKeepingCleared();
-         const gp = new MutationObserver(op);
-         gp.observe(pp, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const Zp = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), Jp);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       received(DD, JD, FD) {
+         const kD = this.jobs.get(DD);
+         void 0 !== kD && (this.roundTrips.push(FD - kD.sentAt), kD.receivedAt = FD, kD.jobMs = JD, this.staleMeshes.jobBack(kD.key, DD, FD))
+       }
+       failed(DD, JD) {
+         const FD = this.jobs.get(DD);
+         void 0 !== FD && this.staleMeshes.jobEnded(FD.key, DD, "failed", JD), this.jobs.delete(DD)
+       }
+       reassign(DD, JD, FD, kD) {
+         this.staleMeshes.jobEnded(DD, JD, "replaced", kD), this.jobs.delete(JD);
+         for (const UD of null !== (sD = this.pending.get(DD)) && void 0 !== sD ? sD : []) {
+           var sD;
+           UD.meshJobId === JD && (UD.meshJobId = FD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L274-L288` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L221-L224) · [Before (L274-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L274-L288)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
-       }
-       renderBanner(pp) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: op,
-           alias: gp
-         } = pp;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: op,
-             alias: gp
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(pp.divId), gp ? `(alias: ${gp})` : "")
+       applied(DD, JD, FD) {
+         this.staleMeshes.jobEnded(DD, JD, "shown", FD);
+         const kD = this.jobs.get(JD);
+         this.jobs.delete(JD), void 0 !== kD && this.show(DD, kD, FD, (DD => DD.meshJobId === JD))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L290-L293` → after: `L226-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L226-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L226-L237) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L290-L293)

```diff
-       clearBanner(pp) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(pp.divId)
-         })), console.log(`AD: Clearing aip banner ad ${pp.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       emptied(DD, JD, FD) {
+         if (this.staleMeshes.emptied(DD, FD), !JD) return;
+         const kD = {
+           key: DD,
+           sentAt: FD,
+           receivedAt: FD,
+           ahead: 0,
+           inFlight: 0,
+           capacity: 0,
+           jobMs: 0
+         };
+         this.show(DD, kD, FD, (() => !0))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L295-L298` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L239-L240) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(pp, op) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(pp.divId, op)
-         }))
+       stale(DD, JD, FD, kD, sD) {
+         this.staleMeshes.stale(DD, JD, FD, kD, sD)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L300-L305` → after: `L242-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L242-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L242-L291) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(pp, op) {
-             op.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       audited(DD, JD, FD, kD) {
+         this.staleMeshes.audited(DD, JD, FD, kD)
+       }
+       recordsLost(DD) {
+         this.staleMeshes.recordsLost(), this.line(`${DD} core records lost to a full log`)
+       }
+       line(DD) {
+         if (this.remote) {
+           if (200 === eD && (eD++, (0, UD.h)("remesh", "line cap (200) reached: no more remesh lines this page")), eD > 200) return;
+           eD++
+         }(0, UD.h)("remesh", DD)
+       }
+       show(DD, JD, FD, kD) {
+         const sD = this.pending.get(DD);
+         if (!sD) return;
+         const UD = sD.filter((sD => !kD(sD) || (this.record(DD, sD.editAt, JD, FD), !1)));
+ ... (34 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L309` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L330) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L309)

```diff
-   7274: (pp, op, gp) => {
+   44137: (DD, JD, FD) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L314-L315` → after: `L334-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L334-L338) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L314-L315)

```diff
-       j: () => bp,
-       m: () => ip
+       i: () => ZD,
+       k: () => ED,
+       m: () => ND,
+       p: () => aD,
+       t: () => CD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L317-L324` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L340-L342) · [Before (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L317-L324)

```diff
-     var Zp = gp(7282);
-     const Tp = "preroll",
-       zp = "PrerollWaiting",
-       Op = 1e4,
-       Dp = /click the play icon/i,
-       ap = 200;
-     let Bp = 0,
-       Ip = null;
+     var kD = FD(44145),
+       sD = FD(39),
+       UD = FD(10);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L326-L329` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L344-L348) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L326-L329)

```diff
-     function lp() {
-       return {
-         waiting: Bp > 0,
-         newest: Ip
+     function xD(DD, JD) {
+       for (let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; FD + JD.length <= DD.length; FD++) {
+         let kD = 0;
+         for (; kD < JD.length && DD[FD + kD] === JD[kD];) kD++;
+         if (kD === JD.length) return FD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L333-L340` → after: `L357-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L357-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L357-L405) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L333-L340)

```diff
-     function bp() {
-       const pp = document.getElementById(Tp);
-       return null === pp ? null : jp(pp).filter(qp).map((pp => ({
-         width: pp.clientWidth,
-         height: pp.clientHeight,
-         state: pp.ended ? "ended" : Cp(pp) ? "playing" : "paused",
-         playedS: pp.currentTime
-       })))
+     function jD(DD) {
+       const JD = xD("ABCDEFGHIJKLMNOPQRSTUVWXYZ", DD);
+       return -1 === JD ? DD : "abcdefghijklmnopqrstuvwxyz" [JD]
+     }
+ 
+     function tD(DD, JD, FD, kD) {
+       for (let sD = 0; sD < kD.length; sD++)
+         if (FD - JD === kD[sD].length && xD(DD, kD[sD], JD) === JD) return !0;
+       return !1
+     }
+ 
+     function eD(DD, JD) {
+       const FD = xD(DD, "://");
+       if (-1 === FD) return DD;
+       let kD = "";
+       for (let xD = 0; xD < FD; xD++) kD += jD(DD[xD]);
+ ... (33 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L344-L351` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L411-L420) · [Before (L344-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L344-L351)

```diff
-       const op = [...pp.querySelectorAll("video")];
-       for (const gp of pp.querySelectorAll("iframe")) {
-         let pp = null;
-         try {
-           pp = gp.contentDocument
-         } catch {}
-         null !== pp && op.push(...jp(pp))
-       }
+       return "(" === DD || ")" === DD || "@" === DD || "," === DD || " " === DD || "\t" === DD
+     }
+ 
+     function GD(DD, JD) {
+       let FD = JD;
+       for (; FD > 0 && !rD(DD[FD - 1]);) FD--;
+       let kD = JD;
+       for (; kD < DD.length && !rD(DD[kD]);) kD++;
+       let sD = "";
+       for (let UD = FD; UD < kD; UD++) sD += DD[UD];
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L355-L356` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L438-L441) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L355-L356)

```diff
-     function qp(pp) {
-       return pp.clientWidth > 1 && pp.clientHeight > 1
+     function qD(DD, JD) {
+       let FD = "";
+       for (let kD = JD.index + JD[0].length; kD < DD.length; kD++) FD += DD[kD];
+       return FD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L359-L360` → after: `L444-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L444-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L444-L455) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L359-L360)

```diff
-     function Cp(pp) {
-       return !pp.paused && pp.currentTime > 0
+     function ID(DD, JD) {
+       return 0 === xD(JD[0], sD.e) ? function(DD, JD) {
+         if (function(DD, JD) {
+             const FD = "blob:",
+               kD = JD.index - 5;
+             let sD = 0;
+             for (; kD >= 0 && sD < 5 && DD[kD + sD] === FD[sD];) sD++;
+             return 5 === sD
+           }(DD, JD)) return "blob:" + sD.e;
+         const FD = (0, UD.l)(UD.X, nD, [qD(DD, JD)]);
+         return sD.e + (null === FD ? "" : FD[1])
+       }(DD, JD) : eD(JD[0], DD)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L366-L422` → after: `L458-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L458-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L458-L472) · [Before (L366-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L366-L422)

```diff
-     function dp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op,
-         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ip;
-       const lp = document.getElementById(Tp);
-       if (null === lp) return pp(!0), () => {};
-       const bp = {
-         opened: null,
-         shown: null
-       };
-       Ip = bp;
-       let dp = !1;
-       const Vp = pp => {
-         dp || (dp = !0, bp.opened = {
-           why: pp,
-           at: performance.now()
-         }, clearTimeout(Pp), Bp--, 0 === Bp && lp.classList.remove(zp))
- ... (41 more removed lines; see GitHub link above)
+     function cD(DD, JD) {
+       let FD = 0;
+       for (; FD < BD.length && BD[FD].origin !== JD[0];) FD++;
+       if (FD === BD.length) return ID(DD, JD);
+       const kD = (0, UD.l)(UD.X, LD, [qD(DD, JD)]),
+         sD = null === kD ? "" : function(DD) {
+           let JD = DD.length,
+             FD = 0;
+           for (; FD < fD.length && JD > fD.length && DD[JD - fD.length + FD] === fD[FD];) FD++;
+           FD === fD.length && (JD -= fD.length);
+           let kD = "",
+             sD = !1;
+           for (let UD = 0; UD < JD; UD++) {
+             let JD = DD[UD];
+             "+" === JD ? JD = " " : "%" === JD && (JD = "2" === DD[UD + 1] && "0" === DD[UD + 2] ? " " : "_", UD += 2), -1 !== xD(SD, JD) ? (kD += JD, sD = !1) : sD || (kD += "_", sD = !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L424-L434` → after: `L474-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L474-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L474-L543) · [Before (L424-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L424-L434)

```diff
-         },
-         kp = pp => {
-           let op = !1;
-           for (const Tp of pp) {
-             var gp;
-             "characterData" === Tp.type && Dp.test(null !== (gp = Tp.target.textContent) && void 0 !== gp ? gp : "") && (op = !0), "attributes" === Tp.type && (null === Tp.oldValue || Tp.target.hasAttribute("autoplay") || Rp.add(Tp.target));
-             for (const pp of Tp.addedNodes) {
-               var Zp;
-               if (Dp.test(null !== (Zp = pp.textContent) && void 0 !== Zp ? Zp : "") && (op = !0), "IFRAME" === pp.nodeName) Lp(pp);
-               else if (pp.nodeType === Node.ELEMENT_NODE)
-                 for (const op of pp.querySelectorAll("iframe")) Lp(op)
+           return kD
+         }(kD[1]);
+       return "" === sD ? JD[0] : BD[FD].tag + " " + sD
+     }
+ 
+     function CD(DD, JD) {
+       return (0, kD.B)(VD(DD, JD))
+     }
+ 
+     function ZD(DD, JD, FD) {
+       const UD = (0, sD.i)(DD);
+       let dD = 0;
+       for (; dD < FD && -1 === xD(UD, JD[dD]);) dD++;
+       return (0, kD.k)(VD(UD, dD < FD ? JD[dD] : null))
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L437-L449` → after: `L546-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L546-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L546-L555) · [Before (L437-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L437-L449)

```diff
-           op && Sp("clickToPlay")
-         },
-         Mp = new MutationObserver(kp);
-       yp(lp);
-       for (const Zp of lp.querySelectorAll("iframe")) Lp(Zp);
-       Bp++, lp.classList.add(zp);
-       const np = setInterval((() => {
-         if (kp(Mp.takeRecords()), !vp) {
-           for (const pp of lp.querySelectorAll("iframe")) Lp(pp);
-           if ((0, Zp.e)(lp)) Sp("frame");
-           else
-             for (const pp of jp(lp))
-               if (pp.autoplay ? Fp.add(pp) : Fp.has(pp) && Rp.add(pp), qp(pp) && (Cp(pp) || Rp.has(pp) && !pp.autoplay)) return void Sp("video")
+           if (pD[4] !== sD) return {
+             reader: "inline",
+             frame: TD("inline", uD[0])
+           }
+         } else if (null !== jD) {
+           const DD = -1 !== xD(uD[0], "userscript") || -1 !== xD(uD[0], ".user.js");
+           return {
+             reader: DD ? "userscript" : "inline",
+             frame: TD(DD ? "userscript" : "eval", uD[0])
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L451-L470` → after: `L557-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L557-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L557-L562) · [Before (L451-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L451-L470)

```diff
-       }), ap);
-       let Xp = -1 / 0;
-       const mp = () => {
-           Xp = Date.now()
-         },
-         Wp = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const Zp of Wp) Zp.addEventListener("resize", mp);
-       window.addEventListener("orientationchange", mp);
-       const cp = Date.now(),
-         Gp = cp + op + rp,
-         wp = () => {
-           const op = Xp + Up - Date.now();
-           op > 0 && Date.now() < Gp ? Pp = setTimeout(wp, Math.min(op, Gp - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-cp)/1e3}s, letting it take clicks`), Vp("bound"), pp(!1))
-         };
-       let Pp = setTimeout(wp, op);
-       const Hp = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+         uD = (0, UD.l)(UD.X, JD, [DD])
+       }
+       const pD = dD ? "own" : "unknown";
+       return {
+         reader: pD,
+         frame: pD
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L474` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L617-L620) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L474)

```diff
-   7282: (pp, op, gp) => {
+   44145: (DD, JD, FD) => {
+     function kD(DD) {
+       return "string" !== typeof DD || 2 !== DD.length && ":" !== DD[2] ? null : DD[0] + DD[1]
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L477-L478` → after: `L626-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L626-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L626-L634) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L477-L478)

```diff
-       i: () => zp,
-       j: () => Zp
+       g: () => CD,
+       k: () => TD,
+       o: () => mD,
+       p: () => dD,
+       q: () => xD,
+       t: () => UD,
+       x: () => bD,
+       y: () => ZD,
+       z: () => uD
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L480-L481` → after: `L636-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L636-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L636-L675) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L480-L481)

```diff
-     const Zp = .05,
-       Tp = .25;
+     const sD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function UD(DD) {
+       if (function(DD) {
+           for (let JD = 0; JD < sD.length; JD++)
+             if (DD === sD[JD]) return !0;
+           return !1
+         }(DD)) return !1;
+       const JD = kD(DD);
+       return "op" === JD || "ep" === JD || "wi" === JD || "pp" === JD || "fp:call" === DD || "fp:t" === DD
+     }
+ 
+     function xD(DD) {
+       return "fp" === kD(DD) && !UD(DD)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L484-L485` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L678) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L484-L485)

```diff
-       const gp = Number.parseFloat(op.getComputedStyle(pp).opacity);
-       return Number.isNaN(gp) ? 1 : gp
+       return DD[JD] >= "\ud800" && DD[JD] <= "\udbff" && JD + 1 < DD.length && DD[JD + 1] >= "\udc00" && DD[JD + 1] <= "\udfff" ? 2 : 1
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L489-L491` → after: `L682-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L682-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L682-L692) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L489-L491)

```diff
-       let Zp = 1,
-         Tp = pp;
-       for (; null !== Tp;) Zp *= zp(Tp, gp), Tp = Tp === op ? null : Tp.parentElement;
+       return 2 === FD ? 4 : DD[JD] <= "\x7f" ? 1 : DD[JD] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function yD(DD, JD, FD) {
+       let kD = 0;
+       for (; kD < JD;) {
+         const JD = tD(DD, kD),
+           sD = eD(DD, kD, JD);
+         if (sD > FD) break;
+         FD -= sD, kD += JD
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L496-L503` → after: `L715-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L715-L725) · [Before (L496-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L496-L503)

```diff
-       const op = pp.ownerDocument.defaultView;
-       if (null === op) return !1;
-       const gp = op.innerWidth * op.innerHeight * Tp;
-       for (const Tp of pp.querySelectorAll("iframe")) {
-         var zp;
-         if (!(Tp.clientWidth * Tp.clientHeight < gp || !1 === (null === (zp = Tp.checkVisibility) || void 0 === zp ? void 0 : zp.call(Tp, {
-             visibilityProperty: !0
-           }))) && Op(Tp, pp, op) >= Zp) return !0
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof DD) return "t";
+       const FD = rD(DD, 0);
+       if (null === FD || DD.length - FD.where > pD) return "t";
+       let kD = "";
+       for (let pD = FD.where; pD < DD.length; pD++) kD += DD[pD];
+       if (!jD(kD)) return "t";
+       let sD = 2;
+       for (let pD = 0; pD < DD.length;) {
+         const JD = tD(DD, pD);
+         sD += eD(DD, pD, JD), pD += JD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L505` → after: `L727-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L727-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L727-L761) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L505)

```diff
-       return !1
+       if (sD <= JD) return `t ${DD}`;
+       const UD = zD(DD),
+         xD = JD - 2 - (DD.length - UD);
+       if (xD < FD.where) return "t";
+       const dD = yD(DD, UD, xD);
+       let uD = "t ";
+       for (let pD = 0; pD < dD; pD++) uD += DD[pD];
+       for (let pD = UD; pD < DD.length; pD++) uD += DD[pD];
+       return uD
+     }
+     const BD = 62;
+ 
+     function LD(DD) {
+       let JD = "so:";
+       const FD = yD(DD, DD.length, BD - JD.length);
+       for (let kD = 0; kD < FD; kD++) JD += DD[kD];
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L4)

```diff
-   7306: (pp, op, gp) => {
+   7353: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L7-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L7-L8) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L7-L9)

```diff
-       c: () => ap,
-       g: () => bp,
-       h: () => Op,
+       e: () => DF,
+       i: () => wJ,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L11` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L10-L12) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L11)

```diff
-       p: () => qp
+       n: () => yF,
+       p: () => eF,
+       t: () => RJ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13-L33` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L14-L50) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L13-L33)

```diff
-     var Zp = gp(1817),
-       Tp = gp(7312);
-     const zp = "skyblock_hub";
- 
-     function Op() {
-       var pp;
-       const op = (0, Zp.b)();
-       return op.gameNameWithVariation !== zp || null === op.websocketUrl ? null : `${op.websocketUrl} ${null!==(pp=op.lobbyName)&&void 0!==pp?pp:""}`
-     }
-     const Dp = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(3289);
+     const sD = Function.prototype.toString,
+       UD = RegExp.prototype.exec,
+       xD = Reflect.apply,
+       dD = Function.prototype.call,
+       uD = Function.prototype.apply,
+       pD = Function.prototype.bind,
+       zD = Object.defineProperty,
+       jD = Uint8Array;
+     let tD, eD;
+     try {
+       tD = globalThis.crypto, eD = void 0 === tD || null === tD ? void 0 : tD.getRandomValues
+     } catch {}
+     const yD = "bloxdBindApply";
+     let hD;
+     try {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L35-L36` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L52-L53) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L35-L36)

```diff
-     function bp() {
-       Bp.clear(), Ip = null
+     function CD(DD, JD) {
+       return DD === `function ${JD}() { [native code] }` || DD === `function ${JD}() {\n    [native code]\n}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L39-L70` → after: `L60-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L60-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L60-L93) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L39-L70)

```diff
-     function jp(pp, op, gp, Zp) {
-       var zp, bp;
-       const jp = Op();
-       if (null === jp) return;
-       jp !== Ip && (Bp.clear(), Ip = jp);
-       const qp = (0, Tp.k)(pp, {}),
-         Cp = "string" === typeof qp.opts ? qp.opts : null,
-         ip = "string" === typeof qp.top ? qp.top : null,
-         Up = JSON.stringify(null !== (zp = qp.around) && void 0 !== zp ? zp : null),
-         rp = function(pp) {
-           var op;
-           const gp = null === (op = (0, Tp.k)(pp, null)) || void 0 === op ? void 0 : op.leaderboard;
-           return "string" === typeof gp ? gp : ""
-         }(Cp),
-         dp = null !== (bp = Dp.get(rp)) && void 0 !== bp ? bp : ap;
-       let Vp = lp.get(dp);
- ... (16 more removed lines; see GitHub link above)
+     function iD(DD, JD, FD) {
+       if (TD === bD && qD === LD && ! function() {
+           const DD = nD;
+           return cD >= GD && (ID(eD, tD, [DD]), cD = 0), DD[cD++] < 256 / rD
+         }()) return function(DD, JD, FD) {
+         return ID(DD, JD, FD ?? 0)
+       }(...arguments);
+       if (TD === ZD || qD === SD) return xD(DD, JD, FD);
+       let kD;
+       TD = ZD;
+       try {
+         qD === BD && (qD = fD, qD = function() {
+           const DD = xD(sD, xD, []);
+           if (CD(DD, "apply")) return SD;
+           if (null === xD(UD, /\(\.\.\.arguments\)/, [DD]) && null === xD(UD, /^function\s*\(\.\.\.[\w$]+\)/, [DD])) return SD;
+           if ("function" !== typeof hD || "function" !== typeof dD || "function" !== typeof uD || "function" !== typeof pD || "function" !== typeof zD || "function" !== typeof eD || "function" !== typeof jD || !CD(xD(sD, dD, []), "call") || !CD(xD(sD, uD, []), "apply") || !CD(xD( … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L74-L75` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L98) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L74-L75)

```diff
-       const pp = lp;
-       return lp = new Map, pp
+       return (mD === xD ? 0 : 3) + TD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L96-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L101-L103) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L96-L103)

```diff
-     function Ip(pp, op, gp) {
-       if ("string" !== typeof pp) return op;
-       try {
-         const gp = JSON.parse(pp);
-         return gp && "object" === typeof gp ? gp : op
-       } catch (Zp) {
-         return void 0 !== gp && console.error(`Couldn't parse ${gp}`, Zp), op
-       }
+     function ED() {
+       const DD = KD();
+       return mD = xD, DD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L107` → after: `L107-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L107-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L107-L132) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L107)

```diff
-       return Ip(pp, null, "a leaderboard's rows")
+       mD = DD >= 3 ? iD : xD, TD = DD % 3
+     }
+     const MD = Function.prototype.toString,
+       ND = Object.getOwnPropertyDescriptor,
+       aD = Object.prototype.hasOwnProperty,
+       RD = RegExp.prototype.exec,
+       HD = TextEncoder.prototype.encodeInto,
+       oD = String.prototype.startsWith,
+       gD = Number.prototype.toString,
+       vD = WeakMap.prototype.get,
+       PD = WeakMap.prototype.set,
+       lD = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
+       OD = new TextEncoder,
+       QD = new Uint8Array(1024),
+       XD = 9999999,
+       wD = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L111-L115` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L137) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L111-L115)

```diff
-       var gp, Zp;
-       return null !== op && void 0 !== op ? op : {
-         status: null !== (gp = pp.status) && void 0 !== gp ? gp : "loading",
-         entries: null !== (Zp = pp.entries) && void 0 !== Zp ? Zp : []
-       }
+       return "load" === JD ? `wb:${DD}` : `wb:${DD}:${JD}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L118-L119` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L140-L146) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L118-L119)

```diff
-     function jp(pp, op) {
-       return "number" === typeof pp && Number.isFinite(pp) && pp > 0 ? pp : op
+     function FJ(DD) {
+       if (DD.length < 2 || "w" !== DD[0] || "b" !== DD[1]) return null;
+       if (2 === DD.length) return "load";
+       if (3 === DD.length || ":" !== DD[2]) return null;
+       let JD = 3;
+       for (; JD < DD.length && ":" !== DD[JD];) JD++;
+       return JD === DD.length ? "load" : kJ(DD, JD + 1, "ahead") ? "ahead" : kJ(DD, JD + 1, "reload") ? "reload" : "optional"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L122-L128` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L149-L171) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L122-L128)

```diff
-     function qp(pp, op) {
-       const gp = jp(pp.size, 1);
-       let Zp = jp(pp.width, jp(2.5 * gp, 2.5)),
-         Tp = jp(pp.height, jp(3.75 * gp, 3.75));
-       Number.isFinite(zp * Tp / Zp) && Number.isFinite(Op * Zp / Tp) || (Zp = 2.5, Tp = 3.75);
-       const Dp = Tp / Zp,
-         ap = Math.max(1, Math.min(zp, op / Dp));
+     function kJ(DD, JD, FD) {
+       if (DD.length - JD !== FD.length) return !1;
+       for (let kD = 0; kD < FD.length; kD++)
+         if (DD[JD + kD] !== FD[kD]) return !1;
+       return !0
+     }
+ 
+     function sJ(DD) {
+       return "load" === FJ(DD)
+     }
+     const UJ = Function.prototype.toString,
+       xJ = Object.getOwnPropertyDescriptor,
+       dJ = RegExp.prototype.exec,
+       uJ = Object.prototype.hasOwnProperty,
+       pJ = Set.prototype.has,
+       zJ = WeakMap.prototype.get,
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L130-L135` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L173-L177) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L130-L135)

```diff
-         width: Zp,
-         height: Tp,
-         layoutWidth: Math.max(zp, Op / Dp),
-         layoutHeight: Math.max(Op, zp * Dp),
-         pixelWidth: Math.round(ap),
-         pixelHeight: Math.round(Math.max(1, Math.min(op, ap * Dp)))
+         code: DD,
+         holder: JD,
+         key: FD,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${FD}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L139-L234` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L181-L182) · [Before (L139-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L139-L234)

```diff
-     function Cp(pp, op, gp, Op, Ip, lp) {
-       pp.setTransform(1, 0, 0, 1, 0, 0), pp.fillStyle = Tp.E.defaultNameTagBackground, pp.fillRect(0, 0, op, gp), pp.scale(op / Op.layoutWidth, gp / Op.layoutHeight), pp.translate((Op.layoutWidth - zp) / 2, 0),
-         function(pp, op, gp, zp) {
-           var Op, Ip, lp, bp;
-           const {
-             top: jp,
-             around: qp,
-             showPlayerText: Cp,
-             localPlayerDbId: rp
-           } = gp, {
-             whiteUiText: dp,
-             grayUiText: Vp,
-             yellowUiText: vp
-           } = Tp.E;
-           pp.textBaseline = "middle";
-           const Sp = function(op, gp, Zp, Tp, zp, Op) {
- ... (80 more removed lines; see GitHub link above)
+     function GJ() {
+       return hJ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L237-L238` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L187-L188) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L237-L238)

```diff
-     function ip(pp, op) {
-       return Array.isArray(pp) ? pp.slice(0, op).filter((pp => pp && Number.isFinite(pp.rank) && Number.isFinite(pp.value))) : []
+     function SJ() {
+       return LJ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L242-L259` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L198-L201) · [Before (L242-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L242-L259)

```diff
-       const gp = [];
-       let Zp = !1;
-       return pp.forEach(((Tp, zp) => {
-         if (null !== op && Tp.value === op.value) return void gp.push(op.rank);
-         const Op = zp > 0 && Tp.value === pp[zp - 1].value;
-         Op || (Zp = 0 === zp && 1 !== Tp.rank), gp.push(Op && !Zp ? gp[zp - 1] : Tp.rank)
-       })), gp
-     }
-   },
-   40636: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Zp
-     });
-     const Zp = {
-       Nametag: 1,
-       MultilineText: 2,
- ... (2 more removed lines; see GitHub link above)
+       for (let FD = DD; void 0 !== FD && null !== FD; FD = eJ(FD)) {
+         const DD = xJ(FD, JD);
+         if (DD) return DD
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L261-L272` → after: `L203-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L203-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L203-L256) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L261-L272)

```diff
-   },
-   40642: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => fp,
-       d: () => Gp,
-       e: () => Hp
-     });
-     var Zp = gp(40725),
-       Tp = gp(7306),
-       zp = gp(1735),
-       Op = gp(40646);
-     const Dp = 32;
+     const IJ = [rJ("in", GJ, "instantiate", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("is", GJ, "instantiateStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("co", GJ, "compile", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("cs", GJ, "compileStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("mo", GJ, "Module", {
+       isConstructor: !0,
+       tier: "punished",
+       onNamespace: !0
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L275` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L259-L264) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L275)

```diff
-       return Array.from(pp).length
+       let JD;
+       try {
+         const FD = tJ(globalThis, DD);
+         JD = "function" === typeof FD ? FD.prototype : void 0
+       } catch {}
+       return () => JD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L278-L283` → after: `L267-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L267-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L267-L275) · [Before (L278-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L278-L283)

```diff
-     function Bp(pp) {
-       const op = [""];
-       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Zp = "";
-       const Tp = () => {
-         op.push(""), gp = 0, Zp = ""
+     function CJ(DD, JD, FD) {
+       return FD.map((FD => rJ(DD, JD, FD)))
+     }
+     const ZJ = rJ("rx", cJ("HTMLCanvasElement"), "getContext"),
+       VJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       bJ = {
+         webgpu: [...CJ("gd", cJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CJ("gq", cJ("GPUQueue"), ["submit", "writeBuffer"]), ...CJ("ge", cJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CJ("gp", cJ("GPURenderPassEncoder … [truncated]
+         webgl: [...CJ("g2", cJ("WebGL2RenderingContext"), [...VJ, "drawArraysInstanced", "drawElementsInstanced"]), ZJ],
+         webgl1: [...CJ("g1", cJ("WebGLRenderingContext"), VJ), ZJ]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L285-L291` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L277-L285) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L285-L291)

```diff
-       for (const zp of pp.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(zp)) Tp();
-         else if (/^\s+$/.test(zp)) Zp += zp;
-       else if (zp.length > 0) {
-         const pp = Array.from(zp);
-         gp > 0 && gp + Zp.length + pp.length > Dp && Tp(), op[op.length - 1] += Zp, gp += Zp.length, Zp = "";
-         for (const Zp of pp) gp >= Dp && Tp(), op[op.length - 1] += Zp, gp++
+     let TJ = [];
+     const iJ = new WeakMap;
+ 
+     function mJ(DD, JD) {
+       const FD = ED();
+       try {
+         mD(jJ, iJ, [DD, JD])
+       } finally {
+         YD(FD)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L297-L382` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L289-L295) · [Before (L297-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L297-L382)

```diff
-     function lp(pp, op, gp) {
-       const Zp = "object" === typeof pp && null !== pp ? pp : {},
-         Tp = function(pp, op, gp) {
-           if (!Array.isArray(pp) || 0 === pp.length) return [];
-           const Zp = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const zp of (0, Ip.j)(pp, Ip.b.DEFAULT_FONT_SIZE, gp)) {
-             if ("text" !== zp.kind) {
-               Zp[Zp.length - 1].items.push({
-                 content: zp,
-                 chars: 1,
-                 size: {
- ... (70 more removed lines; see GitHub link above)
+     function KJ(DD) {
+       try {
+         const JD = jF(DD),
+           FD = mD(zJ, iJ, [JD]);
+         return AJ(FD, DD) ? EJ(DD, !0) : `${EJ(DD,!1)}${AD(FD??JD)}`
+       } catch {
+         return `${EJ(DD,!1)}${AD(void 0)}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L388-L390` → after: `L299-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L299-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L299-L304) · [Before (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L388-L390)

```diff
-     function qp(pp) {
-       const op = /(\d*\.?\d+)px/.exec(pp);
-       return op ? Number(op[1]) : null
+     function EJ(DD, JD) {
+       let {
+         code: FD,
+         key: kD
+       } = DD;
+       return `wh:${FD}${JD?"-dbg":""}:${kD}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L394` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L308) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L394)

```diff
-       return pp.split(/[\s,]+/).pop()
+       return Object.values(bJ).flatMap((JD => JD.map((JD => EJ(JD, DD)))))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L396-L547` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L310-L312) · [Before (L396-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L396-L547)

```diff
-     let ip = !1;
-     const Up = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(pp, op, Zp, Tp, zp, Op) {
-           if (zp <= 0 || Op <= 0 || this.fontSize <= 0) return {
-             height: 0
-           };
- ... (136 more removed lines; see GitHub link above)
+     const MJ = new Set(YJ(!0)),
+       NJ = new Set([...YJ(!1), ...MJ]),
+       aJ = EJ(ZJ, !1);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L549-L552` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L314-L315) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L549-L552)

```diff
-     function Gp(pp, op) {
-       const gp = cp.encode(JSON.stringify(op)),
-         Zp = new Uint8Array(gp.length + 1);
-       return Zp[0] = pp, Zp.set(gp, 1), Zp
+     function RJ(DD) {
+       TJ = bJ[DD]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L587-L601` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L319) · [Before (L587-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L587-L601)

```diff
-       Rp.j.load().then((() => {
-         if (pp()) return;
-         const op = "undefined" === typeof document ? (0, Op.d)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         var gp;
-         op && (gp = op.canvas, Pp.map((pp => fp(pp, gp))))
-       }))
-     }
-     let Yp = Rp.r;
- 
-     function xp() {
-       Xp.clear(), mp.clear()
+       return mD(pJ, NJ, [DD])
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L604-L606` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L322-L323) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L604-L606)

```diff
-     function Qp(pp, op) {
-       const gp = pp.get(op);
-       return void 0 !== gp && (pp.delete(op), pp.set(op, gp)), gp
+     function oJ(DD) {
+       return new Set(IJ.filter((JD => JD.tier === DD)).map((DD => `wh:${DD.code}`)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L609-L610` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L330-L331) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L609-L610)

```diff
-     function Ep(pp, op, gp) {
-       pp.set(op, gp), pp.size > yp && pp.delete(pp.keys().next().value)
+     function OJ(DD) {
+       return mD(pJ, lJ, [DD])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L613-L690` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L334-L335) · [Before (L613-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L613-L690)

```diff
-     function hp(pp, op, gp) {
-       if (pp === Fp.c.Nametag) {
-         let pp = Qp(Xp, op);
-         return void 0 === pp && (pp = (0, bp.c)(JSON.parse(op), gp, Mp), Ep(Xp, op, pp)), pp
-       }
-       if (pp === Fp.c.MultilineText) {
-         var Tp;
-         const pp = JSON.parse(op),
-           Zp = JSON.stringify(null !== (Tp = pp.box) && void 0 !== Tp ? Tp : null),
-           zp = "number" === typeof pp.shown ? pp.shown : null;
-         let Op = Qp(mp, Zp);
-         void 0 === Op && (Op = lp(pp.box, gp, Mp), Ep(mp, Zp, Op));
-         const Dp = null === zp ? null : Math.min(Math.max(0, Math.floor(zp)), Op.chars),
-           ap = Op;
-         return {
-           width: ap.width,
- ... (62 more removed lines; see GitHub link above)
+     function QJ(DD) {
+       return mD(pJ, PJ, [DD])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L693-L694` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L338-L339) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L693-L694)

```diff
-     function tp(pp, op) {
-       Wp < sp && (Wp++, console.warn(`[bloxd-wasm-client] ${pp}`, op))
+     function XJ(DD) {
+       return sJ(DD) || mD(pJ, gJ, [DD])
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L698-L700` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L342-L343) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L698-L700)

```diff
-     function fp(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+     function wJ(DD) {
+       const JD = ED();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L702-L748` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L345-L347) · [Before (L702-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L702-L748)

```diff
-         if (pp.length < 2) return [0, 0];
-         const ap = (0, Op.b)(op);
-         if (!ap) return [0, 0];
-         const Bp = Yp();
-         Bp !== np && (np = Bp, xp());
-         const [Ip] = pp, lp = kp.decode(pp.subarray(1));
-         Ip !== Fp.c.Board && Ip !== Fp.c.Leaderboard || (Mp.boardDrawn(lp, Ip === Fp.c.Leaderboard), Mp.canSeePlayerWrittenText && Mp.glyphsShown(lp));
-         const bp = Ip === Fp.c.Leaderboard && (0, zp.o)("boards") ? performance.now() : null;
-         let jp;
-         ap.save();
-         try {
-           jp = hp(Ip, lp, ap)
-         } finally {
-           ap.restore()
-         }
-         if (null === jp || !(jp.width > 0 && jp.height > 0)) return [0, 0];
- ... (31 more removed lines; see GitHub link above)
+         return sJ(DD) || vJ && XJ(DD)
+       } finally {
+         YD(JD)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L787-L788` → after: `L351-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L351-L356) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L787-L788)

```diff
-     function zp(pp) {
-       return (0, Zp.j)(pp.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     function WJ(DD, JD) {
+       let {
+         isGetter: FD
+       } = JD;
+       const kD = xJ(DD, FD ? "get" : "value");
+       return void 0 === kD ? void 0 : kD.value
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L792-L796` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L360-L364) · [Before (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L792-L796)

```diff
-       const {
-         numLines: gp,
-         charsPerLine: Zp
-       } = Tp[op];
-       return Rp(pp, gp, Zp, !1)
+       let {
+         isConstructor: FD,
+         native: kD
+       } = JD;
+       return "function" === typeof DD && (!(!FD && mD(uJ, DD, ["prototype"])) && null !== mD(dJ, kD, [mD(UJ, DD, [])]))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L803-L806` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L368-L370) · [Before (L803-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L803-L806)

```diff
-       return {
-         width: Math.min(pp, Bp) - 2 * ap,
-         height: Math.min(op, Bp) - 2 * ap
-       }
+       return AJ(DD, rJ("", (() => {}), JD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L809-L817` → after: `L382-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L382-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L382-L386) · [Before (L809-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L809-L817)

```diff
-     function lp(pp, op, gp) {
-       const Zp = Ip(pp, op),
-         {
-           numLines: zp,
-           charsPerLine: Op
-         } = Tp[gp];
-       return {
-         numLines: Math.max(1, Math.floor(zp / Dp * Zp.height)),
-         charsPerLine: Math.max(1, Math.floor(Op * Zp.width))
+     function uF() {
+       try {
+         return globalThis.WebAssembly === hJ
+       } catch {
+         return !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L821-L826` → after: `L390-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L390-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L390-L413) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L821-L826)

```diff
-     function bp(pp, op, gp, Zp) {
-       const {
-         numLines: Tp,
-         charsPerLine: zp
-       } = lp(gp, Zp, op);
-       return Rp(pp, Tp, zp, !1)
+     function pF(DD) {
+       try {
+         return function(DD) {
+           const {
+             holder: JD,
+             key: FD,
+             onNamespace: kD,
+             inSecureContext: sD
+           } = DD, UD = JD(), xD = qJ(UD, FD);
+           if (!xD) return !(sD && !0 === globalThis.isSecureContext);
+           const dD = WJ(xD, DD);
+           if (!AJ(dD, DD)) return !1;
+           if (kD) {
+             const JD = globalThis.WebAssembly;
+             if (JD !== UD && null !== JD && ("object" === typeof JD || "function" === typeof JD)) {
+               const kD = tJ(JD, FD);
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L838` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L417-L423) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L838)

```diff
-       return pp.slice(0, qp)
+       const JD = `wh:${DD.code}`;
+       if ("punished" === DD.tier) return JD;
+       try {
+         return `${JD}${AD(jF(DD))}`
+       } catch {
+         return `${JD}${AD(void 0)}`
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L845-L846` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L427-L429) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L845-L846)

```diff
-       const op = Math.max(0, rp - pp);
-       return Math.min(ip, op)
+       const JD = qJ(DD.holder(), DD.key),
+         FD = void 0 === JD ? void 0 : WJ(JD, DD);
+       return DD.onNamespace && !uF() && AJ(FD, DD) ? tJ(globalThis.WebAssembly, DD.key) : FD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L849-L850` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L432-L440) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L849-L850)

```diff
-     function Vp(pp, op) {
-       return pp.slice(0, dp(op))
+     function tF(DD) {
+       if (XJ(DD)) return 5;
+       const JD = function(DD) {
+         const JD = mD(RD, wD, [DD]);
+         return null === JD ? DD : JD[1]
+       }(DD);
+       return OJ(JD) ? 4 : QJ(DD) ? 3 : HJ(JD) ? function(DD) {
+         return mD(pJ, MJ, [DD])
+       }(JD) ? -1 : JD === aJ ? 0 : 1 : 2
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L852-L866` → after: `L442-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L442-L470) · [Before (L852-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L852-L866)

```diff
-     const vp = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       gB: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
+ 
+     function eF() {
+       const DD = function() {
+         const DD = KD();
+         return qD === BD || qD === LD ? (mD = iD, TD = VD) : mD = xD, DD
+       }();
+       try {
+         if (null === JF || !XJ(JF)) {
+           const DD = function() {
+             if (void 0 === hJ) return null;
+             let DD = uF() ? null : "wh:wa";
+             const JD = JD => {
+               null !== JD && (null === DD || tF(JD) > tF(DD)) && (DD = JD)
+             };
+             for (let FD = 0; FD < IJ.length; FD++) {
+               const DD = IJ[FD];
+ ... (13 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L868` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L472) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L868)

```diff
-     };
+     }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L871-L884` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L475-L495) · [Before (L871-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L871-L884)

```diff
-       const {
-         numLines: gp,
-         charsPerLine: Zp
-       } = vp[op];
-       return Rp(pp, gp, Zp, !1)
-     }
- 
-     function Rp(pp, op, gp, Zp, Tp) {
-       (Tp || Zp) && (pp = pp.slice(0, null !== Tp && void 0 !== Tp ? Tp : op * gp));
-       const zp = pp.split("\n");
-       if (zp.length > op && zp.splice(op, zp.length - op), !Zp)
-         for (let Op = 0; Op < zp.length; Op++) {
-           const pp = zp[Op];
-           pp.length > gp && (zp[Op] = pp.substring(0, gp), zp.length < op && zp.splice(Op + 1, 0, pp.substring(gp)))
+       if ("load" === JD) return void(FF ??= JJ(DD, JD));
+       const FD = JJ(DD, JD);
+       for (let kD = 0; kD < sF; kD++)
+         if (kF[kD] === FD) return;
+       sF < xF && (kF[sF++] = FD)
+     }
+ 
+     function hF() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== FF) return FF;
+       if (DD && eF(), null !== JF) return JF;
+       if (void 0 === hJ) return "wn:unsupported";
+       const JD = (0, kD.q)();
+       return null === JD ? function(DD) {
+         if (0 === sF) return null;
+         if (DD || null === UF) {
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L886` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/107.js#L497-L498) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/107.js#L886)

```diff
-       return zp.join("\n")
+         return UF
+       }(DD) : `wn:${JD}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108];
+ export const ids = [108, 280, 281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L6` → after: `L4-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L372) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L6)

```diff
-   7324: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       reportCarriedGlLossWait: () => Tp
+   38717: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => uD,
+       e: () => xD,
+       h: () => dD,
+       j: () => UD
+     });
+     var kD = FD(424),
+       sD = FD(38720);
+ 
+     function UD(DD) {
+       return Object.entries(DD).sort(((DD, JD) => JD[1] - DD[1]))
+     }
+ 
+     function xD(DD, JD) {
+       var FD, kD;
+ ... (353 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8` → after: `L374-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L374-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L374-L1905) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L8)

```diff
-     var Zp = gp(6567);
+     var kD = FD(1530),
+       sD = FD(66),
+       UD = FD(38478),
+       xD = FD(1710),
+       dD = FD(6738),
+       uD = FD(4106),
+       pD = FD(105),
+       zD = FD(2772),
+       jD = FD(1875),
+       tD = FD(1349);
+ 
+     function eD(DD) {
+       let {
+         show: JD,
+         onClose: FD
+       } = DD;
+ ... (1516 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12` → after: `L2254-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2254-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L2254-L2273) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L12)

```diff
-         (0, Zp.e)(pp.message, pp.code, void 0, {}, {})
+         const JD = await createImageBitmap(DD, {
+           resizeWidth: dD,
+           resizeHeight: dD,
+           resizeQuality: "high"
+         });
+         try {
+           const DD = document.createElement("canvas");
+           DD.width = dD, DD.height = dD;
+           const FD = DD.getContext("2d", {
+             willReadFrequently: !0
+           });
+           return FD.drawImage(JD, 0, 0, dD, dD),
+             function(DD) {
+               for (let JD = 0; JD < DD.length; JD += 4)
+                 if (DD[JD] > uD || DD[JD + 1] > uD || DD[JD + 2] > uD) return !1;
+               return !0
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14` → after: `L2275-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2275-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L2275-L2884) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", op)
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", JD), !1
+       }
+     }
+     var zD = FD(38503);
+     const jD = 8294400,
+       tD = .92,
+       eD = 3;
+     class yD extends Error {
+       constructor(DD) {
+         super(`The photo came out blank ${DD} times`), this.name = "BlankPhotoError"
+       }
+     }
+ 
+     function hD() {
+       (0, UD.i)(), kD.e.set({
+         screenshotMode: !0
+ ... (594 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17` → after: `L2887-L3192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2887-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/108.js#L2887-L3192) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/108.js#L17)

```diff
-   }
+   },
+   38865: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD.e,
+       g: () => xD,
+       j: () => kD.i
+     });
+     var kD = FD(38869);
+     class sD {
+       constructor(DD) {
+         this.load = DD, this.loaded = null, this.loading = null
+       }
+       run(DD) {
+         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
+           throw this.loading = null, DD
+         })), this.loading.then(DD))
+ ... (290 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 127];
+ export const ids = [109];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L510` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L28) · [Before (L4-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L510)

```diff
-     7333: (pp, op, gp) => {
-         gp.r(op), gp.d(op, {
-           default: () => gO
-         });
-         var Zp = gp(64),
-           Tp = gp(1396),
-           zp = gp.n(Tp),
-           Op = gp(2028),
-           Dp = gp(2030),
-           ap = gp(18),
-           Bp = gp(79),
-           Ip = gp(7337),
-           lp = gp(7354),
-           bp = gp(7360),
-           jp = gp(5225),
-           qp = gp(1620);
- ... (491 more removed lines; see GitHub link above)
+   9668: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       AdinPlaySdkAdaptor: () => bD
+     });
+     var kD = FD(1717),
+       sD = FD(383),
+       UD = FD(1438),
+       xD = FD(877),
+       dD = FD(5698),
+       uD = FD(5705);
+ 
+     function pD(DD) {
+       let JD = 0;
+       DD("addEventListener", 2, ((DD, FD) => {
+         if (!FD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === DD.gdprApplies && (0, dD.noteNoGdprChoiceComing)();
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L512-L523` → after: `L30-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L30-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L30-L74) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L512-L523)

```diff
-           const gp = fp(pp);
-           if (null === (op = gp.at(-1)) || void 0 === op || !op.trimEnd().endsWith("*/")) return {
-             lines: gp,
-             doc: ""
-           };
-           const Zp = gp.findLastIndex((pp => pp.startsWith("/**")));
-           return -1 === Zp ? {
-             lines: gp,
-             doc: ""
-           } : {
-             lines: fp(gp.slice(0, Zp)),
-             doc: gp.slice(Zp).join("\n")
+           sD === JD && (0, dD.updateAnalyticsConsent)(FD && !0 === (null === (kD = DD.nonIabVendorConsents) || void 0 === kD ? void 0 : kD[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
+     }
+     var zD = FD(861),
+       jD = FD(5843),
+       tD = FD(1921);
+ 
+     function eD(DD) {
+       const JD = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
+       if ("string" !== typeof JD) return "";
+       const FD = JD.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return zD.j.test(FD) ? FD : ""
+     }
+ 
+     function yD(DD) {
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L525-L532` → after: `L76-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L76-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L76-L113) · [Before (L525-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L525-L532)

```diff
-         }
- 
-         function Np(pp) {
-           var op;
-           const gp = pp.split("\n"),
-             Zp = gp.flatMap(((pp, op) => hp.test(pp) ? [op] : []));
-           let Tp = Kp(gp.slice(0, null !== (op = Zp[0]) && void 0 !== op ? op : gp.length)).doc;
-           return Zp.map(((pp, op) => {
+           of this.counts.values())(0, tD.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...DD,
+           count: JD
+         });
+         this.counts.clear()
+       }
+     }
+ 
+     function GD(DD, JD) {
+       return FD => {
+         try {
+           JD(FD)
+         } catch (kD) {
+           console.error(`AD: couldn't count ${DD}`, kD)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L534-L544` → after: `L115-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L115-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L115-L136) · [Before (L534-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L534-L544)

```diff
-             const Op = Kp(gp.slice(pp, null !== (zp = Zp[op + 1]) && void 0 !== zp ? zp : gp.length)),
-               Dp = {
-                 name: gp[pp].match(hp)[1],
-                 doc: Tp,
-                 lines: Op.lines
-               };
-             return Tp = Op.doc, Dp
-           }))
-         }
- 
-         function po(pp) {
+             DD.add({
+               ...hD(null === JD || void 0 === JD ? void 0 : JD.adUnitCode),
+               source: "prebid",
+               advertiserDomain: eD(null === JD || void 0 === JD || null === (FD = JD.meta) || void 0 === FD ? void 0 : FD.advertiserDomains),
+               gptAdvertiserId: 0,
+               gptOrderId: 0
+             })
+           }(JD, DD)
+         })),
+         sD = GD("a GPT render", (DD => {
+           FD || function(DD, JD) {
+             var FD, kD, sD, UD;
+             !1 === (null === JD || void 0 === JD ? void 0 : JD.isEmpty) && DD.add({
+               ...hD(null === (FD = JD.slot) || void 0 === FD || null === (kD = FD.getSlotElementId) || void 0 === kD ? void 0 : kD.call(FD)),
+               source: "gpt",
+               advertiserDomain: eD(null === (sD = JD.slot) || void 0 === sD || null === (UD = sD.getTargeting) || void 0 === UD ? void 0 : UD.call(sD, "hb_adomain")),
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L546-L558` → after: `L138-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L138-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L138-L179) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L546-L558)

```diff
-           const gp = pp.match(/^readonly \[([\s\S]*)\]$/);
-           return gp ? null !== (op = gp[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== op ? op : [] : null
-         }
- 
-         function oo(pp) {
-           if (!pp.startsWith("{") || !pp.endsWith("}")) return null;
-           const op = {
-               keys: [],
-               values: []
-             },
-             gp = pp => {
-               const gp = pp.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
-               gp && (op.keys.push(gp[1].startsWith('"') ? gp[1] : `"${gp[1]}"`), op.values.push(gp[2].trim()))
+           return null === (JD = DD.pbjs) || void 0 === JD ? void 0 : JD.que
+         }), GD("Prebid's wins: no listener", (() => {
+           var JD, FD;
+           null === (JD = DD.pbjs) || void 0 === JD || null === (FD = JD.onEvent) || void 0 === FD || FD.call(JD, "bidWon", kD)
+         }))),
+         xD = BD("googletag.cmd", (() => {
+           var JD;
+           return null === (JD = DD.googletag) || void 0 === JD ? void 0 : JD.cmd
+         }), GD("GPT's renders: no listener", (() => {
+           var JD, FD, kD, UD;
+           null === (JD = DD.googletag) || void 0 === JD || null === (FD = JD.pubads) || void 0 === FD || null === (kD = (UD = FD.call(JD)).addEventListener) || void 0 === kD || kD.call(UD, "slotRenderEnded", sD)
+         }))),
+         dD = setInterval((() => {
+           JD.send()
+         }), 3e5),
+         uD = (0, tD.onFlushingClientAnalyticsEvents)((() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L560-L760` → after: `L181-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L181-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L181-L234) · [Before (L560-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L560-L760)

```diff
-           let Zp = 0,
-             Tp = "";
-           for (const zp of pp.slice(1, -1)) "{[(".includes(zp) ? Zp++ : "}])".includes(zp) && Zp--, ";" === zp && 0 === Zp ? (gp(Tp), Tp = "") : Tp += zp;
-           return gp(Tp), op
-         }
- 
-         function go(pp) {
-           return pp.length > ep ? `\n\t| ${pp.join("\n\t| ")}` : pp.join(" | ")
-         }
- 
-         function Zo(pp, op) {
-           const gp = function(pp, op) {
-             return pp.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((pp, gp) => {
-               var Zp;
-               const Tp = null === (Zp = op.get(gp)) || void 0 === Zp ? void 0 : Zp.object;
-               return Tp ? go(Tp.values) : pp
- ... (185 more removed lines; see GitHub link above)
+             FD(DD, 1)
+           }(DD);
+           const sD = null !== DD.firstElementChild && function() {
+             if ((0, nD.h)()) return !0;
+             const DD = (0, nD.e)();
+             return null !== DD && performance.now() - DD.endedAt < 5e3
+           }();
+           sD && null === FD ? FD = setInterval(kD, 250) : sD || null === FD || (clearInterval(FD), FD = null)
+         },
+         sD = new MutationObserver(kD);
+       return sD.observe(DD, {
+         subtree: !0,
+         childList: !0,
+         attributeFilter: ["style", "class"]
+       }), (0, nD.o)(kD), kD(), () => {
+         JD = !0, sD.disconnect(), null !== FD && clearInterval(FD)
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L763-L817` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L239-L244) · [Before (L763-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L763-L817)

```diff
-         }
- 
-         function Ao(pp) {
-           let {
-             code: op
-           } = pp;
-           const gp = (0, Zp.useContext)(io);
-           if ((0, Zp.useContext)(ro)) return (0, qp.jsx)("code", {
-             className: "DocsInlineCode",
-             children: op
-           });
-           if (Bo().has(op)) return (0, qp.jsx)(Lo, {
-             type: op
-           });
-           const Tp = qo(op);
-           if (Tp) return (0, qp.jsx)(Op.c, {
- ... (39 more removed lines; see GitHub link above)
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JD()
+       }
+       playVideoAd(DD, JD) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JD ? ` (alias: ${JD})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: JD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L819-L852` → after: `L246-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L246-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L246-L286) · [Before (L819-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L819-L852)

```diff
-         }
-         const so = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           Jo = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function Lo(pp) {
-           let {
-             type: op
-           } = pp;
-           const gp = Bo(),
-             Tp = [];
-           for (const Zp of op.trim().matchAll(so)) {
-             const [pp, op, zp, Op, Dp] = Zp;
-             op ? Tp.push((0, qp.jsx)("span", {
-               className: "DocsTypeString",
-               children: pp
-             })) : zp && gp.has(zp) ? Tp.push((0, qp.jsx)(Xo, {
- ... (18 more removed lines; see GitHub link above)
+         })), window.adStartSoPause(DD)) : (DD(), console.error("AIP ad lib not loaded, no ad playing"))
+       }
+       whenVideoAdShows(DD) {
+         return (0, SD.c)(DD)
+       }
+       isVideoAdLayerShowing() {
+         const DD = document.getElementById(SD.h);
+         return null !== DD && DD.childElementCount > 0 && "none" !== getComputedStyle(DD).display
+       }
+       clearUnseenVideoAd() {
+         const DD = document.getElementById(SD.h);
+         if (null === DD) return;
+         const JD = () => {
+           null !== DD.firstChild && DD.replaceChildren(), "none" !== DD.style.display && (DD.style.display = "none")
+         };
+         JD(), this.stopKeepingCleared();
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L854-L971` → after: `L288-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L288-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L288-L404) · [Before (L854-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L854-L971)

```diff
-         }
-         const ko = 480,
-           Mo = 6;
-         let no = 0;
- 
-         function Xo(pp) {
-           let {
-             name: op,
-             definition: gp
-           } = pp;
-           const Tp = (0, Zp.useContext)(io),
-             zp = Io[op],
-             Dp = (0, Zp.useRef)(null),
-             ap = (0, Zp.useRef)(null),
-             Ip = (0, Zp.useRef)(null),
-             [lp, bp] = (0, Zp.useState)(!1),
- ... (102 more removed lines; see GitHub link above)
+         })), console.log("AD: Requested aip banner", document.getElementById(DD.divId), FD ? `(alias: ${FD})` : "")
+       }
+       clearBanner(DD) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(DD.divId)
+         })), console.log(`AD: Clearing aip banner ad ${DD.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       }
+       setBannerAutoRefreshEnabled(DD, JD) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(DD.divId, JD)
+         }))
+       }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(DD, JD) {
+             JD.Instances.pageManager.newPageSession(!1)
+ ... (101 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L973-L1035` → after: `L406-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L406-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L406-L422) · [Before (L973-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L973-L1035)

```diff
-         }
-         var mo = gp(937),
-           Wo = gp(7395),
-           co = gp(7398),
-           Go = gp(7403);
-         const wo = {
-           progressBar: {
-             Pg: 30,
-             Hg: .075,
-             ug: 5,
-             Yg: !1,
-             description: [{
-               str: "Click repeatedly to complete!"
-             }],
-             xg: "fa-solid fa-computer-mouse",
-             scale: 3,
- ... (47 more removed lines; see GitHub link above)
+         },
+         ZD = new WeakSet,
+         VD = new AbortController,
+         bD = DD => {
+           if (fD) return;
+           ZD.has(DD) || (ZD.add(DD), DD.addEventListener("load", (() => {
+             bD(DD)
+           }), {
+             signal: VD.signal
+           }));
+           let JD = null;
+           try {
+             JD = DD.contentDocument
+           } catch {}
+           if (null !== JD && !cD.has(JD)) {
+             cD.add(JD), CD(JD);
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1037-L1207` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L424-L427) · [Before (L1037-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L1037-L1207)

```diff
-         };
-         var Po = gp(432),
-           Ho = gp(2581);
- 
-         function uo(pp) {
-           return pp.startsWith("fa-")
-         }
-         const Yo = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           xo = {
-             text: "Text",
- ... (155 more removed lines; see GitHub link above)
+         },
+         TD = DD => {
+           let JD = !1;
+           for (const sD of DD) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1209-L1278` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L429-L430) · [Before (L1209-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L1209-L1278)

```diff
-             const Op = op[Tp],
-               Dp = {
-                 ...pp
-               };
-             if (Tp === op.length - 1) return void 0 === gp ? delete Dp[Op] : Dp[Op] = gp, Dp;
-             const ap = Zp(null !== (zp = pp[Op]) && void 0 !== zp ? zp : {}, Tp + 1);
-             return 0 === Object.keys(ap).length ? delete Dp[Op] : Dp[Op] = ap, Dp
-           };
-           return function(pp) {
-             const op = Object.keys(pp);
-             return "string" === typeof pp.str && 1 === op.length ? pp.str : pp
-           }(Zp(to(pp), 0))
-         }
- 
-         function Ko(pp, op) {
-           const gp = Qo(pp),
- ... (54 more removed lines; see GitHub link above)
+             "characterData" === sD.type && dD.test(null !== (FD = sD.target.textContent) && void 0 !== FD ? FD : "") && (JD = !0), "attributes" === sD.type && (null === sD.oldValue || sD.target.hasAttribute("autoplay") || qD.add(sD.target));
+             for (const DD of sD.addedNodes) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1280-L1329` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L432-L434) · [Before (L1280-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L1280-L1329)

```diff
-               op += null !== (Zp = Zg[zp]) && void 0 !== Zp ? Zp : zp
-             }
-           }
-           return `"${op}"`
-         }
- 
-         function zg(pp) {
-           if ("string" === typeof pp) return !0;
-           if (!pp || "object" !== typeof pp || Array.isArray(pp)) return !1;
-           const op = pp;
-           return "ProgressBar" === op.type ? "number" === typeof op.progress : "StyledKeyBinding" === op.type ? Ho.k.includes(op.action) : "string" === typeof op.icon || "string" === typeof op.str || "string" === typeof op.entityName || "string" === typeof op.translationKey
-         }
- 
-         function Og(pp) {
-           let op;
-           try {
- ... (34 more removed lines; see GitHub link above)
+               if (dD.test(null !== (kD = DD.textContent) && void 0 !== kD ? kD : "") && (JD = !0), "IFRAME" === DD.nodeName) bD(DD);
+               else if (DD.nodeType === Node.ELEMENT_NODE)
+                 for (const JD of DD.querySelectorAll("iframe")) bD(JD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1332-L6968` → after: `L437-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L437-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/109.js#L437-L510) · [Before (L1332-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/109.js#L1332-L6968)

```diff
-           if (!Array.isArray(op)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const gp = op.findIndex((pp => !zg(pp)));
-           return -1 !== gp ? {
-             parts: null,
-             error: `Part ${gp+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: op,
-             error: null
-           }
-         }
-         const Dg = 1 / mo.e.clientTicksPerSecond,
-           ag = 700,
-           Bg = {
- ... (5621 more removed lines; see GitHub link above)
+           JD && nD("clickToPlay")
+         },
+         iD = new MutationObserver(TD);
+       CD(jD);
+       for (const kD of jD.querySelectorAll("iframe")) bD(kD);
+       pD++, jD.classList.add(UD);
+       const mD = setInterval((() => {
+         if (TD(iD.takeRecords()), !fD) {
+           for (const DD of jD.querySelectorAll("iframe")) bD(DD);
+           if ((0, kD.d)(jD)) nD("frame");
+           else
+             for (const DD of eD(jD))
+               if (DD.autoplay ? ID.add(DD) : ID.has(DD) && qD.add(DD), yD(DD) && (hD(DD) || qD.has(DD) && !DD.autoplay)) return void nD("video")
+         }
+       }), uD);
+       let KD = -1 / 0;
+ ... (58 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L146` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L15) · [Before (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L146)

```diff
-   7346: pp => {
-     function op(pp) {
-       return pp instanceof Map ? pp.clear = pp.delete = pp.set = function() {
-         throw new Error("map is read-only")
-       } : pp instanceof Set && (pp.add = pp.clear = pp.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(pp), Object.getOwnPropertyNames(pp).forEach((gp => {
-         const Zp = pp[gp],
-           Tp = typeof Zp;
-         "object" !== Tp && "function" !== Tp || Object.isFrozen(Zp) || op(Zp)
-       })), pp
-     }
-     class gp {
-       constructor(pp) {
-         void 0 === pp.data && (pp.data = {}), this.data = pp.data, this.isMatchIgnored = !1
-       }
- ... (127 more removed lines; see GitHub link above)
+   7420: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD,
+       d: () => uD,
+       h: () => tD,
+       i: () => xD,
+       l: () => eD,
+       n: () => yD
+     });
+     var kD = FD(1725),
+       sD = FD(7423);
+     const UD = "skyblock_hub";
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L148-L149` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L17-L20) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L148-L149)

```diff
-     function lp(pp) {
-       return qp("(?=", pp, ")")
+     function xD() {
+       var DD;
+       const JD = (0, kD.d)();
+       return JD.gameNameWithVariation !== UD || null === JD.websocketUrl ? null : `${JD.websocketUrl} ${null!==(DD=JD.lobbyName)&&void 0!==DD?DD:""}`
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L152-L153` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L35-L36) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L152-L153)

```diff
-     function bp(pp) {
-       return qp("(?:", pp, ")*")
+     function tD() {
+       pD.clear(), zD = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L156-L157` → after: `L39-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L39-L70) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L156-L157)

```diff
-     function jp(pp) {
-       return qp("(?:", pp, ")?")
+     function eD(DD, JD, FD, kD) {
+       var UD, tD;
+       const eD = xD();
+       if (null === eD) return;
+       eD !== zD && (pD.clear(), zD = eD);
+       const yD = (0, sD.n)(DD, {}),
+         hD = "string" === typeof yD.opts ? yD.opts : null,
+         rD = "string" === typeof yD.top ? yD.top : null,
+         GD = JSON.stringify(null !== (UD = yD.around) && void 0 !== UD ? UD : null),
+         BD = function(DD) {
+           var JD;
+           const FD = null === (JD = (0, sD.n)(DD, null)) || void 0 === JD ? void 0 : JD.leaderboard;
+           return "string" === typeof FD ? FD : ""
+         }(hD),
+         LD = null !== (tD = dD.get(BD)) && void 0 !== tD ? tD : uD;
+       let SD = jD.get(LD);
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L161-L162` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L74-L75) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L161-L162)

```diff
-       for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
-       return op.map((pp => Ip(pp))).join("")
+       const DD = jD;
+       return jD = new Map, DD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L165-L171` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L96-L103) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L165-L171)

```diff
-     function Cp() {
-       for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
-       const Zp = function(pp) {
-         const op = pp[pp.length - 1];
-         return "object" === typeof op && op.constructor === Object ? (pp.splice(pp.length - 1, 1), op) : {}
-       }(op);
-       return "(" + (Zp.capture ? "" : "?:") + op.map((pp => Ip(pp))).join("|") + ")"
+     function zD(DD, JD, FD) {
+       if ("string" !== typeof DD) return JD;
+       try {
+         const FD = JSON.parse(DD);
+         return FD && "object" === typeof FD ? FD : JD
+       } catch (kD) {
+         return void 0 !== FD && console.error(`Couldn't parse ${FD}`, kD), JD
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L175` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L107) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L175)

```diff
-       return new RegExp(pp.toString() + "|").exec("").length - 1
+       return zD(DD, null, "a leaderboard's rows")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L180-L197` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L111-L115) · [Before (L180-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L180-L197)

```diff
-       let {
-         joinWith: gp
-       } = op, Zp = 0;
-       return pp.map((pp => {
-         Zp += 1;
-         const op = Zp;
-         let gp = Ip(pp),
-           Tp = "";
-         for (; gp.length > 0;) {
-           const pp = Up.exec(gp);
-           if (!pp) {
-             Tp += gp;
-             break
-           }
-           Tp += gp.substring(0, pp.index), gp = gp.substring(pp.index + pp[0].length), "\\" === pp[0][0] && pp[1] ? Tp += "\\" + String(Number(pp[1]) + op) : (Tp += pp[0], "(" === pp[0] && Zp++)
-         }
- ... (2 more removed lines; see GitHub link above)
+       var FD, kD;
+       return null !== JD && void 0 !== JD ? JD : {
+         status: null !== (FD = DD.status) && void 0 !== FD ? FD : "loading",
+         entries: null !== (kD = DD.entries) && void 0 !== kD ? kD : []
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L336` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L119) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L336)

```diff
-       "." === pp.input[pp.index - 1] && op.ignoreMatch()
+       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : JD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L340` → after: `L123-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L123-L136) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L340)

```diff
-       void 0 !== pp.className && (pp.scope = pp.className, delete pp.className)
+       const FD = eD(DD.size, 1);
+       let kD = eD(DD.width, eD(2.5 * FD, 2.5)),
+         sD = eD(DD.height, eD(3.75 * FD, 3.75));
+       Number.isFinite(UD * sD / kD) && Number.isFinite(xD * kD / sD) || (kD = 2.5, sD = 3.75);
+       const dD = sD / kD,
+         uD = Math.max(1, Math.min(UD, JD / dD));
+       return {
+         width: kD,
+         height: sD,
+         layoutWidth: Math.max(UD, xD / dD),
+         layoutHeight: Math.max(xD, UD * dD),
+         pixelWidth: Math.round(uD),
+         pixelHeight: Math.round(Math.max(1, Math.min(JD, uD * dD)))
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L343-L344` → after: `L139-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L139-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L139-L234) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L343-L344)

```diff
-     function Yp(pp, op) {
-       op && pp.beginKeywords && (pp.vl = "\\b(" + pp.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", pp.__beforeBegin = Pp, pp.keywords = pp.keywords || pp.beginKeywords, delete pp.beginKeywords, void 0 === pp.relevance && (pp.relevance = 0))
+     function hD(DD, JD, FD, xD, zD, jD) {
+       DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = sD.F.defaultNameTagBackground, DD.fillRect(0, 0, JD, FD), DD.scale(JD / xD.layoutWidth, FD / xD.layoutHeight), DD.translate((xD.layoutWidth - UD) / 2, 0),
+         function(DD, JD, FD, UD) {
+           var xD, zD, jD, tD;
+           const {
+             top: eD,
+             around: yD,
+             showPlayerText: hD,
+             localPlayerDbId: BD
+           } = FD, {
+             whiteUiText: LD,
+             grayUiText: SD,
+             yellowUiText: fD
+           } = sD.F;
+           DD.textBaseline = "middle";
+           const nD = function(JD, FD, kD, sD, UD, xD) {
+ ... (80 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L348` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L238) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L348)

```diff
-       Array.isArray(pp.illegal) && (pp.illegal = Cp(...pp.illegal))
+       return Array.isArray(DD) ? DD.slice(0, JD).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L352-L355` → after: `L242-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L242-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L242-L248) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L352-L355)

```diff
-       if (pp.match) {
-         if (pp.vl || pp.end) throw new Error("begin & end are not supported with match");
-         pp.vl = pp.match, delete pp.match
-       }
+       const FD = [];
+       let kD = !1;
+       return DD.forEach(((sD, UD) => {
+         if (null !== JD && sD.value === JD.value) return void FD.push(JD.rank);
+         const xD = UD > 0 && sD.value === DD[UD - 1].value;
+         xD || (kD = 0 === UD && 1 !== sD.rank), FD.push(xD && !kD ? FD[UD - 1] : sD.rank)
+       })), FD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L357-L359` → after: `L250-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L250-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L250-L259) · [Before (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L357-L359)

```diff
- 
-     function Ep(pp, op) {
-       void 0 === pp.relevance && (pp.relevance = 1)
+   },
+   41229: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD
+     });
+     const kD = {
+       Nametag: 1,
+       MultilineText: 2,
+       Board: 3,
+       Leaderboard: 4
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L361-L381` → after: `L261-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L261-L272) · [Before (L361-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L361-L381)

```diff
-     const hp = (pp, op) => {
-         if (!pp.beforeMatch) return;
-         if (pp.starts) throw new Error("beforeMatch cannot be used with starts");
-         const gp = Object.assign({}, pp);
-         Object.keys(pp).forEach((op => {
-           delete pp[op]
-         })), pp.keywords = gp.keywords, pp.vl = qp(gp.beforeMatch, lp(gp.vl)), pp.starts = {
-           relevance: 0,
-           contains: [Object.assign(gp, {
-             endsParent: !0
-           })]
-         }, pp.relevance = 0, delete gp.beforeMatch
-       },
-       tp = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
- 
-     function ep(pp, op) {
- ... (5 more removed lines; see GitHub link above)
+   },
+   41231: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => XD,
+       f: () => ND,
+       i: () => HD
+     });
+     var kD = FD(41328),
+       sD = FD(7420),
+       UD = FD(1633),
+       xD = FD(41240);
+     const dD = 32;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L383-L388` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L274-L275) · [Before (L383-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L383-L388)

```diff
-       function Tp(pp, gp) {
-         op && (gp = gp.map((pp => pp.toLowerCase()))), gp.forEach((function(op) {
-           const gp = op.split("|");
-           Zp[gp[0]] = [pp, fp(gp[0], gp[1])]
-         }))
-       }
+     function uD(DD) {
+       return Array.from(DD).length
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L391-L394` → after: `L278-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L278-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L278-L293) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L391-L394)

```diff
-     function fp(pp, op) {
-       return op ? Number(op) : function(pp) {
-         return tp.includes(pp.toLowerCase())
-       }(pp) ? 0 : 1
+     function pD(DD) {
+       const JD = [""];
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         kD = "";
+       const sD = () => {
+         JD.push(""), FD = 0, kD = ""
+       };
+       for (const UD of DD.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
+         if (/^\r?\n$/.test(UD)) sD();
+         else if (/^\s+$/.test(UD)) kD += UD;
+       else if (UD.length > 0) {
+         const DD = Array.from(UD);
+         FD > 0 && FD + kD.length + DD.length > dD && sD(), JD[JD.length - 1] += kD, FD += kD.length, kD = "";
+         for (const kD of DD) FD >= dD && sD(), JD[JD.length - 1] += kD, FD++
+       }
+       return JD[JD.length - 1] += kD, JD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L396-L407` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L295) · [Before (L396-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L396-L407)

```diff
-     const Kp = {},
-       Np = pp => {
-         console.error(pp)
-       },
-       po = function(pp) {
-         for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
-         console.log(`WARN: ${pp}`, ...gp)
-       },
-       oo = (pp, op) => {
-         Kp[`${pp}/${op}`] || (console.log(`Deprecated as of ${pp}. ${op}`), Kp[`${pp}/${op}`] = !0)
-       },
-       go = new Error;
+     var zD = FD(41248);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L410-L436` → after: `L298-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L298-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L298-L338) · [Before (L410-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L410-L436)

```diff
-       let {
-         key: Zp
-       } = gp, Tp = 0;
-       const zp = pp[Zp],
-         Op = {},
-         Dp = {};
-       for (let ap = 1; ap <= op.length; ap++) Dp[ap + Tp] = zp[ap], Op[ap + Tp] = !0, Tp += ip(op[ap - 1]);
-       pp[Zp] = Dp, pp[Zp]._emit = Op, pp[Zp]._multi = !0
-     }
- 
-     function To(pp) {
-       ! function(pp) {
-         pp.scope && "object" === typeof pp.scope && null !== pp.scope && (pp.beginScope = pp.scope, delete pp.scope)
-       }(pp), "string" === typeof pp.beginScope && (pp.beginScope = {
-           _wrap: pp.beginScope
-         }), "string" === typeof pp.endScope && (pp.endScope = {
- ... (11 more removed lines; see GitHub link above)
+       const kD = "object" === typeof DD && null !== DD ? DD : {},
+         sD = function(DD, JD, FD) {
+           if (!Array.isArray(DD) || 0 === DD.length) return [];
+           const kD = [{
+             width: 0,
+             height: 0,
+             y: 0,
+             items: []
+           }];
+           for (const UD of (0, zD.i)(DD, zD.d.DEFAULT_FONT_SIZE, FD)) {
+             if ("text" !== UD.kind) {
+               kD[kD.length - 1].items.push({
+                 content: UD,
+                 chars: 1,
+                 size: {
+                   x: 0,
+ ... (25 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L438-L447` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L340-L350) · [Before (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L438-L447)

```diff
-         }(pp),
-         function(pp) {
-           if (Array.isArray(pp.end)) {
-             if (pp.skip || pp.excludeEnd || pp.returnEnd) throw Np("skip, excludeEnd, returnEnd not compatible with endScope: {}"), go;
-             if ("object" !== typeof pp.endScope || null === pp.endScope) throw Np("endScope must be object"), go;
-             Zo(pp, pp.end, {
-               key: "endScope"
-             }), pp.end = rp(pp.end, {
-               joinWith: ""
-             })
+           let sD = zD.d.VERTICAL_PADDING / 2;
+           for (const UD of kD) {
+             if (0 === UD.items.length) continue;
+             const {
+               width: DD,
+               height: kD,
+               sizes: xD
+             } = (0, zD.f)(UD.items.map((DD => DD.content)), JD, FD);
+             UD.items.forEach(((DD, JD) => {
+               DD.size = xD[JD]
+             })), UD.width = DD, UD.height = kD, UD.y = sD, sD += kD + zD.d.LINE_SPACING
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L449-L509` → after: `L352-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L352-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L352-L381) · [Before (L449-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L449-L509)

```diff
-         }(pp)
-     }
- 
-     function zo(pp) {
-       function op(op, gp) {
-         return new RegExp(Ip(op), "m" + (pp.case_insensitive ? "i" : "") + (pp.unicodeRegex ? "u" : "") + (gp ? "g" : ""))
-       }
-       class gp {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(pp, op) {
-           op.position = this.position++, this.matchIndexes[this.matchAt] = op, this.regexes.push([op, pp]), this.matchAt += ip(pp) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
- ... (45 more removed lines; see GitHub link above)
+           return kD
+         }(kD.content, JD, FD);
+       let UD = 0,
+         xD = zD.d.VERTICAL_PADDING,
+         dD = 0;
+       for (const uD of sD) {
+         UD = Math.max(UD, uD.width + 2 * zD.d.HORIZONTAL_PADDING), xD += uD.height + zD.d.LINE_SPACING;
+         for (const DD of uD.items) dD += DD.chars
+       }
+       const jD = "string" === typeof kD.backgroundColor ? kD.backgroundColor : "#22283b";
+       return {
+         width: UD,
+         height: xD,
+         chars: dD,
+         draw: (DD, JD) => {
+           const kD = [];
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L550-L555` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L389-L390) · [Before (L550-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L550-L555)

```diff
-       return !!pp && (pp.endsWithParent || Oo(pp.starts))
-     }
-     class Do extends Error {
-       constructor(pp, op) {
-         super(pp), this.name = "HTMLInjectionError", this.html = op
-       }
+       const JD = /(\d*\.?\d+)px/.exec(DD);
+       return JD ? Number(JD[1]) : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L582-L592` → after: `L393-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L393-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L393-L410) · [Before (L582-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L582-L592)

```diff
-         function ip(pp) {
-           return Ip.noHighlightRe.test(pp)
-         }
- 
-         function Up(pp, op, gp) {
-           let Zp = "",
-             Tp = "";
-           "object" === typeof op ? (Zp = pp, gp = op.ignoreIllegals, Tp = op.language) : (oo("10.7.0", "highlight(lang, code, ...args) has been deprecated."), oo("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Tp … [truncated]
-           const zp = {
-             code: Zp,
-             language: Tp
+     function hD(DD) {
+       return DD.split(/[\s,]+/).pop()
+     }
+     let rD = !1;
+     const GD = {
+         debug: !1,
+         align: "center",
+         vAlign: "middle",
+         fontSize: 14,
+         fontWeight: "",
+         fontStyle: "",
+         fontVariant: "",
+         font: "Arial",
+         lineHeight: null,
+         justify: !1,
+         drawText: function(DD, JD, kD, sD, UD, xD) {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L594-L652` → after: `L412-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L412-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L412-L425) · [Before (L594-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L594-L652)

```diff
-           yp("before:highlight", zp);
-           const Op = zp.result ? zp.result : rp(zp.language, zp.code, gp);
-           return Op.code = zp.code, yp("after:highlight", Op), Op
-         }
- 
-         function rp(pp, op, Tp, zp) {
-           const ap = Object.create(null);
- 
-           function Bp() {
-             if (!yp.keywords) return void Jp.addText(Lp);
-             let pp = 0;
-             yp.keywordPatternRe.lastIndex = 0;
-             let op = yp.keywordPatternRe.exec(Lp),
-               gp = "";
-             for (; op;) {
-               gp += Lp.substring(pp, op.index);
- ... (43 more removed lines; see GitHub link above)
+           const {
+             fontStyle: dD,
+             fontVariant: uD,
+             fontWeight: pD,
+             fontSize: zD,
+             font: jD
+           } = this, tD = [dD, uD, pD, `${zD}px`, jD].filter(Boolean).join(" "), eD = [
+             [pD, `${zD}px`, hD(jD)].filter(Boolean).join(" "), `${zD}px sans-serif`
+           ], GD = DD.font, BD = function(DD, JD, FD) {
+             for (const kD of JD) {
+               DD.font = kD;
+               const JD = yD(DD.font),
+                 sD = hD(kD);
+               if (null !== JD && Math.abs(JD - FD) <= .5 && DD.font.toLowerCase().includes(sD.toLowerCase())) return kD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L654-L676` → after: `L427-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L427-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L427-L447) · [Before (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L654-L676)

```diff
-           }
- 
-           function qp(pp, op) {
-             return pp.scope && "string" === typeof pp.scope && Jp.openNode(Sp.classNameAliases[pp.scope] || pp.scope), pp.beginScope && (pp.beginScope._wrap ? (bp(Lp, Sp.classNameAliases[pp.beginScope._wrap] || pp.beginScope._wrap), Lp = "") : pp.beginScope._multi && (jp(pp.begin … [truncated]
-               parent: {
-                 value: yp
-               }
-             }), yp
-           }
- 
-           function Cp(pp, op, Zp) {
-             let Tp = function(pp, op) {
-               const gp = pp && pp.exec(op);
-               return gp && 0 === gp.index
-             }(pp.endRe, Zp);
-             if (Tp) {
- ... (7 more removed lines; see GitHub link above)
+             return null
+           }(DD, [tD, ...eD], zD);
+           BD !== tD && function(DD, JD, kD) {
+             rD || (rD = !0, Promise.resolve().then((() => FD(1585))).then((FD => {
+               let {
+                 zB: sD
+               } = FD;
+               sD(new Error("A canvas didn't take canvasTxt's font"), {
+                 font: DD,
+                 ej: JD,
+                 drawnWith: null !== kD && void 0 !== kD ? kD : "the kept font, scaled"
+               })
+             })).catch((() => {})))
+           }(tD, GD, BD);
+           const LD = yD(DD.font);
+           if (null === BD && null !== LD && LD > 0) {
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L681-L731` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L453-L461) · [Before (L681-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L681-L731)

```diff
- 
-           function ip(pp) {
-             return 0 === yp.matcher.regexIndex ? (Lp += pp[0], 1) : (Xp = !0, 0)
-           }
- 
-           function Up(pp) {
-             const gp = pp[0],
-               Zp = op.substring(pp.index),
-               Tp = Cp(yp, pp, Zp);
-             if (!Tp) return Io;
-             const zp = yp;
-             yp.endScope && yp.endScope._wrap ? (lp(), bp(gp, yp.endScope._wrap)) : yp.endScope && yp.endScope._multi ? (lp(), jp(yp.endScope, pp)) : zp.skip ? Lp += gp : (zp.returnEnd || zp.excludeEnd || (Lp += gp), lp(), zp.excludeEnd && (Lp = gp));
-             do {
-               yp.scope && Jp.closeNode(), yp.skip || yp.subLanguage || (kp += yp.relevance), yp = yp.parent
-             } while (yp !== Tp.parent);
-             return Tp.starts && qp(Tp.starts, pp), zp.returnEnd ? 0 : gp.length
- ... (35 more removed lines; see GitHub link above)
+           return this.drawLines(DD, JD, kD, sD, UD, xD, zD)
+         },
+         drawLines: function(DD, JD, FD, kD, sD, UD, xD) {
+           const dD = FD + sD,
+             uD = kD + UD;
+           let pD, zD = kD + UD / 2 + xD / 2;
+           "right" === this.align ? (pD = dD, DD.textAlign = "right") : "left" === this.align ? (pD = FD, DD.textAlign = "left") : (pD = FD + sD / 2, DD.textAlign = "center");
+           for (const eD of JD) {
+             DD.measureText(eD).width >= sD && (JD = JD.replace(eD, ""))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L733-L751` → after: `L463-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L463-L469) · [Before (L733-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L733-L751)

```diff
-           const Sp = Rp(pp);
-           if (!Sp) throw Np(Dp.replace("{}", pp)), new Error('Unknown language: "' + pp + '"');
-           const Fp = zo(Sp);
-           let Ap = "",
-             yp = zp || Fp;
-           const sp = {},
-             Jp = new Ip.__emitter(Ip);
-           ! function() {
-             const pp = [];
-             for (let op = yp; op !== Sp; op = op.parent) op.scope && pp.unshift(op.scope);
-             pp.forEach((pp => Jp.openNode(pp)))
-           }();
-           let Lp = "",
-             kp = 0,
-             Mp = 0,
-             np = 0,
- ... (3 more removed lines; see GitHub link above)
+           JD = (0, eD.R)(JD);
+           const jD = [],
+             tD = JD.split("\n"),
+             yD = this.justify ? DD.measureText("\u200a").width : 0;
+           tD.forEach((JD => {
+             let FD = DD.measureText(JD).width;
+             if (FD <= sD) jD.push(JD);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L753-L758` → after: `L471-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L471-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L471-L483) · [Before (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L753-L758)

```diff
-               for (yp.matcher.considerAll();;) {
-                 np++, Xp ? Xp = !1 : yp.matcher.considerAll(), yp.matcher.lastIndex = Mp;
-                 const pp = yp.matcher.exec(op);
-                 if (!pp) break;
-                 const gp = vp(op.substring(Mp, pp.index), pp);
-                 Mp = pp.index + gp
+               let kD = JD;
+               const UD = sD;
+               let xD, dD, uD;
+               for (FD = DD.measureText(kD).width; FD > UD;) {
+                 for (xD = 0, dD = 0, uD = ""; dD < UD;) xD++, uD = kD.substr(0, xD), dD = DD.measureText(uD).width;
+                 xD--, uD = uD.substr(0, xD);
+                 const JD = xD;
+                 if (" " !== kD.substr(xD, 1)) {
+                   for (;
+                     " " !== kD.substr(xD, 1) && 0 !== xD;) xD--;
+                   0 === xD && (xD = JD), uD = kD.substr(0, xD)
+                 }
+                 uD = this.justify ? this.justifyLine(DD, uD, yD, "\u200a", sD) : uD, kD = kD.substr(xD), FD = DD.measureText(kD).width, jD.push(uD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L760-L768` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L485) · [Before (L760-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L760-L768)

```diff
-               vp(op.substring(Mp))
-             }
-             return Jp.finalize(), Ap = Jp.toHTML(), {
-               language: pp,
-               value: Ap,
-               relevance: kp,
-               illegal: !1,
-               _emitter: Jp,
-               _top: yp
+               FD > 0 && jD.push(kD)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L770-L794` → after: `L487-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L487-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L487-L496) · [Before (L770-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L770-L794)

```diff
-           } catch (mp) {
-             if (mp.message && mp.message.includes("Illegal")) return {
-               language: pp,
-               value: ao(op),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: mp.message,
-                 index: Mp,
-                 context: op.slice(Mp - 100, Mp + 100),
-                 mode: mp.mode,
-                 resultSoFar: Ap
-               },
-               _emitter: Jp
-             };
-             if (Op) return {
- ... (9 more removed lines; see GitHub link above)
+           }));
+           const hD = this.lineHeight ? this.lineHeight : this.getTextHeight(DD, JD),
+             rD = hD * (jD.length - 1),
+             GD = rD / 2;
+           let BD = kD;
+           "top" === this.vAlign ? zD = kD + xD : "bottom" === this.vAlign ? (zD = uD - rD, BD = uD) : (BD = kD + UD / 2, zD -= GD), jD.forEach((JD => {
+             JD = JD.trim(), DD.fillText(JD, pD, zD), zD += hD
+           })), this.debug && (DD.lineWidth = 3, DD.strokeStyle = "#00909e", DD.strokeRect(FD, kD, sD, UD), DD.lineWidth = 2, DD.strokeStyle = "#f6d743", DD.beginPath(), DD.moveTo(pD, kD), DD.lineTo(pD, uD), DD.stroke(), DD.strokeStyle = "#ff6363", DD.beginPath(), DD.moveTo(FD, BD … [truncated]
+           return {
+             height: rD + hD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L798-L822` → after: `L549-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L549-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L549-L570) · [Before (L798-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L798-L822)

```diff
-         function dp(pp, op) {
-           op = op || Ip.languages || Object.keys(Zp);
-           const gp = function(pp) {
-               const op = {
-                 value: ao(pp),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: ap,
-                 _emitter: new Ip.__emitter(Ip)
-               };
-               return op._emitter.addText(pp), op
-             }(pp),
-             Tp = op.filter(Rp).filter(Ap).map((op => rp(op, pp, !1)));
-           Tp.unshift(gp);
-           const zp = Tp.sort(((pp, op) => {
-               if (pp.relevance !== op.relevance) return op.relevance - pp.relevance;
- ... (9 more removed lines; see GitHub link above)
+     function ND(DD, JD) {
+       const FD = MD.encode(JSON.stringify(JD)),
+         kD = new Uint8Array(FD.length + 1);
+       return kD[0] = DD, kD.set(FD, 1), kD
+     }
+     const aD = {
+         name: "Ag",
+         info: null,
+         colour: "default",
+         ranks: [],
+         effects: [],
+         health: .5,
+         Dp: null,
+         hideNameSeed: null
+       },
+       RD = [ND(ID.b.Nametag, aD), ND(ID.b.Nametag, {
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L825-L843` → after: `L586-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L586-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L586-L631) · [Before (L825-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L825-L843)

```diff
-         function Vp(pp) {
-           let op = null;
-           const gp = function(pp) {
-             let op = pp.className + " ";
-             op += pp.parentNode ? pp.parentNode.className : "";
-             const gp = Ip.languageDetectRe.exec(op);
-             if (gp) {
-               const op = Rp(gp[1]);
-               return op || (po(Dp.replace("{}", gp[1])), po("Falling back to no-highlight mode for this block.", pp)), op ? gp[1] : "no-highlight"
-             }
-             return op.split(/\s+/).find((pp => ip(pp) || Rp(pp)))
-           }(pp);
-           if (ip(gp)) return;
-           if (yp("before:highlightElement", {
-               el: pp,
-               language: gp
- ... (3 more removed lines; see GitHub link above)
+     function HD(DD) {
+       qD.k.load().then((() => {
+         if (DD()) return;
+         const JD = "undefined" === typeof document ? (0, xD.f)(1, 1, {
+           willReadFrequently: !0
+         }) : document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         });
+         var FD;
+         JD && (FD = JD.canvas, RD.map((DD => XD(DD, FD))))
+       }))
+     }
+     let oD = qD.v;
+ 
+     function gD() {
+       KD.clear(), ED.clear()
+ ... (30 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L846-L866` → after: `L656-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L656-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L656-L665) · [Before (L846-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L846-L866)

```diff
-           const Zp = op.textContent,
-             zp = gp ? Up(Zp, {
-               language: gp,
-               ignoreIllegals: !0
-             }) : dp(Zp);
-           pp.innerHTML = zp.value, pp.dataset.highlighted = "yes",
-             function(pp, op, gp) {
-               const Zp = op && Tp[op] || gp;
-               pp.classList.add("hljs"), pp.classList.add(`language-${Zp}`)
-             }(pp, gp, zp.language), pp.result = {
-               language: zp.language,
-               re: zp.relevance,
-               relevance: zp.relevance
-             }, zp.secondBest && (pp.secondBest = {
-               language: zp.secondBest.language,
-               relevance: zp.secondBest.relevance
- ... (5 more removed lines; see GitHub link above)
+         dD || (uD = (0, kD.r)(uD, jD, UD, xD), eD = (0, kD.z)(UD, xD), yD = Math.min(BD, LD / Math.max(eD.width, eD.height)));
+         const hD = Math.round(yD * eD.width),
+           rD = Math.round(yD * eD.height),
+           fD = yD / BD;
+         return {
+           width: hD,
+           height: rD,
+           draw: DD => {
+             GD.fontSize = tD * fD, GD.fontWeight = "bold", GD.font = "'Jetbrains Mono', monospace", GD.drawText(DD, uD, 0, (-10 - 7 * jD) * fD, hD, rD)
+           }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L868-L874` → after: `L667-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L667-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L667-L687) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L868-L874)

```diff
-         let vp = !1;
- 
-         function Sp() {
-           if ("loading" === document.readyState) return vp || window.addEventListener("DOMContentLoaded", (function() {
-             Sp()
-           }), !1), void(vp = !0);
-           document.querySelectorAll(Ip.cssSelector).forEach(Vp)
+       }(JSON.parse(JD), iD);
+       if (DD === ID.b.Leaderboard) return function(DD, JD, FD) {
+         var kD;
+         const sD = (0, fD.n)(DD.opts, nD),
+           UD = (0, fD.g)(sD, FD),
+           xD = {
+             top: (0, fD.j)(sD, (0, fD.r)(DD.top)),
+             around: null !== (kD = DD.around) && void 0 !== kD ? kD : null,
+             showPlayerText: JD.canSeePlayerWrittenText,
+             localPlayerDbId: JD.localPlayerDbId
+           };
+         return {
+           width: UD.pixelWidth,
+           height: UD.pixelHeight,
+           draw: DD => {
+             const {
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L877-L879` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L693-L696) · [Before (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L877-L879)

```diff
-         function Rp(pp) {
-           return pp = (pp || "").toLowerCase(), Zp[pp] || Zp[Tp[pp]]
-         }
+     function OD(DD, JD) {
+       YD < ZD && (YD++, console.warn(`[bloxd-wasm-client] ${DD}`, JD))
+     }
+     const QD = 2 ** Math.floor(Math.log2(cD));
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L881-L887` → after: `L698-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L698-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L698-L715) · [Before (L881-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L881-L887)

```diff
-         function Fp(pp, op) {
-           let {
-             languageName: gp
-           } = op;
-           "string" === typeof pp && (pp = [pp]), pp.forEach((pp => {
-             Tp[pp.toLowerCase()] = gp
-           }))
+     function XD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (DD.length < 2) return [0, 0];
+         const uD = (0, xD.c)(JD);
+         if (!uD) return [0, 0];
+         const pD = oD();
+         pD !== mD && (mD = pD, gD());
+         const [zD] = DD, jD = TD.decode(DD.subarray(1));
+         zD !== ID.b.Board && zD !== ID.b.Leaderboard || (iD.boardDrawn(jD, zD === ID.b.Leaderboard), iD.canSeePlayerWrittenText && iD.glyphsShown(jD));
+         const tD = zD === ID.b.Leaderboard && (0, UD.n)("boards") ? performance.now() : null;
+         let eD;
+         uD.save();
+         try {
+           eD = lD(zD, jD, uD)
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L889-L892` → after: `L717-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L717-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L717-L735) · [Before (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L889-L892)

```diff
- 
-         function Ap(pp) {
-           const op = Rp(pp);
-           return op && !op.disableAutodetect
+         if (null === eD || !(eD.width > 0 && eD.height > 0)) return [0, 0];
+         const yD = Math.min(1, cD / eD.width, cD / eD.height),
+           hD = DD => kD ? function(DD) {
+             const JD = 2 ** Math.ceil(Math.log2(DD));
+             return Math.min(QD, JD - DD > DD - JD / 2 ? JD / 2 : JD)
+           }(DD) : Math.min(cD, Math.ceil(DD * yD)),
+           [rD, GD] = [hD(eD.width), hD(eD.height)];
+         ! function(DD, JD, FD, kD, sD) {
+           const UD = Math.max(DD.width, FD),
+             xD = Math.max(DD.height, kD),
+             dD = sD || UD * xD > Math.max(VD * FD * kD, bD),
+             [uD, pD] = dD ? [FD, kD] : [UD, xD];
+           uD === DD.width && pD === DD.height ? JD.clearRect(0, 0, uD, pD) : (DD.width = uD, DD.height = pD)
+         }(JD, uD, rD, GD, FD), uD.save();
+         try {
+           const [DD, JD] = kD ? [rD / eD.width, GD / eD.height] : [yD, yD];
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L894-L899` → after: `L737-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L737-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L737-L740) · [Before (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L894-L899)

```diff
- 
-         function yp(pp, op) {
-           const gp = pp;
-           zp.forEach((function(pp) {
-             pp[gp] && pp[gp](op)
-           }))
+         if (null !== tD) try {
+           (0, sD.l)(jD, rD, GD, performance.now() - tD)
+         } catch (dD) {
+           OD("could not count a leaderboard raster", dD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L901-L978` → after: `L742-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L742-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L742-L750) · [Before (L901-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L901-L978)

```diff
-         Object.assign(pp, {
-           highlight: Up,
-           highlightAuto: dp,
-           highlightAll: Sp,
-           highlightElement: Vp,
-           highlightBlock: function(pp) {
-             return oo("10.7.0", "highlightBlock will be removed entirely in v12.0"), oo("10.7.0", "Please use highlightElement now."), Vp(pp)
-           },
-           configure: function(pp) {
-             Ip = Bo(Ip, pp)
-           },
-           initHighlighting: () => {
-             Sp(), oo("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             Sp(), oo("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (62 more removed lines; see GitHub link above)
+         return [rD, GD]
+       } catch (dD) {
+         OD("could not raster a text plane", dD);
+         try {
+           JD.width = 1
+         } catch {}
+         return [0, 0]
+       }
+     }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L980` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L752) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L980)

```diff
-   7354: (pp, op, gp) => {
+   41328: (DD, JD, FD) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L982` → after: `L754-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L754-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L754-L767) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L982)

```diff
-       e: () => lp
+       B: () => jD,
+       F: () => LD,
+       J: () => GD,
+       L: () => BD,
+       P: () => fD,
+       b: () => sD,
+       e: () => yD,
+       g: () => xD,
+       k: () => hD,
+       o: () => SD,
+       r: () => tD,
+       v: () => nD,
+       w: () => UD,
+       z: () => zD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L984-L991` → after: `L769-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L769-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L769-L785) · [Before (L984-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L984-L991)

```diff
-     const Zp = "[A-Za-z$_][0-9A-Za-z$_]*",
-       Tp = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       zp = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       Op = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       Dp = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       ap = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       Bp = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       Ip = [].concat(ap, Op, Dp);
+     var kD = FD(2673);
+     const sD = [{
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
+     }, {
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
+     }, {
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L994-L1217` → after: `L788-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L788-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L788-L802) · [Before (L994-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L994-L1217)

```diff
-       const op = pp.regex,
-         gp = Zp,
-         lp = "<>",
-         bp = "</>",
-         jp = {
-           vl: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (pp, op) => {
-             const gp = pp[0].length + pp.index,
-               Zp = pp.input[gp];
-             if ("<" === Zp || "," === Zp) return void op.ignoreMatch();
-             let Tp;
-             ">" === Zp && (((pp, op) => {
-               let {
-                 after: gp
-               } = op;
- ... (208 more removed lines; see GitHub link above)
+       return (0, kD.r)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function xD(DD, JD) {
+       const {
+         numLines: FD,
+         charsPerLine: kD
+       } = sD[JD];
+       return qD(DD, FD, kD, !1)
+     }
+     const dD = 7 / 8,
+       uD = .25,
+       pD = 8;
+ 
+     function zD(DD, JD) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1219-L1322` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L804-L805) · [Before (L1219-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L1219-L1322)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: qp,
-         exports: {
-           PARAMS_CONTAINS: sp,
-           CLASS_REFERENCE: kp
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [pp.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         width: Math.min(DD, pD) - 2 * uD,
+         height: Math.min(JD, pD) - 2 * uD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1339-L1563` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L809-L814) · [Before (L1339-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L1339-L1563)

```diff
-     function lp(pp) {
-       const op = pp.regex,
-         gp = Zp,
-         lp = "<>",
-         bp = "</>",
-         jp = {
-           vl: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (pp, op) => {
-             const gp = pp[0].length + pp.index,
-               Zp = pp.input[gp];
-             if ("<" === Zp || "," === Zp) return void op.ignoreMatch();
-             let Tp;
-             ">" === Zp && (((pp, op) => {
-               let {
-                 after: gp
- ... (209 more removed lines; see GitHub link above)
+     function jD(DD, JD, FD) {
+       const kD = zD(DD, JD),
+         {
+           numLines: UD,
+           charsPerLine: xD
+         } = sD[FD];
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1565-L1668` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L816-L817) · [Before (L1565-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L1565-L1668)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: qp,
-         exports: {
-           PARAMS_CONTAINS: sp,
-           CLASS_REFERENCE: kp
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [pp.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
+         charsPerLine: Math.max(1, Math.floor(xD * kD.width))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1673-L1723` → after: `L838-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L838-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/110.js#L838-L886) · [Before (L1673-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/110.js#L1673-L1723)

```diff
-       const op = pp.regex,
-         gp = lp(pp),
-         Op = Zp,
-         Dp = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         ap = {
-           vl: [/namespace/, /\s+/, pp.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
-           }
-         },
-         bp = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
- ... (35 more removed lines; see GitHub link above)
+       return DD.slice(0, yD)
+     }
+     const rD = 512e3,
+       GD = 64,
+       BD = rD;
+ 
+     function LD(DD) {
+       const JD = Math.max(0, BD - DD);
+       return Math.min(rD, JD)
+     }
+ 
+     function SD(DD, JD) {
+       return DD.slice(0, LD(JD))
+     }
+     const fD = {
+       book: {
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L6)

```diff
-   7369: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Cp
+   7430: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       reportCarriedGlLossWait: () => sD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L17` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/111.js#L8) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/111.js#L8-L17)

```diff
-     const Zp = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Tp = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       zp = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Op = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Dp = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       ap = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var Bp = gp(7377),
-       Ip = gp(7386);
-     const lp = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       bp = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     var kD = FD(6637);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L20` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/111.js#L11-L15) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/111.js#L20)

```diff
-       return pp.split("\n").filter((pp => pp.startsWith("## "))).map((pp => pp.replace(/^## (.+)$/gm, "$1").trim()))
+       try {
+         (0, kD.e)(DD.message, DD.code, void 0, {}, {})
+       } catch (JD) {
+         console.warn("Couldn't report the last page's WebGL context wait", JD)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L9` → after: `L4-L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L8182) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L9)

```diff
-   7377: pp => {
-     pp.exports = '# Block Names (1591 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
-   }
- };
- Object.freeze(modules);
- for (const pp in modules) Object.freeze(modules[pp]);
+     7432: (DD, JD, FD) => {
+         FD.r(JD), FD.d(JD, {
+           default: () => xd
+         });
+         var kD = FD(66),
+           sD = FD(1319),
+           UD = FD.n(sD),
+           xD = FD(1948),
+           dD = FD(1952),
+           uD = FD(18),
+           pD = FD(84),
+           zD = FD(7440),
+           jD = FD(7455),
+           tD = FD(7458),
+           eD = FD(5199),
+           yD = FD(1349);
+ ... (8163 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L5)

```diff
-   7386: pp => {
-     pp.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   7448: DD => {
+     function JD(DD) {
+       return DD instanceof Map ? DD.clear = DD.delete = DD.set = function() {
+         throw new Error("map is read-only")
+       } : DD instanceof Set && (DD.add = DD.clear = DD.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(DD), Object.getOwnPropertyNames(DD).forEach((FD => {
+         const kD = DD[FD],
+           sD = typeof kD;
+         "object" !== sD && "function" !== sD || Object.isFrozen(kD) || JD(kD)
+       })), DD
+     }
+     class FD {
+       constructor(DD) {
+         void 0 === DD.data && (DD.data = {}), this.data = DD.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114, 709];
+ export const ids = [114];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L4)

```diff
-   54930: (pp, op, gp) => {
+   7461: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L6-L12)

```diff
-       c: () => jp,
-       e: () => bp,
-       f: () => lp,
-       g: () => Bp,
-       k: () => Op,
-       o: () => Ip,
-       r: () => Dp
+       e: () => hD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L14-L34` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L17) · [Before (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L14-L34)

```diff
-     var Zp = gp(64),
-       Tp = gp(54882),
-       zp = gp(54890);
-     const Op = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Tp.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (pp => {
-           this.setStatus(pp)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = pp => (this.listeners.add(pp), () => {
-           this.listeners.delete(pp)
-         })
-       }
-       setStatus(pp) {
-         this.status = pp;
-         for (const op of this.listeners) op()
- ... (5 more removed lines; see GitHub link above)
+     const kD = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       sD = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       UD = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       xD = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       dD = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       uD = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var pD = FD(7469),
+       zD = FD(7478);
+     const jD = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       tD = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L36-L15810` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L19-L20) · [Before (L36-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L36-L15810)

```diff
-     function Dp() {
-       const [pp, op] = (0, Zp.useState)(Op.getStatus);
-       return (0, Zp.useEffect)((() => (op(Op.getStatus()), Op.subscribe((() => {
-         op(Op.getStatus())
-       })))), []), pp
-     }
- 
-     function ap(pp, op) {
-       const gp = (0, zp.L)(pp.resetsAt, op);
-       return null === gp ? "" : ` ${gp}.`
-     }
- 
-     function Bp(pp) {
-       var op;
-       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (pp.availability) {
- ... (15759 more removed lines; see GitHub link above)
+     function eD(DD) {
+       return DD.split("\n").filter((DD => DD.startsWith("## "))).map((DD => DD.replace(/^## (.+)$/gm, "$1").trim()))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L15845-L15863` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L23-L24) · [Before (L15845-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L15845-L15863)

```diff
-   function sp(pp) {
-     var op, gp, Zp;
-     return {
-       codeBlock: !0 === pp.codeBlock,
-       hasCode: "" !== (null !== (op = pp.files[null !== (gp = pp.activePath) && void 0 !== gp ? gp : ""]) && void 0 !== op ? op : "").trim(),
-       hasBigFile: Object.values(pp.files).some((pp => pp.length > qp)),
-       wantsExport: (0, Dp.v)(pp.request),
-       canAsk: !0 === pp.canAsk,
-       canRemember: !0 === (null === (Zp = pp.about) || void 0 === Zp ? void 0 : Zp.canRemember),
-       isBigRequest: (0, Op.b)(pp.request),
-       canLookUp: !0 === pp.canLookUp,
-       hasOtherFiles: Object.keys(pp.files).length > 1,
-       hasErrors: pp.errors.length > 0,
-       canChangeWorldCode: !0 === pp.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(pp.files).some(zp.g),
-       addsToEntryFile: !0 === pp.addsToEntryFile,
- ... (3 more removed lines; see GitHub link above)
+     function yD(DD) {
+       return DD.split("\n").map(((DD, JD) => 0 === JD ? DD.trim() : DD.trim().replace(/^# ?/gm, " "))).join("\n\n")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L15865-L16178` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L26-L29) · [Before (L15865-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L15865-L16178)

```diff
-   }
- 
-   function Jp(pp) {
-     var op;
-     return null !== (op = pp.prefabs) && void 0 !== op ? op : Bp.b
-   }
- 
-   function Lp(pp, op) {
-     return "deepseek" === op ? (0, Dp.d)(!0 === pp.codeBlock) : (0, Dp.r)(sp(pp))
-   }
- 
-   function kp(pp, op) {
-     var gp, Zp;
-     const Tp = sp(pp),
-       zp = !0 === Tp.canLookUp,
-       Op = (null !== (gp = null === (Zp = pp.lookups) || void 0 === Zp ? void 0 : Zp.length) && void 0 !== gp ? gp : 0) > 0,
- ... (298 more removed lines; see GitHub link above)
+     const hD = [{
+       id: "readme",
+       title: "Getting started",
+       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16180-L16207` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L31-L34) · [Before (L16180-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16180-L16207)

```diff
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           },
-           settings: {
-             type: "string",
-             description: 'The settings to change, one per line as key: value, e.g. finishBlock: "Block of Gold"'
-           },
-           path: {
-             type: "string",
- ... (12 more removed lines; see GitHub link above)
+       id: "snippets",
+       title: "Snippets",
+       content: tD,
+       subsections: eD(tD)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16209-L16227` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L36-L38) · [Before (L16209-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16209-L16227)

```diff
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
-             type: "string",
-             description: "Only the World Code to add"
-           }
-         },
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "changelog",
+       title: "Changelog",
+       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16229-L16255` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L40-L43) · [Before (L16229-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16229-L16255)

```diff
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: Op,
-           search: {
-             type: "string",
-             description: "Lines to find, copied exactly from the open code"
-           },
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
-         },
- ... (11 more removed lines; see GitHub link above)
+       id: "howTo",
+       title: "How-Tos",
+       content: jD,
+       subsections: eD(jD)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16257-L16270` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L45-L48) · [Before (L16257-L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16257-L16270)

```diff
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, by sending //export in chat. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
+       id: "apiReference",
+       title: "API Reference",
+       content: uD,
+       subsections: eD(uD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16272-L16290` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L50-L53) · [Before (L16272-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16272-L16290)

```diff
-       name: "switch_to_world_code",
-       title: "Go to World Code",
-       description: "For a code block: closes it and opens World Code, with a request waiting in World Code's AI Helper",
-       inputSchema: {
-         type: "object",
-         properties: {
-           request: {
-             type: "string",
-             description: "What to ask there; left out, it asks to add the answer's World Code part"
-           }
-         },
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "callbacks",
+       title: "Callbacks",
+       content: kD,
+       subsections: eD(kD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16292-L16318` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L55-L58) · [Before (L16292-L16318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16292-L16318)

```diff
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
-             type: "string",
-             description: "One short question"
-           },
-           choices: {
-             type: "string",
-             description: "2 to 4 short answers, one per line"
-           },
-           allow_other: {
-             type: "string",
- ... (11 more removed lines; see GitHub link above)
+       id: "clientOptions",
+       title: "Client Options",
+       content: sD,
+       subsections: eD(sD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16320-L16338` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L60-L63) · [Before (L16320-L16338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16320-L16338)

```diff
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
-             type: "string",
-             description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
-           }
-         },
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "entitySettings",
+       title: "Entity Settings",
+       content: UD,
+       subsections: eD(UD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16340-L16358` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L65-L68) · [Before (L16340-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16340-L16358)

```diff
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
-             type: "string",
-             description: "One short sentence about the game, under 120 characters"
-           }
-         },
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "mobSettings",
+       title: "Mob Settings",
+       content: xD,
+       subsections: eD(xD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16360-L16376` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L70-L73) · [Before (L16360-L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16360-L16376)

```diff
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. shop.js"
-           }
-         },
-         required: ["path"]
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "vehicleSettings",
+       title: "Vehicle Settings",
+       content: dD,
+       subsections: eD(dD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16378-L16389` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L75-L77) · [Before (L16378-L16389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16378-L16389)

```diff
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
-       }
+       id: "meshEntities",
+       title: "Mesh Entities",
+       content: '# Mesh Entities, Throwables & Node Mesh Attachment\n\nMesh entities are server-created 3D objects whose position is synced with all clients. Throwables are a specialised subset that use the engine\'s built-in projectile physics. Node mesh attachment lets you attac … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16391-L16407` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L79-L81) · [Before (L16391-L16407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16391-L16407)

```diff
-       name: "view_chunk",
-       title: "Look at blocks in the world",
-       description: "Shows the blocks in one 32 by 32 by 32 chunk of the world, layer by layer, and where the player is. Only chunks near the player can be seen",
-       inputSchema: {
-         type: "object",
-         properties: {
-           position: {
-             type: "string",
-             description: 'Any "x y z" in the chunk; left out, the chunk the player is in'
-           }
-         },
-         required: []
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "qte",
+       title: "QTEs",
+       content: '# Quick Time Events (QTEs)\n\nQTEs are interactive prompts shown to a player that require a response (clicking, holding, etc). They are triggered from server-side game code via `api.addQTE()` and the result is received via the `onPlayerFinishQTE` callback.\n\n## O … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16409-L16420` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L83-L85) · [Before (L16409-L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16409-L16420)

```diff
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
-       }
+       id: "dialogueVoices",
+       title: "Dialogue Voices",
+       content: '# Dialogue Voices\n\nEach line of [dialogue](#clientOptions-dialogue) blips once for each syllable in its speaker\'s voice, as its words appear. Give `voice` a preset\'s name, or every parameter of the synth for a voice of your own. The [Dialogue](#howTo-Dialogue) … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16422-L16438` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L87-L89) · [Before (L16422-L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16422-L16438)

```diff
-       name: "fetch_url",
-       title: "Read a docs page",
-       description: `Reads a page of Bloxd's docs as Markdown. ${Zp.j} lists every page with its link; then read the page, or the part of a long page, you need`,
-       inputSchema: {
-         type: "object",
-         properties: {
-           url: {
-             type: "string",
-             description: `${Zp.j}, or a page it links to`
-           }
-         },
-         required: ["url"]
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "particles",
+       title: "Particles",
+       content: '# Particles\n\nThese are the strings you can give to functions that take a particle effect `texture` as input:\n\n`arrow`\n`bubble`\n`critical_hit`\n`drift`\n`effect_5`\n`fishingFishSilhouette`\n`generic_2`\n`glint`\n`heart`\n`pixel_puff_6`\n`scary_face`\n`snowfla … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16440-L16460` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L91-L93) · [Before (L16440-L16460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16440-L16460)

```diff
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${zp}, to list every one of them`
-           },
-           name: {
-             type: "string",
-             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
-           }
-         },
-         required: []
- ... (5 more removed lines; see GitHub link above)
+       id: "sounds",
+       title: "Sounds & Music",
+       content: '# Sounds and Songs\n\nThis document lists all available sound effects and songs that can be used in game modes.\n\n---\n\n## Sound Effects\n\nSound effects are short audio clips (e.g., footsteps, hits, ambient sounds). Use the `playSound`, or `broadcastSound` API  … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16462-L16478` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L95-L97) · [Before (L16462-L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16462-L16478)

```diff
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
-           }
-         },
-         required: ["words"]
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "icons",
+       title: "Icons",
+       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16480-L16496` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L99-L101) · [Before (L16480-L16496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16480-L16496)

```diff
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
-         required: []
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "skins",
+       title: "Skins & Poses",
+       content: '# Skins and Poses\n\nThis document lists all API-selectable skins and poses that can be used with the game API.\n\n## Usage\n\n### Changing Player Skin\n\nUse `api.changePlayerIntoSkin(playerId, part, skinName)` to change a player\'s skin:\n\n```js\napi.changePlay … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16498-L16514` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L103-L106) · [Before (L16498-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16498-L16514)

```diff
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
-         required: ["name"]
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "blockNames",
+       title: "Block Names",
+       content: yD(pD),
+       raw: pD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L16516-L18161` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/114.js#L108-L112) · [Before (L16516-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/114.js#L16516-L18161)

```diff
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: Dp,
-       _meta: {
-         isLookup: !0
-       }
-     }];
- 
-   function Bp(pp) {
-     return ap.some((op => op.name === pp))
- ... (1630 more removed lines; see GitHub link above)
+       id: "itemNames",
+       title: "Item Names",
+       content: yD(zD),
+       raw: zD
+     }]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L33279` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L9) · [Before (L4-L33279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L33279)

```diff
-     9112: (pp, op, gp) => {
-       gp.d(op, {
-         c: () => dp
-       });
-       var Zp = gp(64),
-         Tp = gp(1954),
-         zp = gp(2011),
-         Op = gp(2958),
-         Dp = gp(1437),
-         ap = gp(1962),
-         Bp = gp(1847),
-         Ip = gp(1875),
-         lp = gp(1396),
-         bp = gp.n(lp),
-         jp = gp(9105),
-         qp = gp(1620);
- ... (33260 more removed lines; see GitHub link above)
+   7469: DD => {
+     DD.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const DD in modules) Object.freeze(modules[DD]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L4585` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L5) · [Before (L4-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L4585)

```diff
-   7392: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => Zp
-     });
-     const Zp = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4566 more removed lines; see GitHub link above)
+   7478: DD => {
+     DD.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [117, 722];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L4)

```diff
-   7469: (pp, op, gp) => {
+   55769: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L7` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L8-L12) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L7)

```diff
-       g: () => Up
+       f: () => jD,
+       j: () => pD,
+       n: () => xD,
+       o: () => zD,
+       r: () => dD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L9-L19` → after: `L14-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L14-L46) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L9-L19)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(64),
-       Op = gp(1521),
-       Dp = gp(7478),
-       ap = gp(2552),
-       Bp = gp(4239),
-       Ip = gp(7482),
-       lp = gp(1620);
-     const bp = new WeakMap;
-     let jp = 0;
+     var kD = FD(66),
+       sD = FD(55728),
+       UD = FD(55743);
+     const xD = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new sD.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (DD => {
+           this.setStatus(DD)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = DD => (this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         })
+       }
+       setStatus(DD) {
+         this.status = DD;
+         for (const JD of this.listeners) JD()
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L22-L23` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L49-L61) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L22-L23)

```diff
-       let op = bp.get(pp);
-       return void 0 === op && (op = jp++, bp.set(pp, op)), op
+       var JD;
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (DD.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,UD.d)((null!==(JD=DD.availableFrom)&&void 0!==JD?JD:FD)-FD)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${uD(DD,FD)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L27-L40` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L65-L77) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L27-L40)

```diff
-       let {
-         piece: op
-       } = pp;
-       return "space" === op.kind ? (0, lp.jsx)(lp.Fragment, {
-         children: op.text
-       }) : (0, lp.jsx)("span", {
-         className: "DialogueWord",
-         style: {
-           "--word-delay": `${op.delayMs}ms`
-         },
-         children: (0, lp.jsx)(Dp.b, {
-           text: "icon" === op.kind ? `[[${op.icon}]]` : op.text
-         })
-       })
+       var JD;
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (DD.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (JD = DD.availableFrom) && void 0 !== JD ? JD : 0) > FD;
+         case "noUsageLeft":
+           return DD.resetsAt > FD;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L44-L66` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L81) · [Before (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L44-L66)

```diff
-       let {
-         display: op
-       } = pp;
-       const {
-         selectedLanguage: gp
-       } = (0, Op.D)(), Zp = (0, zp.useMemo)((() => (0, Ip.b)((0, Ip.d)(op).plan.pieces)), [op, gp.code]);
-       return (0, lp.jsxs)("div", {
-         className: Tp()("Dialogue", {
-           DialogueAnimateIn: !1 !== op.animateIn
-         }),
-         children: [op.speakerName && (0, lp.jsx)(ap.d, {
-           text: op.speakerName,
-           className: "DialogueSpeaker"
-         }), (0, lp.jsx)("p", {
-           className: "DialogueLine",
-           children: Zp.map(((pp, op) => 1 === pp.length && "space" === pp[0].kind ? pp[0].text : (0, lp.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${uD(DD,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L92-L116` → after: `L85-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L85-L91) · [Before (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L92-L116)

```diff
-       let {
-         text: op
-       } = pp;
-       const gp = [];
-       let Dp = "";
-       return (0, Tp.gc)(op).forEach(((pp, op) => {
-         if ("string" === typeof pp || !(0, zp.e)(pp.icon)) return void(Dp += "string" === typeof pp ? pp : pp.icon);
-         const Tp = Math.max(0, Dp.trimEnd().search(/\S{1,12}$/));
-         gp.push((0, Op.jsxs)(Zp.Fragment, {
-           children: [Dp.slice(0, Tp), (0, Op.jsxs)("span", {
-             className: "InlineIconTextGlue",
-             children: [Dp.slice(Tp), (0, Op.jsx)("span", {
-               className: "InlineIconTextIcon",
-               role: "img",
-               "aria-label": pp.icon,
-               children: (0, Op.jsx)(zp.b, {
- ... (9 more removed lines; see GitHub link above)
+       return "guest" === (null === DD || void 0 === DD ? void 0 : DD.availability) ? "Log in to use Bot.xd." : null
+     }
+ 
+     function eD(DD) {
+       var JD, FD;
+       const kD = null === DD ? "" : null !== (JD = pD(DD)) && void 0 !== JD ? JD : "ok" === DD.availability ? (0, UD.v)(DD) : "";
+       return null !== (FD = tD(DD)) && void 0 !== FD ? FD : `Bloxd's own AI. ${kD}`.trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L119` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L94) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L119)

```diff
-   7395: (pp, op, gp) => {
+   55716: (DD, JD, FD) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L122` → after: `L98-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L98-L105) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L122)

```diff
-       d: () => Up
+       h: () => ID,
+       l: () => fD,
+       o: () => BD,
+       s: () => LD,
+       w: () => nD,
+       z: () => rD,
+       C: () => yD,
+       E: () => qD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L124-L502` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L107-L147) · [Before (L124-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L124-L502)

```diff
-     var Zp = gp(64),
-       Tp = gp(1946),
-       zp = gp(2552),
-       Op = gp(7398),
-       Dp = gp(1620);
-     const ap = (0, Zp.memo)((function(pp) {
-       let {
-         initialParameters: op
-       } = pp;
-       const gp = (0, Zp.useRef)(null),
-         Tp = (0, Zp.useRef)(null),
-         ap = (0, Zp.useRef)(0),
-         Bp = (0, Zp.useRef)(null),
-         Ip = op.description,
-         lp = op.xg,
-         {
- ... (363 more removed lines; see GitHub link above)
+     FD(1473);
+     var kD = FD(55684);
+     FD(55724);
+     const sD = 6e4;
+     new class {
+       constructor() {
+         this.calls = new Map, this.fullUntil = new Map
+       }
+       record(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(DD, [...this.recent(DD, JD), JD])
+       }
+       markFull(DD) {
+         var JD;
+         let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L505-L531` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L150) · [Before (L505-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L505-L531)

```diff
-       let {
-         qte: op
-       } = pp;
-       switch (op.type) {
-         case "progressBar":
-           return (0, Dp.jsx)(ap, {
-             initialParameters: op.parameters
-           });
-         case "timedClick":
-           return (0, Dp.jsx)(bp, {
-             initialParameters: op.parameters
-           });
-         case "gravityBar":
-           return (0, Dp.jsx)(jp, {
-             initialParameters: op.parameters
-           });
- ... (11 more removed lines; see GitHub link above)
+       return DD > 36e5
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L565-L566` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L153-L156) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L565-L566)

```diff
-     function ap() {
-       return (0, Zp.useContext)(Dp)
+     function xD(DD, JD) {
+       var FD;
+       const kD = null === (FD = DD.headers.get(JD)) || void 0 === FD ? void 0 : FD.trim();
+       return void 0 !== kD && /^\d+$/.test(kD) ? Number(kD) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L596-L598` → after: `L160-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L160-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L160-L166) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L596-L598)

```diff
-       let op = 2166136261;
-       for (let gp = 0; gp < pp.length; gp++) op ^= pp.charCodeAt(gp), op = Math.imul(op, 16777619);
-       return (op >>> 0) / 4294967295 * 2 - 1
+       var JD;
+       const FD = null !== (JD = xD(DD, "retry-after")) && void 0 !== JD ? JD : xD(DD, "ratelimit-reset");
+       return null === FD ? null : 1e3 * FD
+     }
+ 
+     function uD(DD, JD) {
+       return `${function(DD){var JD;if("string"===typeof DD)return DD;if(429!==DD.status)return`http-${DD.status}`;if(UD(null!==(JD=dD(DD))&&void 0!==JD?JD:0))return"yearly-limit";const FD=xD(DD,"retry-after");return null===FD?"busy":`busy-ra${FD}`}(JD)}__${DD.replace(/[^A-Za-z0- … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L603-L611` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L192-L199) · [Before (L603-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L603-L611)

```diff
-       if (Vp.test(pp)) return 1;
-       const gp = pp.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Zp = gp.replace(/[^0-9]/g, "");
-       if (Zp.length > 0 && !/\p{L}/u.test(gp)) return Math.min(Zp.length, 4);
-       const Tp = null !== (op = gp.match(Sp)) && void 0 !== op ? op : [];
-       if (0 === Tp.length) {
-         var zp, Op;
-         const pp = null !== (zp = null === (Op = gp.match(/\p{L}/gu)) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0;
-         return 0 === pp ? 0 : Math.min(Math.max(1, Math.round(pp / 2.5)), jp)
+       return {
+         format: null !== (JD = DD.callFormat) && void 0 !== JD ? JD : "simple",
+         nativeTools: !0 === DD.nativeTools
+       }
+     }
+     class hD extends Error {
+       constructor(DD, JD) {
+         super(`World Code AI ${DD}`), this.reason = DD, this.why = JD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L619` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L204-L227) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L619)

```diff
-       return pp.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       switch (DD) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L623-L624` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L231) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L623-L624)

```diff
-       const op = pp.replace(/[^\p{L}]/gu, "");
-       return op.length >= 2 && op === op.toUpperCase() && op !== op.toLowerCase()
+       return "mcp" === DD ? "simple" : DD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L627-L704` → after: `L234-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L234-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L234-L273) · [Before (L627-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L627-L704)

```diff
-     function sp(pp, op) {
-       var gp;
-       const jp = op && (0, Zp.m)(op),
-         qp = null !== (gp = null === jp || void 0 === jp ? void 0 : jp.syllableMs) && void 0 !== gp ? gp : Zp.e,
-         dp = function(pp) {
-           const op = [];
-           for (const Zp of (0, Tp.gc)(pp))
-             if ("string" === typeof Zp)
-               for (const pp of Zp.split(/(\s+)/)) {
-                 if ("" === pp) continue;
-                 if (/^\s+$/.test(pp)) {
-                   op.push({
-                     kind: "space",
-                     text: pp
-                   });
-                   continue
- ... (62 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD, kD) {
+       let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return SD(DD, JD, FD, BD(kD), sD).answer
+     }
+ 
+     function SD(DD, JD, FD, sD, UD) {
+       const xD = FD.flatMap((DD => {
+         const JD = (0, tD.g)(DD.name, DD.args);
+         return null === JD ? [] : [(0, eD.h)((0, kD.b)(sD), JD.name, JD.args)]
+       }));
+       let dD = !1;
+       return 0 !== xD.length || 0 !== (0, tD.i)(DD, sD).length || DD.includes("```") || (xD.push(...UD ? [] : (0, tD.c)(JD, sD, pD.v)), dD = xD.length > 0), {
+         answer: [DD, ...xD].join("\n\n").trim(),
+         hasCallsFromReasoning: dD
+       }
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L706` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L275) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L706)

```diff
-           Lp += Zp * qp + (Cp.test(Up.text) ? Op : rp.test(Up.text) ? zp : 0)
+           JD(kD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L727-L729` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L281-L288) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L727-L729)

```diff
-       if ("string" === typeof pp) return pp;
-       const op = Lp.f.get().getCurrentLanguageCode();
-       return (0, Jp.u)(op, pp.translationKey, (0, Jp.r)(pp.params, kp.b.shown))
+       return DD.map((DD => ({
+         type: "function",
+         function: {
+           name: DD.name,
+           description: DD.description,
+           parameters: DD.inputSchema
+         }
+       })))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L732-L737` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L291-L311) · [Before (L732-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L732-L737)

```diff
-     function np(pp) {
-       const op = void 0 === pp.voice ? null : (0, Zp.q)(pp.voice),
-         gp = op && (0, Zp.m)(op);
-       return {
-         plan: sp(Mp(pp.line), gp),
-         synth: gp
+     function qD(DD, JD, FD, kD, sD) {
+       var UD;
+       let xD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         dD = JD;
+       var uD;
+       DD.nativeTools && xD && (dD = null !== (uD = function(DD) {
+         const JD = DD.trimStart(),
+           FD = zD.exec(JD),
+           kD = jD.exec(JD);
+         if (null === FD || null !== kD && kD.index < FD.index) return null;
+         const sD = JD.slice(FD.index + FD[0].length);
+         return "" === sD.trim() ? null : sD
+       }(dD)) && void 0 !== uD ? uD : dD);
+       dD = dD.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const pD = SD(dD, FD, kD, null !== (UD = DD.callFormat) && void 0 !== UD ? UD : "simple", sD);
+       return "" === pD.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L742-L748` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L316-L317) · [Before (L742-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L742-L748)

```diff
-       const op = [];
-       let gp = [];
-       for (const [Tp, zp] of pp.entries()) {
-         var Zp;
-         "space" === zp.kind && (" " !== zp.text || "icon" !== (null === (Zp = pp[Tp + 1]) || void 0 === Zp ? void 0 : Zp.kind)) ? (gp.length > 0 && op.push(gp), op.push([zp]), gp = []) : gp.push(zp)
-       }
-       return gp.length > 0 && op.push(gp), op
+       const JD = DD.trim();
+       return JD.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(JD) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(JD) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L751` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L320) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L751)

```diff
-   7403: (pp, op, gp) => {
+   55724: (DD, JD, FD) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L753-L754` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L322) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L753-L754)

```diff
-       e: () => Vp,
-       g: () => Up
+       e: () => zD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L756-L767` → after: `L324-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L324-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L324-L375) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L756-L767)

```diff
-     var Zp = gp(1798),
-       Tp = gp(20);
-     var zp = gp(441);
-     var Op = gp(776);
-     var Dp = gp(4213),
-       ap = gp(7407),
-       Bp = gp(7427),
-       Ip = gp(7443);
-     class lp {
-       constructor(pp, op, gp, Zp, Tp, zp) {
-         this.id = pp, this.type = op, this.parameters = gp, this.tearDownNotification = Zp, this.onDonePromise = Tp, this.resolveRequest = zp
-       }
+     var kD = FD(55736),
+       sD = FD(55728);
+     const UD = 15e3,
+       xD = kD.d;
+     let dD = [],
+       uD = 0,
+       pD = null;
+ 
+     function zD() {
+       uD += 1, jD()
+     }
+ 
+     function jD() {
+       pD ??= setTimeout((() => {
+         tD()
+       }), UD)
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L771-L780` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L378-L380) · [Before (L771-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L771-L780)

```diff
-       constructor(pp, op, gp, Zp, Tp, zp) {
-         this.id = pp, this.type = op, this.parameters = gp, this.resolveRequest = Zp, this.onDonePromise = Tp, this.tearDownNotification = zp, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
-         const Op = Up[op];
-         if (!Op) throw console.error(`No QTE implementation registered for type: ${op}`), new Error(`No QTE implementation registered for type: ${op}`);
-         this.implementation = new Op(gp, (pp => {
-           this.isCompleted = !0, this.resolveRequest(pp)
-         }), this.tearDownNotification), this.setupInputHandlers()
-       }
-       setupInputHandlers() {
-         this.mouseSub = Tp.e.subscribe("QTEMouseState", (pp => {
+       constructor(DD, JD, FD, sD) {
+         let UD;
+         this.path = DD, this.botName = JD, this.onStatus = FD, this.pending = null, kD.h.subscribe("userContextUpdated", (DD => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L782` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L382) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L782)

```diff
-             isDown: op
+             whamm: JD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L784-L792` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L384) · [Before (L784-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L784-L792)

```diff
-           this.isCompleted || this.implementation.handleMouseInput(op)
-         })), this.stopInputActions = (0, Bp.f)((pp => {
-           this.isCompleted || !bp.has(pp.action) && !(0, Bp.e)(pp) || this.implementation.handleMouseInput(pp.down)
-         })), this.tickSub = Tp.e.subscribe("noaTick", (pp => {
-           if (this.isCompleted) return;
-           const op = pp / 1e3;
-           this.implementation.handleTick(op)
-         })), this.stopShellTicks = (0, ap.z)((() => {
-           this.isCompleted || this.implementation.handleTick(Dp.l / 1e3)
+           void 0 !== UD && JD !== UD && sD(), UD = JD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L795-L806` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L387-L395) · [Before (L795-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L795-L806)

```diff
-       cleanup() {
-         var pp, op;
-         this.mouseSub && (Tp.e.unsubscribe(this.mouseSub), this.mouseSub = null), null === (pp = this.stopInputActions) || void 0 === pp || pp.call(this), this.stopInputActions = null, null === (op = this.stopShellTicks) || void 0 === op || op.call(this), this.stopShellTicks = nu … [truncated]
-       }
-       async waitUntilDone() {
-         await this.onDonePromise
-       }
-       getState() {
-         return this.implementation.getState()
-       }
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       run() {
+         let {
+           fresh: DD
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return DD && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= sD(this.path, {}).then((DD => (this.onStatus(DD), DD))).catch((DD => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, DD), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L809-L1031` → after: `L398-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L398-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L398-L444) · [Before (L809-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L809-L1031)

```diff
-     const qp = new Zp.d,
-       Cp = new Map;
-     let ip = null;
-     const Up = {
-       progressBar: class {
-         constructor(pp, op, gp) {
-           var Zp, Tp, zp, Op;
-           this.resolveRequest = op, this.tearDownNotification = gp, this.progress = 0, this.Hg = void 0, this.ug = void 0, this.Yg = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const Dp = pp;
-           this.Hg = null !== (Zp = Dp.Hg) && void 0 !== Zp ? Zp : .075, this.ug = null !== (Tp = Dp.ug) && void 0 !== Tp ? Tp : 1, this.progress = null !== (zp = Dp.Pg) && void 0 !== zp ? zp : 30, this.Yg = null !== (Op = Dp.Yg) && void 0 !== Op && Op, this.parameters = Dp
-         }
-         handleMouseInput(pp) {
-           pp && !this.isCompleted && (this.clickCount++, this.progress += this.ug, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
-           if (!this.isCompleted)
- ... (207 more removed lines; see GitHub link above)
+   },
+   55743: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => ZD,
+       C: () => MD,
+       D: () => cD,
+       H: () => mD,
+       L: () => fD,
+       P: () => TD,
+       R: () => rD,
+       U: () => GD,
+       b: () => yD,
+       d: () => KD,
+       e: () => eD,
+       h: () => YD,
+       l: () => ND,
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1034` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L461) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1034)

```diff
-     };
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1037-L1041` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L464-L466) · [Before (L1037-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1037-L1041)

```diff
-       (0, Ip.k)(Dp.q.Qte, ip ? Dp.q.Qte : 0), ip ? Tp.e.Zl("qteStateUpdated", ip.getState()) : Tp.e.Zl("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+       try {
+         window.localStorage.setItem(tD, "1")
+       } catch {}
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1043-L1045` → after: `L468-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L468-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L468-L495) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1043-L1045)

```diff
-     class dp {
-       constructor(pp, op) {
-         this.resultPromise = pp, this.tearDownQTE = op
+ 
+     function hD() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(jD)
+       } catch {
+         return !1
+       }
+     }
+     const rD = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new dD.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", uD, (DD => {
+           this.setStatus(DD)
+         }), (() => {
+           this.update({
+             status: null
+           })
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1047-L1049` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L497-L499) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1047-L1049)

```diff
-       static create(pp, op, gp) {
-         const Zp = Promise.race([pp, op]);
-         return new dp(Zp, gp)
+       isAnswering() {
+         var DD;
+         return this.state.picked && "ok" === (null === (DD = this.state.status) || void 0 === DD ? void 0 : DD.availability)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1051-L1052` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L501-L504) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1051-L1052)

```diff
-       async getResult() {
-         return await this.resultPromise
+       pe() {
+         UD.o.select(null), this.update({
+           picked: !0
+         })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1054-L1082` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L506-L509) · [Before (L1054-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1054-L1082)

```diff
-     }
-     class Vp {
-       static queueQTE(pp, op, gp) {
-         let Zp, Tp;
-         const zp = new Promise((pp => {
-             Zp = pp
-           })),
-           Op = new Promise((pp => {
-             Tp = () => {
-               pp("qteTornDown")
-             }
-           })),
-           Dp = Promise.race([zp, Op]).then((() => {})),
-           ap = new lp(pp, op, gp, Tp, Dp, Zp);
-         return Cp.set(pp, ap), qp.enqueue(ap), ip || this.processNextQTE(), dp.create(zp, Op, Tp)
-       }
- ... (13 more removed lines; see GitHub link above)
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1084-L1087` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L511-L516) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1084-L1087)

```diff
-       static cancelQTE(pp) {
-         if (ip && ip.id === pp) return ip.tearDown(), ip = null, rp(), void this.processNextQTE();
-         const op = Cp.get(pp);
-         op && (Cp.delete(pp), op.tearDownNotification())
+       setStatus(DD) {
+         const JD = this.state.picked && qD(DD, this.state) && eD(DD.provider);
+         this.update({
+           status: DD,
+           picked: JD
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1089-L1095` → after: `L518-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L518-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L518-L541) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1089-L1095)

```diff
-       static getCurrentState() {
-         return ip ? ip.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
-         }
+       setCanBuySuperRank(DD) {
+         this.updateBuying({
+           canBuySuperRank: DD
+         })
+       }
+       setHoldsSuperGems(DD) {
+         this.updateBuying({
+           holdsSuperGems: DD
+         })
+       }
+       updateBuying(DD) {
+         const {
+           status: JD
+         } = this.state, FD = {
+           ...this.state,
+           ...DD
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1097-L1100` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L543-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L543-L551) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1097-L1100)

```diff
-       static reset() {
-         ip && (ip.tearDown(), ip = null), Cp.forEach(((pp, op) => {
-           this.cancelQTE(op)
-         })), qp.emptyQueue(), Cp.clear(), rp()
+       update(DD) {
+         this.state = {
+           ...this.state,
+           ...DD
+         };
+         try {
+           window.sessionStorage.setItem(jD, this.state.picked ? "1" : "0")
+         } catch {}
+         for (const JD of this.listeners) JD()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1103-L1104` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L561-L562) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1103-L1104)

```diff
-   },
-   7461: (pp, op, gp) => {
+     const BD = "Get Hyper Rank to use Super Bot.xd.";
+ 
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1106` → after: `L564-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L564-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L564-L576) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1106)

```diff
-       return `#${[0,1,2].map((op=>Math.round(Math.min(255,Math.max(0,pp[op]))).toString(16).padStart(2,"0"))).join("")}`
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === DD) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (DD.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return BD;
+         case "noUsageLeft":
+           return DD.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(DD,JD){const FD=Math.ceil((DD-JD)/36e5);if(FD<=24)return FD<=1?"within the hour":`in ${FD} hours`;return`in ${KD(DD-JD)}`}(DD.resetsAt,JD)}.` : BD;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1110` → after: `L580-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L580-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L580-L664) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1110)

```diff
-       return [parseInt(pp.slice(1, 3), 16), parseInt(pp.slice(3, 5), 16), parseInt(pp.slice(5, 7), 16)]
+       return null !== DD && !DD.isSuper && "noUsageLeft" === DD.availability
+     }
+ 
+     function fD(DD, JD) {
+       var FD;
+       let {
+         canBuySuperRank: kD,
+         holdsSuperGems: sD
+       } = JD;
+       return (!1 !== kD || !0 === sD) && (null !== (FD = null === DD || void 0 === DD ? void 0 : DD.usagePointsPerGem) && void 0 !== FD ? FD : 0) > 0
+     }
+ 
+     function nD(DD, JD) {
+       return fD(DD, JD) && ("noUsageLeft" === DD.availability || "guest" === DD.availability || "tooNew" === DD.availability)
+     }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1117` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L667) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1117)

```diff
-   7489: (pp, op, gp) => {
+   55646: (DD, JD, FD) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1120-L1123` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L672-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L672-L680) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1120-L1123)

```diff
-       i: () => Zp,
-       l: () => zp,
-       m: () => ap,
-       q: () => Op
+       h: () => eD,
+       j: () => dD,
+       n: () => jD,
+       o: () => BD,
+       p: () => rD,
+       t: () => GD,
+       w: () => zD,
+       y: () => LD,
+       z: () => hD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1125-L1264` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L682-L689) · [Before (L1125-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1125-L1264)

```diff
-     const Zp = ["sine", "triangle", "square", "sawtooth"],
-       Tp = 55,
-       zp = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var kD = FD(55543),
+       sD = FD.n(kD);
+     const UD = 10,
+       xD = 7;
+ 
+     function dD(DD, JD) {
+       return sD().isCallExpression(DD) && sD().isPropertyAccessExpression(DD.expression) && "api" === DD.expression.expression.getText(JD)
+     }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1267` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L692) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1267)

```diff
-       return "string" !== typeof pp ? pp : Object.hasOwn(zp, pp) ? zp[pp] : null
+       return (null !== DD && void 0 !== DD && DD.isUnion() ? DD.types : DD ? [DD] : []).filter((DD => DD.isStringLiteral())).map((DD => DD.value))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1270-L1271` → after: `L695-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L695-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L695-L702) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1270-L1271)

```diff
-     function Dp(pp, op, gp) {
-       return Math.min(gp, Math.max(op, pp))
+     function pD(DD, JD) {
+       var FD;
+       const kD = DD.getPropertiesOfType(DD.getNonNullableType(JD)),
+         sD = null !== (FD = kD.find((DD => "color" === DD.name))) && void 0 !== FD ? FD : kD[0];
+       if (!sD) return;
+       const UD = DD.typeToString(DD.getNonNullableType(DD.getTypeOfSymbol(sD))),
+         xD = "color" === sD.name ? '"red"' : UD.includes("number") ? "1" : "boolean" === UD ? "true" : '"..."';
+       return `{ ${sD.name}: ${xD} }`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1275-L1295` → after: `L706-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L706-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/117.js#L706-L727) · [Before (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/117.js#L1275-L1295)

```diff
-       const op = Dp(pp.durationMs, 10, 500),
-         gp = Dp(pp.attackMs, 0, op),
-         {
-           intonation: Tp
-         } = pp;
-       return {
-         waveform: Zp.includes(pp.waveform) ? pp.waveform : "sine",
-         pitchHz: Dp(pp.pitchHz, 20, 4e3),
-         glideSemitones: Dp(pp.glideSemitones, -24, 24),
-         durationMs: op,
-         attackMs: gp,
-         releaseMs: Dp(pp.releaseMs, 0, op - gp),
-         lowpassHz: null === pp.lowpassHz ? null : Dp(pp.lowpassHz, 20, 2e4),
-         volume: Dp(pp.volume, 0, 2),
-         intonation: {
-           variationSemitones: Dp(Tp.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       const JD = DD.replace(/\s+/g, " ");
+       return JD.length > 40 ? `${JD.slice(0,37)}...` : JD
+     }
+ 
+     function jD(DD) {
+       return DD.isUnion() ? DD.types.every((DD => 0 !== (DD.flags & sD().TypeFlags.Object))) : 0 !== (DD.flags & sD().TypeFlags.Object)
+     }
+ 
+     function tD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getNonNullableType(JD);
+       if (kD.isUnion()) {
+         const JD = [...new Set(kD.types.map((JD => tD(DD, JD, FD))))];
+         return JD.length > xD ? `${JD.slice(0,xD).join(" or ")} or ...` : JD.join(" or ")
+       }
+       if (kD.isStringLiteral()) return `"${kD.value}"`;
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L14` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L171) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L14)

```diff
-   41605: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Tp,
-       e: () => Zp
-     });
-     const Zp = 3,
-       Tp = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     9334: (DD, JD, FD) => {
+       FD.d(JD, {
+         b: () => LD
+       });
+       var kD = FD(66),
+         sD = FD(1862),
+         UD = FD(1927),
+         xD = FD(3016),
+         dD = FD(1385),
+         uD = FD(1875),
+         pD = FD(1761),
+         zD = FD(1788),
+         jD = FD(1319),
+         tD = FD.n(jD),
+         eD = FD(9325),
+         yD = FD(1349);
+ ... (152 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L16-L77` → after: `L173-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L173-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L173-L214) · [Before (L16-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L16-L77)

```diff
-   },
-   41613: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp,
-       i: () => Tp
-     });
-     let Zp = () => null;
- 
-     function Tp(pp) {
-       Zp = pp
-     }
- 
-     function zp(pp, op) {
-       return Zp(pp, op)
-     }
-   },
- ... (46 more removed lines; see GitHub link above)
+     },
+     7660: (DD, JD, FD) => {
+       FD.d(JD, {
+         b: () => tD
+       });
+       var kD = FD(1319),
+         sD = FD.n(kD),
+         UD = FD(1788),
+         xD = FD(1875),
+         dD = FD(4987),
+         uD = FD(791),
+         pD = FD(4928),
+         zD = FD(6306),
+         jD = FD(1349);
+ 
+       function tD(DD) {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L79` → after: `L216-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L216-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L216-L231) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L79)

```diff
-     }
+     },
+     9325: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => dD,
+         g: () => xD
+       });
+       var kD = FD(424),
+         sD = FD(1447);
+       const UD = {
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L81-L85` → after: `L233-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L233-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L233-L292) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L81-L85)

```diff
-     function rp(pp, op) {
-       for (const Zp of ap) try {
-         Zp(pp)
-       } catch (gp) {
-         op(gp)
+       function xD() {
+         const {
+           t: DD,
+           selectedLanguage: JD
+         } = (0, sD.I)();
+         return {
+           statusText: JD => DD(UD[JD]),
+           rowText: FD => {
+             const UD = (DD, FD) => (0, kD.hb)((0, sD.s)(JD.code, DD), 0, FD),
+               xD = (JD, FD) => null === FD ? JD : DD("studio:approvalWithMinDays", {
+                 value: JD,
+                 days: FD
+               });
+             switch (FD.kind) {
+               case "ownerAccountAge": {
+                 const JD = FD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (44 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L89-L91` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L295-L296) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L89-L91)

```diff
-     function dp(pp) {
-       return Bp.add(pp), () => {
-         Bp.delete(pp)
+       function dD(DD) {
+         return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L93-L101` → after: `L298-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L298-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L298-L436) · [Before (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L93-L101)

```diff
-     }
- 
-     function Vp(pp, op) {
-       const gp = Ip < 0 ? 0 : pp - Ip;
-       Ip = pp;
-       for (const Tp of Bp) try {
-         Tp(gp)
-       } catch (Zp) {
-         op(Zp)
+     },
+     7763: (DD, JD, FD) => {
+       FD.d(JD, {
+         d: () => rD
+       });
+       var kD = FD(66),
+         sD = FD(1319),
+         UD = FD.n(sD),
+         xD = FD(7723),
+         dD = FD(1875),
+         uD = FD(1447),
+         pD = FD(5916),
+         zD = FD(6033),
+         jD = FD(1788),
+         tD = FD(5924),
+         eD = FD(7772),
+ ... (123 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L103` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L438-L449) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L103)

```diff
-     }
+     },
+     7781: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => zD,
+         f: () => pD
+       });
+       var kD = FD(66),
+         sD = FD(1862),
+         UD = FD(1447),
+         xD = FD(105),
+         dD = FD(5864),
+         uD = FD(1349);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L105-L107` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L451-L452) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L105-L107)

```diff
-     function vp(pp) {
-       return lp.add(pp), () => {
-         lp.delete(pp)
+       function pD() {
+         return !(0, xD.isMobile)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L111-L113` → after: `L455-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L455-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L455-L487) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L111-L113)

```diff
-     function Sp(pp) {
-       return bp.add(pp), () => {
-         bp.delete(pp)
+       function zD(DD) {
+         let {
+           disabled: JD,
+           openFolderPicker: FD,
+           onFiles: xD
+         } = DD;
+         const {
+           t: zD
+         } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+         return (0, uD.jsxs)("div", {
+           className: "PackPickButtons",
+           "data-pad-mouse-only": !0,
+           children: [(0, uD.jsx)("input", {
+             ref: jD,
+             type: "file",
+             accept: ".zip,application/zip",
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L115-L116` → after: `L489-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L489-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L489-L506) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L115-L116)

```diff
-     }
-     let Rp = 0;
+     },
+     7757: (DD, JD, FD) => {
+       FD.d(JD, {
+         d: () => hD,
+         g: () => rD
+       });
+       var kD = FD(5916),
+         sD = FD(3047),
+         UD = FD(66),
+         xD = FD(1319),
+         dD = FD.n(xD),
+         uD = FD(1530),
+         pD = FD(1875),
+         zD = FD(5913),
+         jD = FD(1748),
+         tD = FD(7763),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L118-L120` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L508-L510) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L118-L120)

```diff
-     function Fp(pp) {
-       Rp += pp
-     }
+       function hD() {
+         var DD;
+         const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L122-L125` → after: `L512-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L512-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L512-L558) · [Before (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L122-L125)

```diff
-     function Ap() {
-       const pp = Rp;
-       return Rp = 0, pp
-     }
+         function FD(DD) {
+           zD.c.setFromJson(DD, "player");
+           const FD = zD.c.saveTexturePack(),
+             kD = zD.c.toJson();
+           FD.then((DD => {
+             DD && (0, eD.d)(kD)
+           })), JD()
+         }
+         async function xD(DD) {
+           if (zD.c.getId() !== DD.metaData.id) {
+             if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
+               const DD = jD.NotificationProvider.showPromptPopup({
+                 title: "settingsMenu:loseChangesTitle",
+                 subtitle: "settingsMenu:loseChangesSubtitle",
+                 confirmText: "general:continue",
+                 destructive: !0,
+ ... (31 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L127-L129` → after: `L560-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L560-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L560-L602) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L127-L129)

```diff
-     function yp(pp) {
-       return Cp.add(pp), () => {
-         Cp.delete(pp)
+       function rD(DD) {
+         let {
+           id: JD,
+           isSelected: FD,
+           setSelected: xD,
+           disabled: zD = !1
+         } = DD;
+         const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
+         return (0, UD.useEffect)((() => {
+           (0, kD.j)(JD).then((DD => {
+             var JD;
+             DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
+           })).catch((DD => {
+             console.warn(`Failed to fetch texture pack ${JD}`, DD)
+           }))
+         }), [JD]), (0, yD.jsxs)(uD.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L131` → after: `L604-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L604-L612) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L131)

```diff
-     }
+     },
+     7772: (DD, JD, FD) => {
+       FD.d(JD, {
+         c: () => dD,
+         d: () => xD,
+         f: () => UD
+       });
+       var kD = FD(5579);
+       const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L133-L135` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L614-L618) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L133-L135)

```diff
-     function sp(pp) {
-       return ip.add(pp), () => {
-         ip.delete(pp)
+       function UD(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const kD = {};
+         for (const sD in FD) kD[sD] = `\0${sD}\0`;
+         return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L137-L157` → after: `L620-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L620-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L620-L656) · [Before (L137-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L137-L157)

```diff
-     }
- 
-     function Jp() {
-       jp = 0, qp = 0, Ip = -1
-     }
- 
-     function Lp(pp, op) {
-       if ("paced" === pp) return qp += op, null;
-       if ("drawn" !== pp && "skipped" !== pp) return null;
-       const gp = op + qp;
-       return qp = 0, gp
-     }
- 
-     function kp(pp, op, gp, Tp) {
-       const zp = (0, Zp.d)(op),
-         Op = pp > 0 ? performance.now() : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+       function xD(DD) {
+         return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+       }
+ 
+       function dD(DD) {
+         const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+         if (0 === JD.size) return [];
+         const FD = zD([...JD.values()]);
+         return 0 === FD[0].length ? [] : FD
+       }
+ 
+       function uD(DD) {
+         return sD.map((JD => JD(DD)))
+       }
+       const pD = sD.map((DD => new Set(kD.e.map(DD)).size));
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L159-L163` → after: `L658-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L658-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L658-L689) · [Before (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L159-L163)

```diff
-       if (pp > 0 && Fp(performance.now() - Op), null !== gp) {
-         for (const pp of lp) try {
-           pp(gp)
-         } catch (Dp) {
-           Tp(Dp)
+         return [...FD.values()]
+       }
+     },
+     9306: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => jD,
+         f: () => xD,
+         i: () => dD
+       });
+       FD(9304);
+       var kD = FD(66),
+         sD = FD(7502),
+         UD = FD(1349);
+       const xD = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+       function dD(DD, JD) {
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L165` → after: `L691-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L691-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L691-L704) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L165)

```diff
-         jp += gp
+         return FD < DD.length && JD.push(DD.slice(FD)), JD
+       }
+ 
+       function pD(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const kD = DD.map(((DD, JD) => (0, UD.jsxs)("li", {
+           children: [uD(DD.text), DD.children.length > 0 && pD(DD.children, !1)]
+         }, JD)));
+         return JD ? (0, UD.jsx)("ol", {
+           start: FD,
+           children: kD
+         }) : (0, UD.jsx)("ul", {
+           children: kD
+         })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L167-L173` → after: `L706-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L706-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L706-L750) · [Before (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L167-L173)

```diff
-       if ("drawn" === op) {
-         const pp = jp;
-         jp = 0;
-         for (const op of bp) try {
-           op(pp)
-         } catch (Dp) {
-           Tp(Dp)
+ 
+       function zD(DD, JD) {
+         switch (DD.kind) {
+           case "heading":
+             return DD.level <= 2 ? (0, UD.jsx)("h3", {
+               children: uD(DD.text)
+             }, JD) : (0, UD.jsx)("h4", {
+               children: uD(DD.text)
+             }, JD);
+           case "paragraph":
+             return (0, UD.jsx)("p", {
+               children: uD(DD.text)
+             }, JD);
+           case "list":
+             return (0, UD.jsx)(kD.Fragment, {
+               children: pD(DD.items, DD.ordered)
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L176-L179` → after: `L753-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L753-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L753-L767) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L176-L179)

```diff
-       for (const Zp of ip) try {
-         Zp(pp, zp)
-       } catch (Dp) {
-         Tp(Dp)
+ 
+       function jD(DD) {
+         let {
+           markdown: JD
+         } = DD, FD = 0;
+         return (0, UD.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, sD.v)(JD).map(((DD, JD) => {
+             if ("list" !== DD.kind || !DD.ordered) return FD = 0, zD(DD, JD);
+             const sD = FD + 1;
+             return FD += DD.items.length, (0, UD.jsx)(kD.Fragment, {
+               children: pD(DD.items, !0, sD)
+             }, JD)
+           }))
+         })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L181-L479` → after: `L769-L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L769-L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L769-L4541) · [Before (L181-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L181-L479)

```diff
-     }
-   },
-   7435: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Tp,
-       f: () => zp,
-       h: () => Op,
-       i: () => Zp,
-       k: () => Dp
-     });
-     const Zp = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
- ... (283 more removed lines; see GitHub link above)
+     },
+     7671: (DD, JD, FD) => {
+         FD.r(JD), FD.d(JD, {
+           default: () => Og
+         });
+         var kD = FD(66),
+           sD = FD(1952),
+           UD = FD(1319),
+           xD = FD.n(UD),
+           dD = FD(1299),
+           uD = FD(409),
+           pD = FD(414),
+           zD = FD(734),
+           jD = FD(424),
+           tD = FD(1972),
+           eD = FD(1293),
+ ... (3757 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L481-L494` → after: `L4543-L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4543-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L4543-L4638) · [Before (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L481-L494)

```diff
-           Tp !== op && (op = Tp, pp(Zp.f.UiCapture, Zp.q.Keyboard, 0, 0, Tp ? Zp.q.Keyboard : 0))
-         },
-         Tp = pp => {
-           gp(pp.target)
-         },
-         zp = pp => {
-           gp(pp.relatedTarget)
-         },
-         Dp = () => {
-           gp(document.activeElement)
-         },
-         ap = {
-           capture: !0,
-           passive: !0
+           return {
+             ...DD,
+             nodes: DD.nodes.filter((DD => !JD.includes(DD)))
+           }
+         }
+ 
+         function bs(DD) {
+           if ("object" !== typeof DD || null === DD) return null;
+           const {
+             game_category_id: JD,
+             event_type: FD,
+             event_value: kD
+           } = DD;
+           return "string" !== typeof JD || "string" !== typeof FD || "string" !== typeof kD ? null : {
+             game_category_id: JD,
+             event_type: FD,
+ ... (80 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L496-L522` → after: `L4640-L32410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4640-L32410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/118.js#L4640-L32410) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/118.js#L496-L522)

```diff
-       return document.addEventListener("focusin", Tp, ap), document.addEventListener("focusout", zp, ap), document.addEventListener("keydown", Dp, ap), gp(document.activeElement), () => {
-         document.removeEventListener("focusin", Tp, ap), document.removeEventListener("focusout", zp, ap), document.removeEventListener("keydown", Dp, ap)
-       }
-     }
-     const ap = new Map;
- 
-     function Bp(pp, op) {
-       var gp;
-       let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       ap.set(Zp, (null !== (gp = ap.get(Zp)) && void 0 !== gp ? gp : 0) & ~pp | op & pp);
-       let zp = 0;
-       for (const Tp of ap.values()) zp |= Tp;
-       return (0, Tp.B)(pp, zp & pp)
-     }
-   },
-   12488: (pp, op, gp) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function ms(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+             FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : is;
+           const kD = DD.totals.length,
+             sD = DD.totals.map((DD => Math.max(0, DD))),
+             UD = [];
+           for (let SD = 0; SD < kD; SD++) {
+             UD.push([]);
+             for (let JD = 0; JD < kD; JD++) {
+               const kD = (Ys(DD.both, SD, JD) + Ys(DD.both, JD, SD)) / 2;
+               UD[SD].push(Math.round(Math.min(kD, Math.min(sD[SD], sD[JD]) * (1 + FD.sketchError))))
+             }
+           }
+           const xD = (JD, FD) => Math.min(Ys(DD.before, JD, FD), UD[JD][FD]),
+             dD = sD.map((DD => DD >= FD.minPlayers)),
+ ... (27755 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 120];
+ export const ids = [119];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L55` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L6) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L55)

```diff
-   7419: (pp, op, gp) => {
-     gp.d(op, {
-       B: () => Op,
-       D: () => Dp,
-       Db: () => cp,
-       G: () => Zp,
-       Hb: () => Pp,
-       J: () => zp,
-       Jb: () => Gp,
-       M: () => Sp,
-       Nb: () => Up,
-       Q: () => oo,
-       Qb: () => rp,
-       S: () => bp,
-       Sb: () => kp,
-       T: () => jp,
- ... (36 more removed lines; see GitHub link above)
+   7511: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => kD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L57-L1003` → after: `L8-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L8-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/119.js#L8-L4585) · [Before (L57-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/119.js#L57-L1003)

```diff
-     const Zp = 32,
-       Tp = 33.333333333333336,
-       zp = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (931 more removed lines; see GitHub link above)
+     const kD = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4562 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L4)

```diff
-   7419: (pp, op, gp) => {
+   7589: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L29` → after: `L7-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L7-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L7-L120) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L29)

```diff
-       db: () => ip,
+       f: () => GD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(1447),
+       dD = FD(7598),
+       uD = FD(2677),
+       pD = FD(4150),
+       zD = FD(7600),
+       jD = FD(1349);
+     const tD = new WeakMap;
+     let eD = 0;
+ 
+     function yD(DD) {
+       let JD = tD.get(DD);
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L31-L55` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L122) · [Before (L31-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L31-L55)

```diff
-       eb: () => Cp,
-       ec: () => Hp,
-       gc: () => xp,
-       h: () => Np,
-       hb: () => Mp,
-       ic: () => Qp,
-       jc: () => sp,
-       k: () => vp,
-       kb: () => Xp,
-       l: () => Kp,
-       nc: () => Jp,
-       o: () => qp,
-       ob: () => mp,
-       qb: () => np,
-       rc: () => ep,
-       s: () => yp,
- ... (9 more removed lines; see GitHub link above)
+       d: () => GD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L57-L362` → after: `L124-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L124-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L124-L561) · [Before (L57-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L57-L362)

```diff
-     const Zp = 32,
-       Tp = 33.333333333333336,
-       zp = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (290 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1855),
+       UD = FD(2677),
+       xD = FD(7527),
+       dD = FD(1349);
+     const uD = (0, kD.memo)((function(DD) {
+       let {
+         initialParameters: JD
+       } = DD;
+       const FD = (0, kD.useRef)(null),
+         sD = (0, kD.useRef)(null),
+         uD = (0, kD.useRef)(0),
+         pD = (0, kD.useRef)(null),
+         zD = JD.description,
+         jD = JD.hU,
+         {
+ ... (422 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L365-L369` → after: `L581-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L581-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L581-L845) · [Before (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L365-L369)

```diff
-       hp = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
+       zD = 1.08,
+       jD = .8,
+       tD = .95,
+       eD = 8,
+       yD = "[\"')\\]\u300d\u300f\uff09]*",
+       hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
+       rD = new RegExp(`[?\uff1f]${yD}$`),
+       GD = new RegExp(`[!\uff01]${yD}$`),
+       BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       LD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       SD = new RegExp(`[${LD}]`),
+       fD = new RegExp(`[${LD}]|[^${LD}]+`, "g"),
+       nD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
+ 
+     function qD(DD) {
+       let JD = 2166136261;
+ ... (249 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L371-L384` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L847-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L847-L878) · [Before (L371-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L371-L384)

```diff
-       tp = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       ep = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
-         AddedId: 65534,
-         MaxAdded: 32,
-         CubeFaces: 6,
-         Failed: 0
+       timedClick: class {
+         constructor(DD, JD, FD) {
+           var kD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (kD = this.parameters.GU) && void … [truncated]
+         }
+         handleMouseInput(DD) {
+           if (!DD || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(DD) {
+           this.isCompleted = !0, this.resolveRequest(DD)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L386-L411` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L880-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L880-L941) · [Before (L386-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L386-L411)

```diff
-       fp = {
-         Bytes: 88,
-         Inclination: 0,
-         Turbidity: 1,
-         Luminance: 2,
-         Rayleigh: 3,
-         MieCoefficient: 4,
-         MieDirectionalG: 5,
-         Distance: 6,
-         Azimuth: 7,
-         Params: 8,
-         SunPosition: 256,
-         CameraOffsetX: 512,
-         CameraOffsetY: 1024,
-         CameraOffsetZ: 2048,
-         Up: 4096,
- ... (10 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(DD, JD, FD) {
+           var kD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const sD = DD;
+           this.parameters = {
+             ...sD,
+             fU: UD.d.clamp(sD.fU, .05, 1)
+           }, this.progress = null !== (kD = sD.jU) && void 0 !== kD ? kD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(DD) {
+           this.isMouseDown = DD
+         }
+         handleTick(DD) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L413-L569` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L943-L989) · [Before (L413-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L413-L569)

```diff
-       Kp = {
-         None: 0,
-         InputOverCapacity: 1,
-         InputTruncated: 2,
-         InputUnknownKind: 3,
-         InputNonFinite: 4,
-         NetOverCapacity: 16,
-         NetTruncated: 17,
-         NetOversize: 18,
-         NetBadKind: 19,
-         NetConnUnknown: 20,
-         NetConnBackwards: 21,
-         WorkerOverCapacity: 32,
-         WorkerTruncated: 33,
-         WorkerUnknownKind: 34,
-         TimeNonFinite: 48,
- ... (141 more removed lines; see GitHub link above)
+       precisionBar: class {
+         constructor(DD, JD, FD) {
+           var kD, sD, xD, dD, uD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.speed = void 0, this.VU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const pD = DD;
+           this.parameters = {
+             ...pD,
+             speed: null !== (kD = pD.speed) && void 0 !== kD ? kD : .5,
+             VU: UD.d.clamp(pD.VU, .05, 1),
+             label: null !== (sD = pD.label) && void 0 !== sD ? sD : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (xD = pD.icon) && void 0 !== xD ? xD : null,
+             scale: null !== (dD = pD.scale) && void 0 !== dD ? dD : 1,
+             rotation: null !== (uD = pD.rotation) && void 0 !== uD ? uD : 0
+           }, this.speed = this.parameters.speed, this.VU = this.parameters.VU, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L571` → after: `L991-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L991-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L991-L1126) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L571)

```diff
-       Np = 8,
+       rhythmClick: class {
+         constructor(DD, JD, FD) {
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(DD) {
+           if (!DD || this.isCompleted) return;
+           const JD = this.getOuterCircleProgress();
+           if (JD <= this.parameters.mU && JD >= -this.parameters.mU) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TU) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, xD.B)(this.parameters.KU) && this.misses > this.parameters.KU ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (120 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L573-L598` → after: `L1128-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L1128-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/120.js#L1128-L1297) · [Before (L573-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/120.js#L573-L598)

```diff
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
-         CustomAnalyticsEvent: 31,
- ... (10 more removed lines; see GitHub link above)
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+             exclaimLiftSemitones: 1.5
+           },
+           syllableMs: 60
+ ... (154 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L2)

```diff
- export const ids = [120, 121];
+ export const ids = [121];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L26159` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L4) · [Before (L4-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L26159)

```diff
-   43625: (pp, op, gp) => {
-     var Zp = {
-       "./67/67_Atlas.png": 30210,
-       "./67/67_Model.glb": 36643,
-       "./67/67_Reconstructed.glb": 36646,
-       "./67/variations/0_67_default.png": 30219,
-       "./Armour Collector/Armour Collector_Atlas.png": 30227,
-       "./Armour Collector/Armour Collector_Model.glb": 36651,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 36657,
-       "./Armour Collector/variations/0_armour collector_default.png": 30229,
-       "./Bear/BearSaddle_Atlas.png": 30232,
-       "./Bear/Bear_Atlas.png": 30240,
-       "./Bear/Bear_Model.glb": 36660,
-       "./Bear/variations/0_bear_default.png": 30243,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30247,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 36665,
- ... (26140 more removed lines; see GitHub link above)
+   42215: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26163-L26166` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L7) · [Before (L26163-L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26163-L26166)

```diff
-       g: () => Ip,
-       k: () => Op,
-       l: () => zp,
-       o: () => lp
+       g: () => kD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26168-L26189` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L9-L14) · [Before (L26168-L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26168-L26189)

```diff
-     const Zp = Math.PI / 180,
-       Tp = 180 / Math.PI;
- 
-     function zp(pp, op, gp, Tp) {
-       const zp = pp * Zp * .5,
-         Op = op * Zp * .5,
-         ap = gp * Zp * .5;
-       Dp(Math.cos(zp), Math.sin(zp), Math.cos(Op), Math.sin(Op), Math.cos(ap), Math.sin(ap), Tp)
-     }
- 
-     function Op(pp, op, gp, Zp, Tp) {
-       ap(Zp, 0, pp), ap(Zp, 3, op), ap(Zp, 6, gp), Dp(Zp[1], Zp[2], Zp[4], Zp[5], Zp[7], Zp[8], Tp)
-     }
- 
-     function Dp(pp, op, gp, Zp, Tp, zp, Op) {
-       Op[0] = op * gp * Tp - pp * Zp * zp, Op[1] = pp * Zp * Tp + op * gp * zp, Op[2] = pp * gp * zp - op * Zp * Tp, Op[3] = pp * gp * Tp + op * Zp * zp
- ... (6 more removed lines; see GitHub link above)
+     const kD = 3,
+       sD = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26220` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L17) · [Before (L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26220)

```diff
-   43914: (pp, op, gp) => {
+   42221: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26227-L26583` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L22) · [Before (L26227-L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26227-L26583)

```diff
-     var Zp = gp(773),
-       Tp = gp(767),
-       zp = gp(42077),
-       Op = gp(43923),
-       Dp = gp(43931);
-     class ap extends Error {}
- 
-     function Bp(pp) {
-       return {
-         constant: pp,
-         input: -1
-       }
-     }
- 
-     function Ip(pp, op) {
-       return void 0 === pp ? 0 : jp(pp, 0, .001, 1e3, op)
- ... (341 more removed lines; see GitHub link above)
+     let kD = () => null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26586-L26714` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L25) · [Before (L26586-L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26586-L26714)

```diff
-       return function(pp) {
-         return cp.has(pp)
-       }(pp) ? Wp : mp
-     }
-     const Hp = new Map([...Gp].map((pp => [pp.toLowerCase(), pp])));
- 
-     function Yp(pp, op) {
-       const gp = "builtIn" === op,
-         Zp = gp ? wp : Gp,
-         Tp = [],
-         zp = (pp, op) => {
-           Tp.push({
-             severity: rp.e.Error,
-             source: pp,
-             message: op
-           })
- ... (113 more removed lines; see GitHub link above)
+       kD = DD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26718-L26722` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L29) · [Before (L26718-L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26718-L26722)

```diff
-       return {
-         severity: rp.e.Warning,
-         source: pp,
-         message: op
-       }
+       return kD(DD, JD)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26725` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L32) · [Before (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26725)

```diff
-   43963: (pp, op, gp) => {
+   7532: (DD, JD, FD) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26728-L26894` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L40) · [Before (L26728-L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26728-L26894)

```diff
-       g: () => Op,
-       i: () => zp
-     });
-     var Zp = gp(43937);
-     class Tp {
-       constructor(pp, op) {
-         this.binding = pp, this.rig = op, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = pp.layers.map((pp => {
-           for (const op of Dp(pp)) this.boneIndices(op);
-           return this.mask(pp.bones, `layer "${pp.name}"`)
-         }));
-         const gp = new Map;
-         for (const Zp of pp.actions.values()) this.boneIndices(Zp.clip.clip), gp.set(Zp.name, this.mask(Zp.bones, `action "${Zp.name}"`));
-         this.actionMasks = gp
-       }
-       get missingBones() {
-         return this.missing
- ... (151 more removed lines; see GitHub link above)
+       h: () => SD,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26898-L26899` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L45-L48) · [Before (L26898-L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26898-L26899)

```diff
-       s: () => ip,
-       t: () => Up
+       p: () => LD,
+       t: () => fD,
+       x: () => CD,
+       y: () => ZD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26901-L26905` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L50-L56) · [Before (L26901-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26901-L26905)

```diff
-     var Zp = gp(43937),
-       Tp = gp(43944);
-     const zp = /^-?\d+(\.\d+f?)?$/,
-       Op = "{([",
-       Dp = "})]";
+     var kD = FD(7537);
+     const sD = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let UD = sD;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26908-L26933` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L59) · [Before (L26908-L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26908-L26933)

```diff
-       return "" === pp || "0" === pp || pp.length > Tp.d ? pp : zp.test(pp) ? (-parseFloat(pp)).toString() : function(pp, op) {
-         if (pp.includes("return ")) return function(pp, op) {
-           let gp = "",
-             Zp = 0,
-             Tp = 0;
-           for (;;) {
-             const zp = pp.indexOf("return ", Tp);
-             if (-1 === zp) break;
-             const Op = zp + 7,
-               Dp = Ip(pp, Op);
-             if (-1 !== Dp) {
-               if (gp += pp.substring(Zp, Op) + op(pp.substring(Op, Dp)), Zp = Dp, Dp === pp.length) break;
-               Tp = Dp + 1
-             } else Tp = lp(pp, Op) + 1
-           }
-           return gp + pp.substring(Zp)
- ... (10 more removed lines; see GitHub link above)
+       UD = null !== DD && void 0 !== DD ? DD : sD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26936-L26958` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L62) · [Before (L26936-L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26936-L26958)

```diff
-     function Bp(pp) {
-       let op, gp = !0,
-         Zp = 0,
-         Tp = "";
-       for (const zp of pp) {
-         if (0 === Zp) {
-           let pp, Zp = !0;
-           if ("-" === zp && "*" !== op && "/" !== op) {
-             gp || op || (Tp += "+"), gp = !1;
-             continue
-           }
-           if (" " === zp || "\n" === zp) Zp = !1;
-           else {
-             if ("+" === zp && "*" !== op && "/" !== op) {
-               Tp += "-", gp = !1;
-               continue
- ... (7 more removed lines; see GitHub link above)
+     function dD() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26962-L26966` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L75-L77) · [Before (L26962-L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26962-L26966)

```diff
-     function Ip(pp, op) {
-       if (op >= pp.length || bp(pp[op])) return -1;
-       for (let gp = op + 1; gp < pp.length; gp++) {
-         if (";" === pp[gp]) return gp;
-         if (bp(pp[gp])) return -1
+     function GD(DD) {
+       return uD.add(DD), () => {
+         uD.delete(DD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26972-L26974` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L82-L86) · [Before (L26972-L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26972-L26974)

```diff
-       for (let gp = op; gp < pp.length; gp++)
-         if (bp(pp[gp])) return gp;
-       return pp.length
+       for (const kD of uD) try {
+         kD(DD)
+       } catch (FD) {
+         JD(FD)
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26978-L26987` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L90-L92) · [Before (L26978-L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26978-L26987)

```diff
-       return "\n" === pp || "\r" === pp || "\u2028" === pp || "\u2029" === pp
-     }
-     class jp extends Error {}
-     const qp = 3600,
-       Cp = /^(\d+(\.\d*)?|\.\d+)$/;
- 
-     function ip(pp, op) {
-       const gp = Cp.test(pp) ? Number(pp) : NaN;
-       if (!(gp >= 0 && gp <= qp)) throw new jp(`${op}: keyframe time "${pp}" must be a number of seconds from 0 to ${qp}`);
-       return gp
+       return pD.add(DD), () => {
+         pD.delete(DD)
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26991-L26994` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L96-L102) · [Before (L26991-L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26991-L26994)

```diff
-       const gp = pp.lerp_mode;
-       if (void 0 === gp || "linear" === gp) return !1;
-       if ("catmullrom" === gp) return !0;
-       throw new jp(`${op}: lerp_mode ${JSON.stringify(gp)} is not supported (linear or catmullrom)`)
+       const FD = zD < 0 ? 0 : DD - zD;
+       zD = DD;
+       for (const sD of pD) try {
+         sD(FD)
+       } catch (kD) {
+         JD(kD)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L26997-L27005` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L105-L107) · [Before (L26997-L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L26997-L27005)

```diff
-     function rp(pp, op, gp) {
-       if (Rp(pp)) {
-         const Zp = pp.pre,
-           Tp = pp.post,
-           zp = [];
-         Zp && zp.push(dp(Zp, op, gp));
-         const Op = Array.isArray(Zp) && Array.isArray(Tp) && Zp.length === Tp.length && Zp.every(((pp, op) => pp === Tp[op]));
-         if (Tp && !Op && zp.push(dp(Tp, op, gp)), 0 === zp.length) throw new jp(`${gp}: a keyframe needs "post" and optionally "pre"`);
-         return zp
+     function fD(DD) {
+       return jD.add(DD), () => {
+         jD.delete(DD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27010-L27031` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L111-L114) · [Before (L27010-L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27010-L27031)

```diff
-     function dp(pp, op, gp) {
-       if ("number" === typeof pp || "string" === typeof pp) return [pp, pp, pp];
-       if (Array.isArray(pp)) return function(pp, op) {
-         switch (op) {
-           case Zp.f.Position:
-             return [Vp(pp[0]), pp[1], pp[2]];
-           case Zp.f.Rotation:
-             return [Vp(pp[0]), Vp(pp[1]), pp[2]];
-           case Zp.f.Scale:
-             return pp
-         }
-       }(function(pp, op) {
-         for (const gp of pp)
-           if ("number" !== typeof gp && "string" !== typeof gp) throw new jp(`${op}: vector elements must be numbers or Molang strings`);
-         if (1 === pp.length) {
-           const op = pp[0];
- ... (6 more removed lines; see GitHub link above)
+     function nD(DD) {
+       return tD.add(DD), () => {
+         tD.delete(DD)
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27035` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L119) · [Before (L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27035)

```diff
-       return "number" === typeof pp ? 0 === pp ? 0 : -pp : ap(pp)
+       qD += DD
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27038-L27045` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L122-L124) · [Before (L27038-L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27038-L27045)

```diff
-     function vp(pp) {
-       let op = !1;
-       for (let Tp = 0; Tp < pp.length; Tp++) {
-         const zp = pp[Tp],
-           Op = pp[Tp + 1];
-         void 0 !== Op && 2 === Op.dataPoints.length && (gp = zp.dataPoints[zp.dataPoints.length - 1], Zp = Op.dataPoints[0], String(gp[0]) === String(Zp[0]) && String(gp[1]) === String(Zp[1]) && String(gp[2]) === String(Zp[2])) ? (Op.dataPoints.splice(0, 1), Sp(zp), op = !0) : vo … [truncated]
-       }
-       var gp, Zp
+     function cD() {
+       const DD = qD;
+       return qD = 0, DD
```
