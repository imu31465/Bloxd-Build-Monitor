# Changed — Bundle Modifications Report (Part 072 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `72 / 144` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L854-L863` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L396) · [Before (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L854-L863)

```diff
-       return ss.flatMap((ss => {
-         let {
-           sequence: ds,
-           url: xs
-         } = ss;
-         return void 0 === ds || void 0 === xs ? [] : [{
-           sequence: ds,
-           url: xs
-         }]
-       }))
+       return Boolean("svg" === FF.tagName || FF.ownerSVGElement)
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L867-L961` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L400-L404) · [Before (L867-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L867-L961)

```diff
-       return ss < ds.startMs ? ds.startMs - ss : ss > ds.endMs ? 2 * (ss - ds.endMs) : 0
-     }
-     class Nj {
-       constructor(ss, ds, xs, fs) {
-         this.data = ss, this.domClock = ds, this.timeline = xs, this.options = fs, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gj(ss.telemetryChunks, fs.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), fs.onTelemetryFailed, fs.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
- ... (79 more removed lines; see GitHub link above)
+       let IF = gF.get(FF);
+       if (IF || (IF = FF.createElement("a"), gF.set(FF, IF)), cF) {
+         if (cF.startsWith("blob:") || cF.startsWith("data:")) return cF
+       } else cF = "";
+       return IF.setAttribute("href", cF), IF.href
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L964-L977` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L407-L415) · [Before (L964-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L964-L977)

```diff
-     function Kj(ss) {
-       return ds => ss >= ds.startMs && ss < ds.endMs
-     }
-     class wj {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ss, ds, xs) => {
-             let {
-               replayer: fs
-             } = xs;
-             this.record(ss), ds && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(fs)
-             })))
-           }
+     function cc(FF, cF, IF, KF) {
+       return KF ? "src" === IF || "href" === IF && ("use" !== cF || "#" !== KF[0]) || "xlink:href" === IF && "#" !== KF[0] || "background" === IF && ["table", "td", "th"].includes(cF) ? WF(FF, KF) : "srcset" === IF ? function(FF, cF) {
+         if ("" === cF.trim()) return cF;
+         let IF = 0;
+ 
+         function KF(FF) {
+           let KF;
+           const sF = FF.exec(cF.substring(IF));
+           return sF ? (KF = sF[0], IF += KF.length, KF) : ""
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L979-L1002` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L417-L439) · [Before (L979-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L979-L1002)

```diff
-       }
-       settle(ss) {
-         const ds = ss.iframe.contentDocument;
-         if (null === ds || void 0 === ds || !ds.documentElement.classList.contains("rrweb-paused")) return;
-         const xs = ss.getMetaData().startTime + ss.getCurrentTime();
-         ! function(ss, ds, xs, fs) {
-           for (const Bs of ss) {
-             const ss = Bs.effect,
-               Gs = xs.get(ds.getId(ss.target)),
-               Ys = void 0 === Gs ? 1 / 0 : fs - Gs,
-               Xs = Math.min(Math.max(Ys, Number(Bs.currentTime)), Number(ss.getComputedTiming().endTime));
-             Number.isFinite(Xs) && (Bs.currentTime = Xs)
-           }
-         }(ds.getAnimations(), ss.getMirror(), this.addedAt, xs)
-       }
-       record(ss) {
- ... (8 more removed lines; see GitHub link above)
+         const sF = [];
+         for (; KF(EF), !(IF >= cF.length);) {
+           let AF = KF(wF);
+           if ("," === AF.slice(-1)) AF = WF(FF, AF.substring(0, AF.length - 1)), sF.push(AF);
+           else {
+             let KF = "";
+             AF = WF(FF, AF);
+             let uF = !1;
+             for (;;) {
+               const FF = cF.charAt(IF);
+               if ("" === FF) {
+                 sF.push((AF + KF).trim());
+                 break
+               }
+               if (uF) ")" === FF && (uF = !1);
+               else {
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1004` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L441) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1004)

```diff
-             of ss.data.adds) this.addedAt.set(ds.id, ss.timestamp)
+           }
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1020-L1026` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L461) · [Before (L1020-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1020-L1026)

```diff
-     function bj(ss, ds) {
-       let {
-         hosts: xs
-       } = ds, fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Bs = ss.trim();
-       if (/[\\\u0000-\u001f]/.test(Bs)) return !1;
-       if (!ej.test(Bs)) return !0;
+     function sc(FF, cF, IF, KF) {
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1028-L1031` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L463-L467) · [Before (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1028-L1031)

```diff
-       try {
-         Gs = new URL(Bs.startsWith("//") ? `https:${Bs}` : Bs)
-       } catch {
-         return !1
+       if (tF(FF)) {
+         if (sF = FF, !VF.childNodes(sF).length) return !1
+       } else {
+         if (null === VF.parentElement(FF)) return !1;
+         sF = VF.parentElement(FF)
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1033` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L469-L480) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1033)

```diff
-       return "data:" === Gs.protocol ? fs ? "text/css" !== Bs.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Rj.test(Bs) : "blob:" === Gs.protocol || ("http:" === Gs.protocol || "https:" === Gs.protocol) && xs.some((ss => Gs.hostname === ss || Gs.hostname.endsWith(`.${ss}`)))
+       try {
+         if ("string" === typeof cF) {
+           if (KF) {
+             if (sF.closest(`.${cF}`)) return !0
+           } else if (sF.classList.contains(cF)) return !0
+         } else if (Kc(sF, cF, KF)) return !0;
+         if (IF)
+           if (KF) {
+             if (sF.closest(IF)) return !0
+           } else if (sF.matches(IF)) return !0
+       } catch (AF) {}
+       return !1
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1037-L1042` → after: `L484-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L484-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L484-L695) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1037-L1042)

```diff
-       return ss.replace(Oj, (function(ss) {
-         for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
-         if (bj(fs.slice(0, 7).find((ss => "string" === typeof ss)), ds, !0)) return ss;
-         const Gs = ss.slice(0, 4).toLowerCase();
-         return "url(" === Gs ? `url("${Sj}")` : "@imp" === Gs ? `@import "${Sj}"` : `"${Sj}"`
-       }))
+       const {
+         doc: IF,
+         mirror: KF,
+         blockClass: sF,
+         blockSelector: AF,
+         needsMask: uF,
+         inlineStylesheet: iF,
+         maskInputOptions: oF = {},
+         maskTextFn: rF,
+         maskInputFn: GF,
+         dataURLOptions: kF = {},
+         inlineImages: QF,
+         recordCanvas: YF,
+         keepIframeSrcFn: zF,
+         newlyAddedElement: BF = !1,
+         cssCaptured: JF = !1
+ ... (196 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1046` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L699) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1046)

```diff
-       return gj.test(ss.replace(Oj, '""'))
+       return void 0 === FF || null === FF ? "" : FF.toLowerCase()
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1050-L1072` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L703-L715) · [Before (L1050-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1050-L1072)

```diff
-       let ds = "between";
-       for (let xs = 0; xs < ss.length; xs++) {
-         const fs = ss[xs];
-         if ("/" === fs && "*" === ss[xs + 1]) {
-           if (xs = ss.indexOf("*/", xs + 2), -1 === xs) return "open";
-           xs++, ds = "between"
-         } else if ('"' === fs || "'" === fs) {
-           for (xs++; xs < ss.length && ss[xs] !== fs && !/[\n\r\f]/.test(ss[xs]); xs++) "\\" === ss[xs] && xs++;
-           if (xs >= ss.length) return "open";
-           ds = "token"
-         } else "\\" === fs ? (xs++, ds = "token") : ";" === fs || "{" === fs || "}" === fs ? ds = "between" : /\s/.test(fs) || (ds = "token")
-       }
-       return ds
-     }
- 
-     function vj(ss, ds) {
- ... (7 more removed lines; see GitHub link above)
+       return !0 === FF || "all" === FF ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === FF,
+         headMetaDescKeywords: "all" === FF,
+         headTitleMutations: "all" === FF
+       } : FF || {}
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1076-L1091` → after: `L719-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L719-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L719-L783) · [Before (L1076-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1076-L1091)

```diff
-       const xs = pj.test(ss) ? vj(ss, ds) : ss;
-       return xs.split("/* rr_split */").every((ss => "between" === Hj(ss))) ? xs : ""
-     }
- 
-     function Tj(ss, ds, xs) {
-       if ("string" === typeof ds) {
-         const fs = ss.toLowerCase();
-         if (ij.has(fs)) return null;
-         if (Vj.has(fs)) return function(ss, ds) {
-           return ss.split(",").every((ss => {
-             const xs = ss.trim().split(/\s+/)[0];
-             return void 0 === xs || "" === xs || bj(xs, ds)
-           }))
-         }(ds, xs) ? ds : null;
-         if (Fj.has(fs)) {
-           return ds.split(";").every((ss => bj(ss, xs))) ? Tj("", ds, xs) : null
+       const {
+         doc: IF,
+         mirror: KF,
+         blockClass: sF,
+         blockSelector: AF,
+         maskTextClass: uF,
+         maskTextSelector: iF,
+         skipChild: oF = !1,
+         inlineStylesheet: rF = !0,
+         maskInputOptions: GF = {},
+         maskTextFn: kF,
+         maskInputFn: QF,
+         slimDOMOptions: YF,
+         dataURLOptions: zF = {},
+         inlineImages: BF = !1,
+         recordCanvas: JF = !1,
+ ... (49 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1093-L1106` → after: `L785-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L785-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L785-L838) · [Before (L1093-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1093-L1106)

```diff
-         return Lj.has(fs) ? bj(ds, xs) ? ds : null : "_csstext" === fs ? Uj(ds, xs) : pj.test(ds) ? vj(ds, xs) : ds
-       }
-       if (Array.isArray(ds)) return ds.map((ss => Tj("", ss, xs)));
-       if (null !== ds && "object" === typeof ds) {
-         const fs = "style" === ss.toLowerCase(),
-           Bs = {};
-         for (const [ss, Ys] of Object.entries(ds)) Bs[ss] = Tj(fs ? "" : ss, Ys, xs);
-         const {
-           id: Gs
-         } = Bs;
-         if ("number" === typeof Gs && xs.styleTextIds.has(Gs))
-           for (const ss of ["textContent", "value"]) {
-             const ds = Bs[ss];
-             "string" === typeof ds && (Bs[ss] = Uj(ds, xs))
+         return !1
+       }(TF, YF) || !PF && TF.type === bF.Text && !TF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ZF();
+       const XF = Object.assign(TF, {
+         id: dF
+       });
+       if (KF.add(FF, XF), -2 === dF) return null;
+       SF && SF(FF);
+       let yF = !oF;
+       if (XF.type === bF.Element) {
+         yF = yF && !XF.needBlock, delete XF.needBlock;
+         const cF = VF.shadowRoot(FF);
+         cF && pF(cF) && (XF.isShadowHost = !0)
+       }
+       if ((XF.type === bF.Document || XF.type === bF.Element) && yF) {
+         YF.headWhitespace && XF.type === bF.Element && "head" === XF.tagName && (PF = !1);
+         const cF = {
+ ... (38 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1126-L1138` → after: `L841-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L841-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L841-L904) · [Before (L1126-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1126-L1138)

```diff
-     }
- 
-     function Zj(ss) {
-       const ds = new Set,
-         xs = [];
-       yj(ss, ((ss, fs) => {
-         let {
-           id: Bs,
-           tagName: Gs
-         } = ss;
-         "number" === typeof Bs && ("string" === typeof Gs && "style" === Gs.toLowerCase() && ds.add(Bs), xs.push({
-           id: Bs,
-           parentId: fs
+       const lF = VF.parentNode(FF);
+       return lF && RF(lF) && pF(lF) && (XF.isShadow = !0), XF.type === bF.Element && "iframe" === XF.tagName && function(FF, cF, IF) {
+         const KF = FF.contentWindow;
+         if (!KF) return;
+         let sF, AF = !1;
+         try {
+           sF = KF.document.readyState
+         } catch (iF) {
+           return
+         }
+         if ("complete" !== sF) {
+           const KF = setTimeout((() => {
+             AF || (cF(), AF = !0)
+           }), IF);
+           return void FF.addEventListener("load", (() => {
+             clearTimeout(KF), AF = !0, cF()
+ ... (48 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1140-L1144` → after: `L906-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L906-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L906-L933) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1140-L1144)

```diff
-       }));
-       const fs = new Set;
-       for (const {
-           id: Bs,
-           parentId: Gs
+       }(FF, (() => {
+         if (eF) {
+           const cF = bc(FF, {
+             doc: IF,
+             mirror: KF,
+             blockClass: sF,
+             blockSelector: AF,
+             needsMask: aF,
+             maskTextClass: uF,
+             maskTextSelector: iF,
+             skipChild: !1,
+             inlineStylesheet: rF,
+             maskInputOptions: GF,
+             maskTextFn: kF,
+             maskInputFn: QF,
+             slimDOMOptions: YF,
+ ... (12 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1146-L1147` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L935) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1146-L1147)

```diff
-         of xs) "number" === typeof Gs && ds.has(Gs) && fs.add(Bs);
-       return fs
+       }), DF), XF
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1149-L1162` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L937) · [Before (L1149-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1149-L1162)

```diff
-     const Cj = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
+     const oc = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1164-L1167` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L939-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L939-L945) · [Before (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1164-L1167)

```diff
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(FF) {
+             FF.params.match(oc) && (FF.params = FF.params.replace(oc, "$1-$2"))
+           }
+         })
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1169-L1174` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L947-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L947-L959) · [Before (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1169-L1174)

```diff
-       zj = "(min-width: 0px)",
-       aj = "(not (min-width: 0px))",
-       lj = /@media\b[^{;]*/gi,
-       oj = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       mj = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Ij = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+       Gc = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const FF = [];
+           return {
+             Rule: function(cF) {
+               -1 === FF.indexOf(cF) && (FF.push(cF), cF.selectors.forEach((function(FF) {
+                 FF.includes(":hover") && (cF.selector += ",\n" + FF.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1177-L1180` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L962) · [Before (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1177-L1180)

```diff
-       const ds = ss.attributes,
-         xs = null === ds || void 0 === ds ? void 0 : ds.rel,
-         fs = null === ds || void 0 === ds ? void 0 : ds.href;
-       return "link" === ss.tagName && "string" === typeof xs && xs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof fs ? fs : null
+       return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1184-L1197` → after: `L966-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L966-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L966-L981) · [Before (L1184-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1184-L1197)

```diff
-       const ds = new Map;
-       yj(ss, (ss => {
-         const xs = Qj(ss);
-         null !== xs && ds.set(ss.id, xs)
-       }));
-       const xs = new Map;
-       for (const Bs of ss) {
-         const ss = Bs.data;
-         if (Bs.type === Zs.b.IncrementalSnapshot && (null === ss || void 0 === ss ? void 0 : ss.source) === Zs.c.Mutation)
-           for (const Bs of null !== (fs = ss.attributes) && void 0 !== fs ? fs : []) {
-             var fs;
-             const ss = Bs.attributes._cssText,
-               Gs = ds.get(Bs.id);
-             "string" !== typeof ss || void 0 === Gs || xs.has(Gs) || xs.set(Gs, ss)
+       if (FF.__esModule) return FF;
+       var cF = FF.default;
+       if ("function" == typeof cF) {
+         var IF = function FF() {
+           return this instanceof FF ? Reflect.construct(cF, arguments, this.constructor) : cF.apply(this, arguments)
+         };
+         IF.prototype = cF.prototype
+       } else IF = {};
+       return Object.defineProperty(IF, "__esModule", {
+         value: !0
+       }), Object.keys(FF).forEach((function(cF) {
+         var KF = Object.getOwnPropertyDescriptor(FF, cF);
+         Object.defineProperty(IF, cF, KF.get ? KF : {
+           enumerable: !0,
+           get: function() {
+             return FF[cF]
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1199-L1200` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L983-L984) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1199-L1200)

```diff
-       }
-       return xs
+         })
+       })), IF
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1203-L1238` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L990-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L990-L1021) · [Before (L1203-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1203-L1238)

```diff
-     function Pj(ss, ds, xs) {
-       var fs;
-       if ("string" === typeof ss) {
-         if (!ds) return ss;
-         const fs = function(ss) {
-           return ss.replace(mj, "$1-webkit-mask-clip: $3; $2")
-         }(ss);
-         return null === xs.pointer ? fs : function(ss, ds) {
-           return ss.replace(lj, (ss => ss.replace(oj, ((ss, xs, fs) => {
-             const Bs = xs.toLowerCase(),
-               Gs = Cj[ds][Bs];
-             if (void 0 === fs) return "none" === Gs ? aj : zj;
-             const Ys = fs.toLowerCase();
-             return Aj[Bs].includes(Ys) ? Ys === Gs ? zj : aj : ss
-           }))))
-         }(fs, xs.pointer)
- ... (20 more removed lines; see GitHub link above)
+     function Bc() {
+       if (Yc) return zc.exports;
+       Yc = 1;
+       var FF = String,
+         cF = function() {
+           return {
+             isColorSupported: !1,
+             reset: FF,
+             bold: FF,
+             dim: FF,
+             italic: FF,
+             underline: FF,
+             inverse: FF,
+             hidden: FF,
+             strikethrough: FF,
+             black: FF,
+ ... (16 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1240-L1252` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1023-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1023-L1024) · [Before (L1240-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1240-L1252)

```diff
-         }(ss, xs),
-         {
-           id: Gs
-         } = Bs,
-         Ys = "number" === typeof Gs && xs.styleTextIds.has(Gs);
-       let Xs = null;
-       for (const [rs, Es] of Object.entries(Bs)) {
-         const ss = Pj(Es, Ij.has(rs) || Ys && ("textContent" === rs || "value" === rs), xs);
-         ss !== Es && (Xs ??= {
-           ...Bs
-         }, Xs[rs] = ss)
-       }
-       return null !== (fs = Xs) && void 0 !== fs ? fs : Bs
+         };
+       return zc.exports = cF(), zc.exports.createColors = cF, zc.exports
```

#### 60. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1254-L1341` → after: `L1026-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1026-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1026-L1067) · [Before (L1254-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1254-L1341)

```diff
-     const nj = "brv-styles",
-       Mj = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       tj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class hj {
-       static create(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
-         if (!ds.some((ss => ss.type === Zs.b.FullSnapshot))) return null;
-         const rs = function(ss, ds) {
-           const xs = {
-             sheets: kj(ss),
-             styleTextIds: Zj(ss),
-             pointer: ds
-           };
-           return ss.map((ss => {
-             if (ss.type !== Zs.b.FullSnapshot && ss.type !== Zs.b.IncrementalSnapshot) return ss;
-             const ds = Pj(ss.data, !1, xs);
-             return ds === ss.data ? ss : {
- ... (72 more removed lines; see GitHub link above)
+     const Jc = Qc(Object.freeze(Object.defineProperty({
+       __proto__: null,
+       default: {}
+     }, Symbol.toStringTag, {
+       value: "Module"
+     })));
+     var Sc, Vc;
+ 
+     function tc() {
+       if (Vc) return Sc;
+       Vc = 1;
+       let FF = Bc(),
+         cF = Jc;
+       class IF extends Error {
+         constructor(FF, cF, KF, sF, AF, uF) {
+           super(FF), this.name = "CssSyntaxError", this.reason = FF, AF && (this.file = AF), sF && (this.source = sF), uF && (this.plugin = uF), "undefined" !== typeof cF && "undefined" !== typeof KF && ("number" === typeof cF ? (this.line = cF, this.column = KF) : (this.line = c … [truncated]
+ ... (26 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1343-L1346` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1069-L1075) · [Before (L1343-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1343-L1346)

```diff
-             return null
-           }(ss, this.canvasSelectors),
-           xs = this.videoLayer.element;
-         null !== ds ? (xs.previousSibling !== ds && ds.after(xs), xs.style.display = "", xs.style.left = `${ds.offsetLeft}px`, xs.style.top = `${ds.offsetTop}px`, xs.style.width = `${ds.offsetWidth}px`, xs.style.height = `${ds.offsetHeight}px`) : xs.style.display = "none"
+             return " " + AF(KF) + FF
+           })).join("\n")
+         }
+         toString() {
+           let FF = this.showSourceCode();
+           return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1349-L1374` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1079-L1082) · [Before (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1349-L1374)

```diff
-     const Dj = {
-       width: 1280,
-       height: 720
-     };
-     class sd {
-       constructor(ss, ds) {
-         this.root = ss, this.onViewportChanged = ds, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ss.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ss)
-       }
-       setViewport(ss) {
-         var ds;
-         null === ss || ss.width <= 0 || ss.height <= 0 || ss.width === (null === (ds = this.viewport) || void 0 === ds ? void 0 : ds.width) && ss.height === this.viewport.height || (this.viewport = ss, this.element.style.width = `${ss.width}px`, this.element.style.height = `${ss. … [truncated]
-       }
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
- ... (10 more removed lines; see GitHub link above)
+     var Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI = {};
+ 
+     function fI() {
+       return Rc || (Rc = 1, pI.isClean = Symbol("isClean"), pI.my = Symbol("my")), pI
```

#### 63. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1376-L1421` → after: `L1084-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1084-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1084-L1112) · [Before (L1376-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1376-L1421)

```diff
-     class jd {
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fj;
-         this.urls = void 0, this.urls = new Bj(ss, "video URLs", ds, xs)
-       }
-       reset(ss) {
-         this.urls.reset(ss.flatMap((ss => {
-           var ds;
-           return null !== (ds = function(ss) {
-             return "url" in ss ? null === ss.url ? null : {
-               sequence: ss.sequence,
-               url: ss.url
-             } : void 0 === ss.partUrls ? null : {
-               sequence: ss.sequence,
-               partUrls: ss.partUrls
- ... (30 more removed lines; see GitHub link above)
+ 
+     function MI() {
+       if (fc) return pc;
+       fc = 1;
+       const FF = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1424-L1492` → after: `L1115-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1115-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1115-L1249) · [Before (L1424-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1424-L1492)

```diff
-       })()))), fs.slice(0, Bs)
-     }
- 
-     function xd(ss) {
-       const ds = [];
-       let xs = 0;
-       for (const qs of ss) ds.push(xs), xs += qs.byteLength;
-       let fs = 0;
-       const Bs = xs => {
-           for (; ds[fs] > xs;) fs--;
-           for (; fs + 1 < ds.length && ds[fs + 1] <= xs;) fs++;
-           return ss[fs][xs - ds[fs]]
-         },
-         Gs = ss => Bs(ss) * 2 ** 24 + 65536 * Bs(ss + 1) + 256 * Bs(ss + 2) + Bs(ss + 3);
-       let Ys = 0,
-         Xs = !1,
- ... (53 more removed lines; see GitHub link above)
+         beforeAfter(FF, cF) {
+           let IF;
+           IF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === cF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
+           let KF = FF.parent,
+             sF = 0;
+           for (; KF && "root" !== KF.type;) sF += 1, KF = KF.parent;
+           if (IF.includes("\n")) {
+             let cF = this.raw(FF, null, "indent");
+             if (cF.length)
+               for (let FF = 0; FF < sF; FF++) IF += cF
+           }
+           return IF
+         }
+         block(FF, cF) {
+           let IF, KF = this.raw(FF, "between", "beforeOpen");
+           this.builder(cF + KF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), IF = this.raw(FF, "after")) : IF = this.raw(FF, "after", "emptyBody"), IF && this.builder(IF), this.builder("}", FF, "end")
+ ... (119 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1496-L1511` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1254-L1257) · [Before (L1496-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1496-L1511)

```diff
-     function Bd(ss, ds) {
-       return `${ss}/${ds}`
-     }
- 
-     function Gd(ss) {
-       const ds = function(ss) {
-         return ss.map(((ds, xs) => {
-           const fs = ss[xs + 1];
-           return void 0 === fs ? ds.endMs : Math.min(ds.endMs, fs.startMs)
-         }))
-       }(ss);
-       return ss.map(((ss, xs) => ({
-         ...ss,
-         endMs: ds[xs]
-       }))).filter((ss => ss.endMs > ss.startMs))
-     }
+     function eI() {
+       if (ec) return Mc;
+       ec = 1;
+       let FF = MI();
```

#### 66. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1513-L1523` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1259-L1260) · [Before (L1513-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1513-L1523)

```diff
-     function Yd(ss, ds) {
-       let xs = 0,
-         fs = ss.length - 1;
-       for (; xs <= fs;) {
-         const Bs = xs + fs >> 1,
-           Gs = ss[Bs];
-         if (ds < Gs.startMs) fs = Bs - 1;
-         else {
-           if (!(ds >= Gs.endMs)) return Gs;
-           xs = Bs + 1
-         }
+       function cF(cF, IF) {
+         new FF(IF).stringify(cF)
```

#### 67. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1525` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1262) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1525)

```diff
-       return null
+       return Mc = cF, cF.default = cF, Mc
```

#### 68. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1528-L1534` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1265-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1265-L1271) · [Before (L1528-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1528-L1534)

```diff
-     function Xd(ss, ds) {
-       return (ds - ss.startMs) / 1e3
-     }
- 
-     function rd(ss) {
-       return Math.max(.4, .1 * ss)
-     }
+     function DI() {
+       if (Lc) return Dc;
+       Lc = 1;
+       let {
+         isClean: FF,
+         my: cF
+       } = fI(), IF = tc(), KF = MI(), sF = eI();
```

#### 69. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1536-L1559` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1273-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1273-L1280) · [Before (L1536-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1536-L1559)

```diff
-     function Ed(ss) {
-       return Math.max(.0625, Math.min(16, ss))
-     }
-     class qd {
-       constructor(ss, ds, xs, fs, Bs, Gs, Ys) {
-         this.still = ds, this.clock = xs, this.frameDurationS = fs, this.wallNowMs = Bs, this.onLoadFailed = Ys, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Jd, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Gd(ss), this.segmentUrls = new jd(Gs), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
- ... (8 more removed lines; see GitHub link above)
+       function AF(FF, cF) {
+         let IF = new FF.constructor;
+         for (let KF in FF) {
+           if (!Object.prototype.hasOwnProperty.call(FF, KF)) continue;
+           if ("proxyCache" === KF) continue;
+           let sF = FF[KF],
+             uF = typeof sF;
+           "parent" === KF && "object" === uF ? cF && (IF[KF] = cF) : "source" === KF ? IF[KF] = sF : Array.isArray(sF) ? IF[KF] = sF.map((FF => AF(FF, IF))) : ("object" === uF && null !== sF && (sF = AF(sF)), IF[KF] = sF)
```

#### 70. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1562-L1589` → after: `L1284-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1284-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1284-L1292) · [Before (L1562-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1562-L1589)

```diff
-       failedAt(ss) {
-         const ds = Yd(this.segments, ss);
-         return null !== ds && this.failed.has(ds.sequence)
-       }
-       replaceSegments(ss, ds) {
-         for (const xs of this.slots.values()) this.release(xs);
-         this.slots.clear(), this.failed.clear(), this.segments = Gd(ss), this.segmentUrls.reset(this.segments), this.still = ds
-       }
-       update(ss) {
-         var ds, xs;
-         this.segmentUrls.update(this.segments, ss, this.clock.speed);
-         const fs = Yd(this.segments, ss),
-           Bs = function(ss, ds) {
-             const xs = ss.find((ss => ss.startMs > ds));
-             return void 0 === xs ? null : xs.startMs - ds <= ("parts" in xs ? 15e3 : 8e3) ? xs : null
-           }(this.segments, ss);
- ... (12 more removed lines; see GitHub link above)
+       class uF {
+         constructor() {
+           let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[FF] = !1, this[cF] = !0;
+           for (let FF in IF)
+             if ("nodes" === FF) {
+               this.nodes = [];
+               for (let cF of IF[FF]) "function" === typeof cF.clone ? this.append(cF.clone()) : this.append(cF)
+             } else this[FF] = IF[FF]
```

#### 71. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1591-L1605` → after: `L1294-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1294-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1294-L1299) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: ss,
-           sumAbsDriftMs: ds,
-           maxAbsDriftMs: xs,
-           withinOneFrame: fs,
-           seeks: Bs
-         } = this.stats;
-         return {
-           frames: ss,
-           meanAbsDriftMs: 0 === ss ? 0 : ds / ss,
-           maxAbsDriftMs: xs,
-           withinOneFrame: 0 === ss ? 1 : fs / ss,
-           seeks: Bs
+         addToError(FF) {
+           if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
+             let cF = this.source;
+             FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${cF.input.from}:${cF.start.line}:${cF.start.column}$&`)
+           }
+           return FF
```

#### 72. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1607-L1614` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1301-L1302) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         after(FF) {
+           return this.parent.insertAfter(this, FF), this
```

#### 73. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1616-L1655` → after: `L1304-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1304-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1304-L1348) · [Before (L1616-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1616-L1655)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const ss of this.slots.values()) this.release(ss);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(ss, ds) {
-         const {
-           video: xs
-         } = ss;
-         if (xs.seeking) return;
-         const {
-           playing: fs,
-           speed: Bs
- ... (24 more removed lines; see GitHub link above)
+         assign() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           for (let cF in FF) this[cF] = FF[cF];
+           return this
+         }
+         before(FF) {
+           return this.parent.insertBefore(this, FF), this
+         }
+         cleanRaws(FF) {
+           delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
+         }
+         clone() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+             cF = AF(this);
+           for (let IF in FF) cF[IF] = FF[IF];
+           return cF
+ ... (29 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1657-L1658` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1350-L1351) · [Before (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1657-L1658)

```diff
-             kind: "rate",
-             playbackRate: Ed(Math.max(.5 * Bs, Math.min(1.5 * Bs, Xs)))
+             get: (FF, cF) => "proxyOf" === cF ? FF : "root" === cF ? () => FF.root().toProxy() : FF[cF],
+             set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "prop" !== cF && "value" !== cF && "name" !== cF && "params" !== cF && "important" !== cF && "text" !== cF || FF.markDirty()), !0)
```

#### 75. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1816-L1827` → after: `L1354-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1354-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1354-L1481) · [Before (L1816-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1816-L1827)

```diff
-       }
-       getState() {
-         const ss = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ss),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ss),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         markDirty() {
+           if (this[FF]) {
+             this[FF] = !1;
+             let cF = this;
+             for (; cF = cF.parent;) cF[FF] = !1
+           }
+         }
+         next() {
+           if (!this.parent) return;
+           let FF = this.parent.index(this);
+           return this.parent.nodes[FF + 1]
+         }
+         positionBy(FF, cF) {
+           let IF = this.source.start;
+           if (FF.index) IF = this.positionInside(FF.index, cF);
+           else if (FF.word) {
+ ... (112 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1830-L1913` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1484) · [Before (L1830-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1830-L1913)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (68 more removed lines; see GitHub link above)
+       return Dc = uF, uF.default = uF, Dc
```

#### 77. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1926-L1976` → after: `L1487-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1487-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1487-L1496) · [Before (L1926-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1926-L1976)

```diff
-     function pd(ss) {
-       const [ds, xs] = (0, fs.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, fs.useEffect)((() => {
-         let ds = 0,
-           fs = "";
-         const Bs = () => {
-           ds = requestAnimationFrame(Bs);
-           const Gs = ss.timeline.toTime(ss.getPositionMs()),
-             {
-               actions: Ys,
-               keys: Xs
-             } = ss.input,
-             Ks = function(ss, ds) {
- ... (35 more removed lines; see GitHub link above)
+     function LI() {
+       if (xc) return Cc;
+       xc = 1;
+       let FF = DI();
+       class cF extends FF {
+         constructor(FF) {
+           FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
+             ...FF,
+             value: String(FF.value)
+           }), super(FF), this.type = "decl"
```

#### 78. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1978` → after: `L1498-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1498-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1498-L1502) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1978)

```diff
-       }), [ss]), ds
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return Cc = cF, cF.default = cF, Cc
```

#### 79. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1981-L2053` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1505-L1524) · [Before (L1981-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L1981-L2053)

```diff
-     function ud(ss) {
-       let {
-         controller: ds,
-         labels: xs
-       } = ss;
-       const {
-         bits: fs,
-         presses: Bs
-       } = pd(ds), Gs = ss => function(ss, ds) {
-         return 0 !== (ss & 1 << Ys.indexOf(ds))
-       }(fs, ss);
-       return (0, Fs.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, Fs.jsx)("div", {
-           className: "brv-input-slot",
- ... (57 more removed lines; see GitHub link above)
+     function CI() {
+       if (qc) return ac;
+       qc = 1;
+       return ac = {
+         nanoid: function() {
+           let FF = "",
+             cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; cF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return FF
+         },
+         customAlphabet: function(FF) {
+           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let IF = "",
+               KF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF;
+             for (; KF--;) IF += FF[Math.random() * FF.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2074` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1527-L1529) · [Before (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2074)

```diff
-     function ed(ss) {
+     function xI() {
+       if (Tc) return Pc;
+       Tc = 1;
```

#### 81. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2076` → after: `L1531-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1531-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1531-L1538) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2076)

```diff
-         path: ds
+         SourceMapConsumer: FF,
+         SourceMapGenerator: cF
+       } = Jc, {
+         existsSync: IF,
+         readFileSync: KF
+       } = Jc, {
+         dirname: sF,
+         join: AF
```

#### 82. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2078-L2084` → after: `L1540-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1540-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1540-L1606) · [Before (L2078-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2078-L2084)

```diff
-       return (0, Fs.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Fs.jsx)("path", {
-           d: ds
-         })
-       })
+       class uF {
+         constructor(FF, cF) {
+           if (!1 === cF.map) return;
+           this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
+           let IF = cF.map ? cF.map.prev : void 0,
+             KF = this.loadMap(cF.from, IF);
+           !this.mapFile && cF.from && (this.mapFile = cF.from), this.mapFile && (this.root = sF(this.mapFile)), KF && (this.text = KF)
+         }
+         consumer() {
+           return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
+         }
+         decodeInline(FF) {
+           if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
+           if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return cF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(cF, "base64").toString() : window.atob(cF);
+           var cF;
+           let IF = FF.match(/data:application\/json;([^,]+),/)[1];
+ ... (51 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2092` → after: `L1609-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1609-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1609-L1611) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2092)

```diff
-     function Sd(ss) {
+     function aI() {
+       if (Xc) return dc;
+       Xc = 1;
```

#### 84. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2094-L2112` → after: `L1613-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1613-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1613-L1746) · [Before (L2094-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2094-L2112)

```diff
-         label: ds,
-         onClick: xs,
-         children: fs
-       } = ss;
-       return (0, Fs.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: ds,
-         "aria-label": ds,
-         onClick: xs,
-         children: fs
-       })
-     }
- 
-     function bd(ss) {
-       if (!document.fullscreenEnabled) return;
- ... (3 more removed lines; see GitHub link above)
+         SourceMapConsumer: FF,
+         SourceMapGenerator: cF
+       } = Jc, {
+         fileURLToPath: IF,
+         pathToFileURL: KF
+       } = Jc, {
+         isAbsolute: sF,
+         resolve: AF
+       } = Jc, {
+         nanoid: uF
+       } = CI(), iF = Jc, bF = tc(), oF = xI(), rF = Symbol("fromOffsetCache"), GF = Boolean(FF && cF), kF = Boolean(AF && sF);
+       class QF {
+         constructor(FF) {
+           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
+           if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, cF.from && (!kF || /^\w+:\/\//.test(cF.from) || sF(cF.from) ? this.file = cF.from : this.file = AF(cF.from)), kF &&  … [truncated]
+ ... (118 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2115` → after: `L1749-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1749-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1749-L1751) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2115)

```diff
-     function Wd(ss) {
+     function qI() {
+       if (lc) return yc;
+       lc = 1;
```

#### 86. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2117-L2172` → after: `L1753-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1753-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1753-L1836) · [Before (L2117-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2117-L2172)

```diff
-         data: ds,
-         className: xs,
-         autoPlay: Bs = !1,
-         options: Gs,
-         labels: Ys = gd,
-         onController: Xs
-       } = ss;
-       const rs = (0, fs.useRef)(null),
-         Es = (0, fs.useRef)(null),
-         qs = (0, fs.useRef)(Gs);
-       qs.current = Gs;
-       const Ns = (0, fs.useRef)(Bs);
-       Ns.current = Bs;
-       const Ks = (0, fs.useRef)(Xs);
-       Ks.current = Xs;
-       const [ws, Ls] = (0, fs.useState)(null), [Vs, is] = (0, fs.useState)(null), [ps, us] = (0, fs.useState)(!0), gs = () => {
- ... (40 more removed lines; see GitHub link above)
+         SourceMapConsumer: FF,
+         SourceMapGenerator: cF
+       } = Jc, {
+         dirname: IF,
+         relative: KF,
+         resolve: sF,
+         sep: AF
+       } = Jc, {
+         pathToFileURL: uF
+       } = Jc, iF = aI(), bF = Boolean(FF && cF), oF = Boolean(IF && sF && KF && AF);
+       return yc = class {
+         constructor(FF, cF, IF, KF) {
+           this.stringify = FF, this.mapOpts = IF.map || {}, this.root = cF, this.opts = IF, this.css = KF, this.originalCSS = KF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
+         }
+         addAnnotation() {
+           let FF;
+ ... (68 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2174-L2248` → after: `L1838-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1838-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1838-L1843) · [Before (L2174-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2174-L2248)

```diff
-             switch (ds.toLowerCase()) {
-               case " ":
-               case "k":
-                 return {
-                   type: "togglePlay"
-                 };
-               case "arrowleft":
-                 return {
-                   type: "seekBy", deltaMs: xs ? -1e3 : -5e3
-                 };
-               case "arrowright":
-                 return {
-                   type: "seekBy", deltaMs: xs ? 1e3 : 5e3
-                 };
-               case "j":
-                 return {
- ... (59 more removed lines; see GitHub link above)
+           this.stringify(this.root, ((cF, iF, bF) => {
+             if (this.css += cF, iF && "end" !== bF && (uF.generated.line = KF, uF.generated.column = sF - 1, iF.source && iF.source.start ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.start.line, uF.original.column = iF.source.start.column - 1, this.map.addMapp … [truncated]
+               let FF = iF.parent || {
+                 raws: {}
+               };
+               ("decl" === iF.type || "atrule" === iF.type && !iF.nodes) && iF === FF.last && !FF.raws.semicolon || (iF.source && iF.source.end ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.end.line, uF.original.column = iF.source.end.column - 1, uF.generated.li … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2254-L2347` → after: `L1846-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1846-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1846-L1927) · [Before (L2254-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2254-L2347)

```diff
-         },
-         children: [(0, Fs.jsxs)("div", {
-           ref: rs,
-           className: "brv-viewport",
-           onClick: () => {
-             null === ws || void 0 === ws || ws.togglePlay()
-           },
-           children: [null !== Vs && null !== Vs.notice && (0, Fs.jsx)("div", {
-             className: "brv-overlay",
-             children: Ys[Vs.notice]
-           }), null !== ws && ps && Rs && (0, Fs.jsx)(ud, {
-             controller: ws,
-             labels: Ys
-           })]
-         }), null !== ws && null !== Vs && (0, Fs.jsxs)(Fs.Fragment, {
-           children: [(0, Fs.jsx)(es, {
- ... (78 more removed lines; see GitHub link above)
+         }
+         isAnnotation() {
+           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((FF => FF.annotation)))
+         }
+         isInline() {
+           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
+           let FF = this.mapOpts.annotation;
+           return ("undefined" === typeof FF || !0 === FF) && (!this.previous().length || this.previous().some((FF => FF.inline)))
+         }
+         isMap() {
+           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
+         }
+         isSourcesContent() {
+           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((FF => FF.withContent()))
+         }
+         outputFile() {
+ ... (66 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2352-L2386` → after: `L1930-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1930-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1930-L1936) · [Before (L2352-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2352-L2386)

```diff
-     function vd(ss) {
-       let {
-         gameAnalyticsId: ds,
-         recordingId: xs,
-         userContext: Bs,
-         autoPlay: Gs
-       } = ss;
-       const {
-         t: Ys
-       } = (0, Ss.I)(), [Xs, rs] = (0, fs.useState)({
-         status: "loading"
-       }), [Es, qs] = (0, fs.useState)(0), Ns = (0, fs.useMemo)((() => function(ss) {
-         return {
-           play: ss("studio:replayPlay"),
-           pause: ss("studio:replayPause"),
-           speed: ss("studio:replaySpeed"),
- ... (19 more removed lines; see GitHub link above)
+     function PI() {
+       if (Oc) return Hc;
+       Oc = 1;
+       let FF = DI();
+       class cF extends FF {
+         constructor(FF) {
+           super(FF), this.type = "comment"
```

#### 90. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2388-L2398` → after: `L1938-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1938-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1938-L1968) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2388-L2398)

```diff
-       }(Ys)), [Ys]), Ks = (0, fs.useMemo)((() => ({
-         resourceHosts: Hd,
-         loadTelemetryChunk: vs.u,
-         refreshUrls: async () => (0, vs.q)(await cd.b.getReplay(Bs, ds, xs)),
-         segmentUrls: {
-           load: async ss => (await cd.b.getReplaySegmentUrls(Bs, ds, xs, ss, [])).videoSegments,
-           maxSequences: Ts.d
-         },
-         telemetryUrls: {
-           load: async ss => (await cd.b.getReplaySegmentUrls(Bs, ds, xs, [], ss)).telemetrySegments,
-           maxSequences: Ts.j
+       }
+       return Hc = cF, cF.default = cF, Hc
+     }
+ 
+     function TI() {
+       if (hc) return Uc;
+       hc = 1;
+       let FF, cF, IF, KF, {
+           isClean: sF,
+           my: AF
+         } = fI(),
+         uF = LI(),
+         iF = PI(),
+         bF = DI();
+ 
+       function oF(FF) {
+ ... (15 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2400-L2425` → after: `L1970-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1970-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1970-L1997) · [Before (L2400-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2400-L2425)

```diff
-       })), [ds, xs]);
-       return (0, fs.useEffect)((() => {
-         let ss = !1;
-         return rs({
-           status: "loading"
-         }), (0, vs.y)({
-           getReplay: () => cd.b.getReplay(Bs, ds, xs),
-           loadDomEvents: vs.s,
-           onPreparing: () => {
-             rs({
-               status: "preparing"
-             })
-           },
-           wait: ss => new Promise((ds => {
-             setTimeout(ds, ss)
-           })),
- ... (10 more removed lines; see GitHub link above)
+         cleanRaws(FF) {
+           if (super.cleanRaws(FF), this.nodes)
+             for (let cF of this.nodes) cF.cleanRaws(FF)
+         }
+         each(FF) {
+           if (!this.proxyOf.nodes) return;
+           let cF, IF, KF = this.getIterator();
+           for (; this.indexes[KF] < this.proxyOf.nodes.length && (cF = this.indexes[KF], IF = FF(this.proxyOf.nodes[cF], cF), !1 !== IF);) this.indexes[KF] += 1;
+           return delete this.indexes[KF], IF
+         }
+         every(FF) {
+           return this.nodes.every(FF)
+         }
+         getIterator() {
+           this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
+           let FF = this.lastEach;
+ ... (12 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2427-L2455` → after: `L1999-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1999-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L1999-L2134) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2427-L2455)

```diff
-         })).catch((ds => {
-           console.error("Failed to load studio replay", ds), ss || rs({
-             status: "error",
-             message: (0, vs.m)(ds, Ys("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ss = !0
-         }
-       }), [ds, xs, Es]), "loading" === Xs.status ? (0, Fs.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, Fs.jsx)(Ws.d, {})
-       }) : "preparing" === Xs.status ? (0, Fs.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, Fs.jsx)(Ws.d, {}), Ys("studio:replayPreparing")]
-       }) : "error" === Xs.status ? (0, Fs.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+         }
+         index(FF) {
+           return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
+         }
+         insertAfter(FF, cF) {
+           let IF, KF = this.index(FF),
+             sF = this.normalize(cF, this.proxyOf.nodes[KF]).reverse();
+           KF = this.index(FF);
+           for (let AF of sF) this.proxyOf.nodes.splice(KF + 1, 0, AF);
+           for (let AF in this.indexes) IF = this.indexes[AF], KF < IF && (this.indexes[AF] = IF + sF.length);
+           return this.markDirty(), this
+         }
+         insertBefore(FF, cF) {
+           let IF, KF = this.index(FF),
+             sF = 0 === KF && "prepend",
+             AF = this.normalize(cF, this.proxyOf.nodes[KF], sF).reverse();
+ ... (120 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2458-L2476` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2137-L2157) · [Before (L2458-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2458-L2476)

```diff
-     function Ud(ss) {
-       let {
-         onPlay: ds
-       } = ss;
-       const {
-         t: xs
-       } = (0, Ss.I)();
-       return (0, Fs.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": xs("general:play"),
-         onClick: ds,
-         children: (0, Fs.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Fs.jsx)(Hs.e, {
-             name: "play"
- ... (3 more removed lines; see GitHub link above)
+     function dI() {
+       if (nc) return mc;
+       nc = 1;
+       let FF, cF, IF = TI();
+       class KF extends IF {
+         constructor(FF) {
+           super({
+             type: "document",
+             ...FF
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new FF(new cF, this, IF).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2505-L2535` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2160-L2166) · [Before (L2505-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2505-L2535)

```diff
-     function zd(ss) {
-       let {
-         item: ds,
-         selected: xs,
-         onSelect: fs
-       } = ss;
-       const {
-         t: Bs
-       } = (0, Ss.I)(), Ys = (0, vs.p)(ds);
-       return (0, Fs.jsxs)("button", {
-         type: "button",
-         className: Gs()("StudioReplayListItem", {
-           StudioReplayListItemSelected: xs
-         }),
-         onClick: fs,
-         children: [(0, Fs.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function XI() {
+       if (jc) return Zc;
+       jc = 1;
+       let FF = {};
+       return Zc = function(cF) {
+         FF[cF] || (FF[cF] = !0, "undefined" !== typeof console && console.warn && console.warn(cF))
+       }
```

#### 95. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2538-L2563` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2169-L2189) · [Before (L2538-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2538-L2563)

```diff
-     function ld(ss) {
-       let {
-         gameAnalyticsId: ds,
-         userContext: xs,
-         availability: fs
-       } = ss;
-       const {
-         t: Bs
-       } = (0, Ss.I)();
-       return "on" === fs ? (0, Fs.jsx)(od, {
-         gameAnalyticsId: ds,
-         userContext: xs
-       }) : "failed" === fs ? (0, Fs.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Fs.jsx)(Hs.e, {
-           name: "face-dizzy"
- ... (10 more removed lines; see GitHub link above)
+     function yI() {
+       if (wc) return Nc;
+       wc = 1;
+       class FF {
+         constructor(FF) {
+           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = FF, cF.node && cF.node.source) {
+             let FF = cF.node.rangeBy(cF);
+             this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
+           }
+           for (let IF in cF) this[IF] = cF[IF]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2566-L2598` → after: `L2192-L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2192-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2192-L2217) · [Before (L2566-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2566-L2598)

```diff
-     function od(ss) {
-       var ds, xs;
-       let {
-         gameAnalyticsId: Bs,
-         userContext: Ys
-       } = ss;
-       const {
-         t: Xs
-       } = (0, Ss.I)(), rs = function(ss, ds) {
-         const {
-           t: xs
-         } = (0, Ss.I)(), [Bs, Gs] = (0, fs.useState)({
-           status: "loading"
-         });
-         return (0, fs.useEffect)((() => {
-           let fs = !1;
- ... (17 more removed lines; see GitHub link above)
+     function lI() {
+       if (gc) return Ec;
+       gc = 1;
+       let FF = yI();
+       class cF {
+         constructor(FF, cF, IF) {
+           this.processor = FF, this.messages = [], this.root = cF, this.opts = IF, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(cF) {
+           let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           IF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (IF.plugin = this.lastPlugin.postcssPlugin);
+           let KF = new FF(cF, IF);
+           return this.messages.push(KF), KF
+ ... (10 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2600-L2605` → after: `L2219-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2219-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2219-L2232) · [Before (L2600-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2600-L2605)

```diff
-       function ys(ss) {
-         ss === Os && ss === is || (Ts.current = null, Rs.current = !0, gs(!0), ps(ss), qs((ds => {
-           (0, bs.f)(ds, Td, ss)
-         }), {
-           push: !0
-         }))
+     function HI() {
+       if (cI) return FI;
+       cI = 1;
+       let FF = TI();
+       class cF extends FF {
+         constructor(FF) {
+           super(FF), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
```

#### 98. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2608-L2612` → after: `L2237-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2237-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/327.js#L2237-L11240) · [Before (L2608-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/327.js#L2608-L2612)

```diff
-       function Zs(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         is !== Os && (Ts.current = is), qs((xs => {
-           (0, bs.f)(xs, Td, is), (0, bs.f)(xs, yd, (0, vs.g)(ss)), ds && (0, bs.f)(xs, Zd, null)
-         }))
+     function OI() {
+       if (KI) return II;
+       KI = 1;
+       let FF, cF, IF = TI();
+       class KF extends IF {
+         constructor(FF) {
+           super(FF), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(FF, cF, IF) {
+           let KF = super.normalize(FF);
+           if (cF)
+             if ("prepend" === IF) this.nodes.length > 1 ? cF.raws.before = this.nodes[1].raws.before : delete cF.raws.before;
+             else if (this.first !== cF)
+             for (let sF of KF) sF.raws.before = cF.raws.before;
+           return KF
+         }
+ ... (8988 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L5)

```diff
-   44239: (ss, ds, xs) => {
+   43954: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L7) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L10)

```diff
-       f: () => NY
+       installListedShaderPack: () => GF
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L12-L8457` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L9-L21) · [Before (L12-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L12-L8457)

```diff
-     var fs, Bs = Object.defineProperty,
-       Gs = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Bs(ss, ds, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: xs
-       }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs),
-       Ys = Object.defineProperty,
-       Xs = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Ys(ss, ds, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: xs
-       }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs),
-       rs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(rs || {});
-     const Es = {
- ... (8430 more removed lines; see GitHub link above)
+     var KF = IF(8377),
+       sF = IF(4446),
+       AF = IF(1400),
+       uF = IF(8422),
+       iF = IF(4443),
+       bF = IF(4441),
+       oF = IF(8463),
+       rF = IF(8449);
+     async function GF(FF) {
+       const cF = await (0, uF.loadPageShaderPackCompiler)();
+       if (null === cF) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8459-L8548` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L23-L26) · [Before (L8459-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8459-L8548)

```diff
- 
-     function OG(ss, ds, xs, fs) {
-       const Bs = [];
-       try {
-         const Gs = dB(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
-           return function(Bs) {
-             for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
-             if (!NB(this, ds, xs, !0)) {
-               const ss = function(ss) {
-                 return "experimental-webgl" === ss ? "webgl" : ss
-               }(Bs);
-               if ("__context" in this || (this.__context = ss), fs && ["webgl", "webgl2"].includes(ss))
-                 if (Ys[0] && "object" === typeof Ys[0]) {
-                   const ss = Ys[0];
-                   ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
-                 } else Ys.splice(0, 1, {
- ... (74 more removed lines; see GitHub link above)
+       const IF = await kF(FF, cF);
+       return "failed" === IF.kind ? IF : await (0, oF.saveShaderPack)(IF.stored, cF) ? ((0, bF.e)(), IF) : {
+         kind: "failed",
+         reason: "save"
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8551-L8565` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L29-L33) · [Before (L8551-L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8551-L8565)

```diff
-     class RG {
-       constructor(ss) {
-         Gs(this, "pendingCanvasMutations", new Map), Gs(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), Gs(this, "mirror"), Gs(this, "mutationCb"), Gs(this, "resetObservers"), Gs(this, "frozen", !1), Gs(this, "locked", !1), Gs(this, "processMutation", ((ss, ds) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: ds = "all",
-           win: xs,
-           blockClass: fs,
-           blockSelector: Bs,
-           recordCanvas: Ys,
-           dataURLOptions: Xs
+     async function kF(FF, cF) {
+       const IF = await async function(FF) {
+         let {
+           packId: cF,
+           sourceHash: IF
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8567-L8696` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L35-L38) · [Before (L8567-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8567-L8696)

```diff
-         this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ys && "all" === ds && this.initCanvasMutationObserver(xs, fs, Bs), Ys && "number" === typeof ds && this.initCanvasFPSObserver(ds, xs, fs, Bs, {
-           dataURLOptions: Xs
-         })
-       }
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
-       }
-       freeze() {
-         this.frozen = !0
-       }
-       unfreeze() {
-         this.frozen = !1
-       }
-       lock() {
-         this.locked = !0
-       }
- ... (114 more removed lines; see GitHub link above)
+         try {
+           const FF = await fetch(`${AF.clientSideServerUrls.s3Url}/${(0,KF.S)(cF,IF)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8698-L8772` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L40-L45) · [Before (L8698-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8698-L8772)

```diff
-           }(this.processMutation.bind(this), ss, ds, xs);
-         this.resetObservers = () => {
-           fs(), Bs(), Gs()
-         }
-       }
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       startRAFTimestamping() {
-         const ss = ds => {
-           this.rafStamps.latestId = ds, requestAnimationFrame(ss)
-         };
-         requestAnimationFrame(ss)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((ss, ds) => {
- ... (59 more removed lines; see GitHub link above)
+           });
+           if (!FF.ok) return console.error(`Failed to download shader pack ${cF} (${FF.status})`), null;
+           const sF = await FF.json();
+           return "object" !== typeof sF || null === sF ? (console.error(`Shader pack ${cF}'s source isn't an object`), null) : sF
+         } catch (sF) {
+           return console.error(`Failed to download shader pack ${cF}`, sF), null
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8774-L8808` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L47-L51) · [Before (L8774-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8774-L8808)

```diff
-         fs.length > 0 && (xs.styles = fs), this.adoptedStyleSheetCb(xs)
-       }
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
-       }
-       trackStylesheetInLinkElement(ss) {}
-     }
-     class bG {
-       constructor() {
-         Gs(this, "nodeMap", new WeakMap), Gs(this, "active", !1)
-       }
-       inOtherBuffer(ss, ds) {
-         const xs = this.nodeMap.get(ss);
-         return xs && Array.from(xs).some((ss => ss !== ds))
-       }
-       add(ss, ds) {
- ... (19 more removed lines; see GitHub link above)
+       }(FF);
+       if (null === IF) return {
+         kind: "failed",
+         reason: "download"
+       };
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8810-L8840` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L53-L54) · [Before (L8810-L8840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8810-L8840)

```diff
-         emit: ds,
-         checkoutEveryNms: xs,
-         checkoutEveryNth: fs,
-         blockClass: Bs = "rr-block",
-         blockSelector: Gs = null,
-         ignoreClass: Ys = "rr-ignore",
-         ignoreSelector: Xs = null,
-         maskTextClass: rs = "rr-mask",
-         maskTextSelector: Es = null,
-         inlineStylesheet: qs = !0,
-         maskAllInputs: Ns,
-         maskInputOptions: Ks,
-         slimDOMOptions: ws,
-         maskInputFn: Ls,
-         maskTextFn: Vs,
-         hooks: Fs,
- ... (15 more removed lines; see GitHub link above)
+         apiVersion: uF,
+         keepCircleShadows: bF
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8842-L8879` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L56-L58) · [Before (L8842-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8842-L8879)

```diff
-       PB = ys;
-       const Zs = !Rs || window.parent === window;
-       let Cs = !1;
-       if (!Zs) try {
-         window.parent.document && (Cs = !1)
-       } catch (ts) {
-         Cs = !0
-       }
-       if (Zs && !ds) throw new Error("emit function is required");
-       if (!Zs && !Cs) return () => {};
-       void 0 !== us && void 0 === Os.mousemove && (Os.mousemove = us), UG.reset();
-       const As = !0 === Ns ? {
-           color: !0,
-           date: !0,
-           "datetime-local": !0,
-           email: !0,
- ... (22 more removed lines; see GitHub link above)
+       if (!(0, iF.i)(uF)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8881-L8901` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L60-L63) · [Before (L8881-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8881-L8901)

```diff
-       WG = (ss, Bs) => {
-         var Gs;
-         const Ys = ss;
-         if (Ys.timestamp = jB(), !(null == (Gs = MB[0]) ? void 0 : Gs.isFrozen()) || Ys.type === TB.FullSnapshot || Ys.type === TB.IncrementalSnapshot && Ys.data.source === yB.Mutation || MB.forEach((ss => ss.unfreeze())), Zs) null == ds || ds(os(Ys), Bs);
-         else if (Cs) {
-           const ss = {
-             type: "rrweb",
-             event: os(Ys),
-             origin: window.location.origin,
-             isCheckout: Bs
-           };
-           window.parent.postMessage(ss, "*")
-         }
-         if (Ys.type === TB.FullSnapshot) as = Ys, ls = 0;
-         else if (Ys.type === TB.IncrementalSnapshot) {
-           if (Ys.data.source === yB.Mutation && Ys.data.isAttachIframe) return;
- ... (5 more removed lines; see GitHub link above)
+       const GF = (0, sF.s)(IF.files);
+       if ("string" === typeof GF) return console.error(`A listed shader pack breaks the pack rules: ${GF}`), {
+         kind: "failed",
+         reason: "invalid"
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8903-L8934` → after: `L65-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L65-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L65-L73) · [Before (L8903-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8903-L8934)

```diff
-       const ms = ss => {
-           WG({
-             type: TB.IncrementalSnapshot,
-             data: {
-               source: yB.Mutation,
-               ...ss
-             }
-           })
-         },
-         Is = ss => WG({
-           type: TB.IncrementalSnapshot,
-           data: {
-             source: yB.Scroll,
-             ...ss
-           }
-         }),
- ... (16 more removed lines; see GitHub link above)
+       const kF = await (0, rF.i)(cF, GF, !1);
+       if (!1 === (null === kF || void 0 === kF ? void 0 : kF.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const QF = {
+         manifest: (0, KF.p)(FF, {
+           apiVersion: uF,
+           keepCircleShadows: bF
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8936-L9094` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L75) · [Before (L8936-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L8936-L9094)

```diff
-         Ps = new rG({
-           mirror: UG,
-           mutationCb: ms,
-           stylesheetManager: ks,
-           recordCrossOriginIframes: Rs,
-           wrappedEmit: WG
-         });
-       for (const bs of vs || []) bs.getMirror && bs.getMirror({
-         nodeMirror: UG,
-         crossOriginIframeMirror: Ps.crossOriginIframeMirror,
-         crossOriginIframeStyleMirror: Ps.crossOriginIframeStyleMirror
-       });
-       const ns = new bG;
-       HG = new RG({
-         recordCanvas: es,
-         mutationCb: Qs,
- ... (143 more removed lines; see GitHub link above)
+         files: GF
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L9460-L10486` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/328.js#L78-L81) · [Before (L9460-L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/328.js#L9460-L10486)

```diff
-         type: "xstate.assign",
-         assignment: ss
-       }
-     }
- 
-     function IG(ss, ds) {
-       return "string" == typeof(ss = "string" == typeof ss && ds && ds[ss] ? ds[ss] : ss) ? {
-         type: ss
-       } : "function" == typeof ss ? {
-         type: ss.name,
-         exec: ss
-       } : ss
-     }
- 
-     function QG(ss) {
-       return function(ds) {
- ... (1011 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, oF.toStoredShaderPack)(QF, kF, {
+           packId: FF.packId,
+           sourceHash: FF.sourceHash
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L7` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/329.js#L5-L24) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/329.js#L4-L7)

```diff
-   44246: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ks,
-       installListedShaderPack: () => Ns
+   43960: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       FirebaseError: () => KF.c,
+       SDK_VERSION: () => KF.f,
+       _DEFAULT_ENTRY_NAME: () => KF.j,
+       cuF: () => KF.k,
+       _addOrOverwriteComponent: () => KF.l,
+       _apps: () => KF.n,
+       _clearComponents: () => KF.r,
+       _components: () => KF.s,
+       _getProvider: () => KF.u,
+       _registerComponent: () => KF.y,
+       _removeServiceInstance: () => KF.A,
+       deleteApp: () => KF.E,
+       getApp: () => KF.I,
+       getApps: () => KF.G,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L84` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/329.js#L26-L27) · [Before (L9-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/329.js#L9-L84)

```diff
-     var fs = xs(8337),
-       Bs = xs(4511),
-       Gs = xs(1429),
-       Ys = xs(8393),
-       Xs = xs(4507),
-       rs = xs(4500),
-       Es = xs(8428),
-       qs = xs(8416);
-     async function Ns(ss) {
-       const ds = await (0, Ys.loadPageShaderPackCompiler)();
-       if (null === ds) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const xs = await Ks(ss, ds);
-       return "failed" === xs.kind ? xs : await (0, Es.saveShaderPack)(xs.stored, ds) ? ((0, rs.h)(), xs) : {
- ... (60 more removed lines; see GitHub link above)
+     var KF = IF(43965);
+     (0, KF.Q)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/330.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/330.js#L1)

```diff
- /*! For license information please see d74n7s.330.a48ce43a.chunk.js.LICENSE.txt */
+ /*! For license information please see tjvbl.330.60b50e8b.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L5-L24` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/330.js#L5-L30) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/330.js#L5-L24)

```diff
-   44255: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       FirebaseError: () => fs.e,
-       SDK_VERSION: () => fs.g,
-       _DEFAULT_ENTRY_NAME: () => fs.h,
-       GGs: () => fs.l,
-       _addOrOverwriteComponent: () => fs.o,
-       _apps: () => fs.s,
-       _clearComponents: () => fs.v,
-       _components: () => fs.x,
-       _getProvider: () => fs.y,
-       _registerComponent: () => fs.z,
-       _removeServiceInstance: () => fs.B,
-       deleteApp: () => fs.D,
-       getApp: () => fs.I,
-       getApps: () => fs.H,
- ... (4 more removed lines; see GitHub link above)
+   43977: (FF, cF, IF) => {
+     IF.d(cF, {
+       C: () => aF,
+       F: () => GF,
+       G: () => rF,
+       K: () => kF,
+       O: () => OF,
+       R: () => YF,
+       T: () => BF,
+       X: () => eF,
+       Y: () => SF,
+       Z: () => VF,
+       ab: () => zF,
+       b: () => QF,
+       bb: () => JF,
+       c: () => fF,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L26-L27` → after: `L32-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L32-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/330.js#L32-L1233) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/330.js#L26-L27)

```diff
-     var fs = xs(44264);
-     (0, fs.T)("firebase", "9.23.0", "app")
+     const KF = function(FF) {
+         const cF = [];
+         let IF = 0;
+         for (let KF = 0; KF < FF.length; KF++) {
+           let sF = FF.charCodeAt(KF);
+           sF < 128 ? cF[IF++] = sF : sF < 2048 ? (cF[IF++] = sF >> 6 | 192, cF[IF++] = 63 & sF | 128) : 55296 === (64512 & sF) && KF + 1 < FF.length && 56320 === (64512 & FF.charCodeAt(KF + 1)) ? (sF = 65536 + ((1023 & sF) << 10) + (1023 & FF.charCodeAt(++KF)), cF[IF++] = sF >> 1 … [truncated]
+         }
+         return cF
+       },
+       sF = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1186 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1)

```diff
- /*! For license information please see d74n7s.331.ec25eadb.chunk.js.LICENSE.txt */
+ /*! For license information please see tjvbl.331.57bfbc58.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L5-L30` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L5-L18) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L5-L30)

```diff
-   44279: (ss, ds, xs) => {
-     xs.d(ds, {
-       $: () => is,
-       B: () => Us,
-       D: () => Ns,
-       G: () => qs,
-       I: () => Ks,
-       K: () => os,
-       L: () => Ls,
-       O: () => Fs,
-       P: () => bs,
-       T: () => Os,
-       W: () => ps,
-       Z: () => Vs,
-       bb: () => vs,
-       d: () => ws,
- ... (10 more removed lines; see GitHub link above)
+   43994: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       getAnalytics: () => jc,
+       getGoogleAnalyticsClientId: () => gc,
+       initializeAnalytics: () => Nc,
+       isSupported: () => wc,
+       logEvent: () => II,
+       setAnalyticsCollectionEnabled: () => FI,
+       setConsent: () => KI,
+       setCurrentScreen: () => Ec,
+       setDefaultEventParameters: () => cI,
+       setUserId: () => Wc,
+       setUserProperties: () => vc,
+       settings: () => nc
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L32-L438` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L20-L23) · [Before (L32-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L32-L438)

```diff
-     const fs = function(ss) {
-         const ds = [];
-         let xs = 0;
-         for (let fs = 0; fs < ss.length; fs++) {
-           let Bs = ss.charCodeAt(fs);
-           Bs < 128 ? ds[xs++] = Bs : Bs < 2048 ? (ds[xs++] = Bs >> 6 | 192, ds[xs++] = 63 & Bs | 128) : 55296 === (64512 & Bs) && fs + 1 < ss.length && 56320 === (64512 & ss.charCodeAt(fs + 1)) ? (Bs = 65536 + ((1023 & Bs) << 10) + (1023 & ss.charCodeAt(++fs)), ds[xs++] = Bs >> 1 … [truncated]
-         }
-         return ds
-       },
-       Bs = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (391 more removed lines; see GitHub link above)
+     var KF = IF(43965),
+       sF = IF(43985),
+       AF = IF(43977),
+       uF = IF(43971);
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L539-L583` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L124-L129) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L539-L583)

```diff
-     class es {
-       constructor(ss) {
-         this.container = ss
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((ss => {
-           if (function(ss) {
-               const ds = ss.getComponent();
-               return "VERSION" === (null === ds || void 0 === ds ? void 0 : ds.type)
-             }(ss)) {
-             const ds = ss.getImmediate();
-             return `${ds.library}/${ds.version}`
-           }
-           return null
-         })).filter((ss => ss)).join(" ")
-       }
- ... (29 more removed lines; see GitHub link above)
+     const fF = "@firebase/installations",
+       MF = "0.6.4",
+       eF = 1e4,
+       DF = `w:${MF}`,
+       LF = "FIS_v2",
+       CF = 36e5,
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L585-L610` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L131-L136) · [Before (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L585-L610)

```diff
-         [Rs]: "fire-core",
-         [Ws]: "fire-core-compat",
-         [Hs]: "fire-analytics",
-         [cs]: "fire-analytics-compat",
-         [Us]: "fire-app-check",
-         [vs]: "fire-app-check-compat",
-         [Ts]: "fire-auth",
-         [ys]: "fire-auth-compat",
-         [Zs]: "fire-rtdb",
-         [Cs]: "fire-rtdb-compat",
-         [As]: "fire-fn",
-         [zs]: "fire-fn-compat",
-         [as]: "fire-iid",
-         [ls]: "fire-iid-compat",
-         [os]: "fire-fcm",
-         [ms]: "fire-fcm-compat",
- ... (10 more removed lines; see GitHub link above)
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+         "app-offline": "Could not process request. Application offline.",
+         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L612-L613` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L138) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L612-L613)

```diff
-       dj = new Map,
-       xj = new Map;
+       aF = new AF.c("installations", "Installations", xF);
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L615-L620` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L140-L141) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L615-L620)

```diff
-     function fj(ss, ds) {
-       try {
-         ss.container.R_(ds)
-       } catch (xs) {
-         bs.debug(`Component ${ds.name} failed to register with FirebaseApp ${ss.name}`, xs)
-       }
+     function qF(FF) {
+       return FF instanceof AF.f && FF.code.includes("request-failed")
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L623-L624` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L144-L148) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L623-L624)

```diff
-     function Jj(ss, ds) {
-       ss.container.addOrOverwriteComponent(ds)
+     function PF(FF) {
+       let {
+         projectId: cF
+       } = FF;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${cF}/installations`
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L628-L632` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L152-L158) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L628-L632)

```diff
-       const ds = ss.name;
-       if (xj.has(ds)) return bs.debug(`There were multiple attempts to register component ${ds}.`), !1;
-       xj.set(ds, ss);
-       for (const xs of dj.values()) fj(xs, ss);
-       return !0
+       return {
+         token: FF.token,
+         requestStatus: 2,
+         expiresIn: (cF = FF.expiresIn, Number(cF.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var cF
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L634-L639` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L160-L167) · [Before (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L634-L639)

```diff
- 
-     function Gj(ss, ds) {
-       const xs = ss.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return xs && xs.triggerHeartbeat(), ss.container.getProvider(ds)
+     async function dF(FF, cF) {
+       const IF = (await cF.json()).error;
+       return aF.create("request-failed", {
+         requestName: FF,
+         serverCode: IF.code,
+         serverMessage: IF.message,
+         serverStatus: IF.status
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L642-L644` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L170-L178) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L642-L644)

```diff
-     function Yj(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sj;
-       Gj(ss, ds).clearInstance(xs)
+     function XF(FF) {
+       let {
+         apiKey: cF
+       } = FF;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": cF
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L647-L648` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L181-L188) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L647-L648)

```diff
-     function Xj() {
-       xj.clear()
+     function yF(FF, cF) {
+       let {
+         refreshToken: IF
+       } = cF;
+       const KF = XF(FF);
+       return KF.append("Authorization", function(FF) {
+         return `${LF} ${FF}`
+       }(IF)), KF
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L650-L696` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L190-L192) · [Before (L650-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L650-L696)

```diff
-     const rj = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       Ej = new Gs.g("app", "Firebase", rj);
-     class qj {
-       constructor(ss, ds, xs) {
- ... (31 more removed lines; see GitHub link above)
+     async function lF(FF) {
+       const cF = await FF();
+       return cF.status >= 500 && cF.status < 600 ? FF() : cF
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L701-L727` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L196-L198) · [Before (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L701-L727)

```diff
-       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         xs = ss;
-       if ("object" !== typeof ds) {
-         ds = {
-           name: ds
-         }
-       }
-       const Bs = Object.assign({
-           name: sj,
-           automaticDataCollectionEnabled: !1
-         }, ds),
-         Ys = Bs.name;
-       if ("string" !== typeof Ys || !Ys) throw Ej.create("bad-app-name", {
-         appName: String(Ys)
-       });
-       if (xs || (xs = (0, Gs.D)()), !xs) throw Ej.create("no-options");
- ... (11 more removed lines; see GitHub link above)
+       return new Promise((cF => {
+         setTimeout(cF, FF)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L731-L737` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L203-L214) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L731-L737)

```diff
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sj;
-       const ds = dj.get(ss);
-       if (!ds && ss === sj && (0, Gs.D)()) return Kj();
-       if (!ds) throw Ej.create("no-app", {
-         appName: ss
-       });
-       return ds
+       try {
+         const FF = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(FF), FF[0] = 112 + FF[0] % 16;
+         const cF = function(FF) {
+           const cF = (IF = FF, btoa(String.fromCharCode(...IF)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var IF;
+           return cF.substr(0, 22)
+         }(FF);
+         return OF.test(cF) ? cF : ""
+       } catch (FF) {
+         return ""
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L740-L745` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L217-L218) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L740-L745)

```diff
-     function Lj() {
-       return Array.from(dj.values())
-     }
-     async function Vj(ss) {
-       const ds = ss.name;
-       dj.has(ds) && (dj.delete(ds), await Promise.all(ss.container.getProviders().map((ss => ss.delete()))), ss.isDeleted = !0)
+     function hF(FF) {
+       return `${FF.appName}!${FF.appId}`
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L748-L761` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L222-L232) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L748-L761)

```diff
-     function Fj(ss, ds, xs) {
-       var Bs;
-       let Gs = null !== (Bs = jj[ss]) && void 0 !== Bs ? Bs : ss;
-       xs && (Gs += `-${xs}`);
-       const Ys = Gs.match(/\s|\//),
-         Xs = ds.match(/\s|\//);
-       if (Ys || Xs) {
-         const ss = [`Unable to register library "${Gs}" with version "${ds}":`];
-         return Ys && ss.push(`library name "${Gs}" contains illegal characters (whitespace or "/")`), Ys && Xs && ss.push("and"), Xs && ss.push(`version name "${ds}" contains illegal characters (whitespace or "/")`), void bs.warn(ss.join(" "))
-       }
-       Bj(new fs.f(`${Gs}-version`, (() => ({
-         library: Gs,
-         version: ds
-       })), "VERSION"))
+     function nF(FF, cF) {
+       const IF = hF(FF);
+       ZF(IF, cF),
+         function(FF, cF) {
+           const IF = NF();
+           IF && IF.postMessage({
+             key: FF,
+             fid: cF
+           });
+           wF()
+         }(IF, cF)
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L765-L766` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L236-L238) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L765-L766)

```diff
-       if (null !== ss && "function" !== typeof ss) throw Ej.create("invalid-log-argument");
-       (0, Bs.j)(ss, ds)
+       const IF = mF.get(FF);
+       if (IF)
+         for (const KF of IF) KF(cF)
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L769-L770` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L242-L245) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L769-L770)

```diff
-     function Oj(ss) {
-       (0, Bs.i)(ss)
+     function NF() {
+       return !jF && "BroadcastChannel" in self && (jF = new BroadcastChannel("[Firebase] FID Change"), jF.onmessage = FF => {
+         ZF(FF.data.key, FF.data.fid)
+       }), jF
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L772` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L247-L251) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L772)

```diff
-     const pj = "firebase-heartbeat-store";
+ 
+     function wF() {
+       0 === mF.size && jF && (jF.close(), jF = null)
+     }
+     const EF = "firebase-installations-store";
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L786-L788` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L265-L267) · [Before (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L786-L788)

```diff
-           fs(Fs(Ys.result), ss.oldVersion, ss.newVersion, Fs(Ys.transaction), ss)
-         })), xs && Ys.addEventListener("blocked", (ss => xs(ss.oldVersion, ss.newVersion, ss))), Xs.then((ss => {
-           Gs && ss.addEventListener("close", (() => Gs())), Bs && ss.addEventListener("versionchange", (ss => Bs(ss.oldVersion, ss.newVersion, ss)))
+           KF(JF(uF.result), FF.oldVersion, FF.newVersion, JF(uF.transaction))
+         })), IF && uF.addEventListener("blocked", (() => IF())), iF.then((FF => {
+           AF && FF.addEventListener("close", (() => AF())), sF && FF.addEventListener("versionchange", (() => sF()))
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L790` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L269) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L790)

```diff
-       }("firebase-heartbeat-database", 1, {
+       }("firebase-installations-database", 1, {
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L794-L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L273) · [Before (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L794-L798)

```diff
-       }).catch((ss => {
-         throw Ej.create("idb-open", {
-           originalErrorMessage: ss.message
-         })
-       }))), uj
+       })), gF
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L801-L813` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L276-L280) · [Before (L801-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L801-L813)

```diff
-       try {
-         const xs = (await gj()).transaction(pj, "readwrite"),
-           fs = xs.objectStore(pj);
-         await fs.put(ds, Rj(ss)), await xs.done
-       } catch (xs) {
-         if (xs instanceof Gs.i) bs.warn(xs.message);
-         else {
-           const ss = Ej.create("idb-set", {
-             originalErrorMessage: null === xs || void 0 === xs ? void 0 : xs.message
-           });
-           bs.warn(ss.message)
-         }
-       }
+       const IF = hF(FF),
+         KF = (await WF()).transaction(EF, "readwrite"),
+         sF = KF.objectStore(EF),
+         AF = await sF.get(IF);
+       return await sF.put(cF, IF), await KF.done, AF && AF.fid === cF.fid || nF(FF, cF.fid), cF
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L815-L817` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L282-L285) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L815-L817)

```diff
- 
-     function Rj(ss) {
-       return `${ss.name}!${ss.options.appId}`
+     async function Fc(FF) {
+       const cF = hF(FF),
+         IF = (await WF()).transaction(EF, "readwrite");
+       await IF.objectStore(EF).delete(cF), await IF.done
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L819-L851` → after: `L287-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L287-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L287-L310) · [Before (L819-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L819-L851)

```diff
-     class Sj {
-       constructor(ss) {
-         this.container = ss, this._heartbeatsCache = null;
-         const ds = this.container.getProvider("app").getImmediate();
-         this.Ww = new Wj(ds), this._heartbeatsCachePromise = this.Ww.read().then((ss => (this._heartbeatsCache = ss, ss)))
-       }
-       async triggerHeartbeat() {
-         const ss = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           ds = bj();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== ds && !this._heartbeatsCache.heartbeats.some((ss => ss.date === ds))) return this._heartbeatsCache.heartbeats.push({
-           date: ds,
-           agent: ss
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ss => {
-           const ds = new Date(ss.date).valueOf();
-           return Date.now() - ds <= 2592e6
-         })), this.Ww.overwrite(this._heartbeatsCache)
- ... (17 more removed lines; see GitHub link above)
+     async function cc(FF, cF) {
+       const IF = hF(FF),
+         KF = (await WF()).transaction(EF, "readwrite"),
+         sF = KF.objectStore(EF),
+         AF = await sF.get(IF),
+         uF = cF(AF);
+       return void 0 === uF ? await sF.delete(IF) : await sF.put(uF, IF), await KF.done, !uF || AF && AF.fid === uF.fid || nF(FF, uF.fid), uF
+     }
+     async function Ic(FF) {
+       let cF;
+       const IF = await cc(FF.appConfig, (IF => {
+         const KF = function(FF) {
+             const cF = FF || {
+               fid: UF(),
+               registrationStatus: 0
+             };
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L860` → after: `L313-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L313-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L313-L370) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L860)

```diff
-               fs = fs.slice(1)
+               const IF = {
+                   fid: cF.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 KF = async function(FF, cF) {
+                   try {
+                     const IF = await async function(FF, cF) {
+                       let {
+                         appConfig: IF,
+                         heartbeatServiceProvider: KF
+                       } = FF, {
+                         fid: sF
+                       } = cF;
+                       const AF = PF(IF),
+                         uF = XF(IF),
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L862-L864` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L372-L376) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: xs,
-               unsentEntries: fs
+             return 1 === cF.registrationStatus ? {
+               installationEntry: cF,
+               registrationPromise: Kc(FF)
+             } : {
+               installationEntry: cF
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L866-L871` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L378-L385) · [Before (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L866-L871)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           fs = (0, Gs.p)(JSON.stringify({
-             version: 2,
-             heartbeats: ds
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = ss, xs.length > 0 ? (this._heartbeatsCache.heartbeats = xs, await this.Ww.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Ww.overwrite(this._heartbeatsCache)), fs
+           }(FF, KF);
+         return cF = sF.registrationPromise, sF.installationEntry
+       }));
+       return "" === IF.fid ? {
+         installationEntry: await cF
+       } : {
+         installationEntry: IF,
+         registrationPromise: cF
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L875-L876` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L401-L405) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L875-L876)

```diff
-     function bj() {
-       return (new Date).toISOString().substring(0, 10)
+     function sc(FF) {
+       return cc(FF, (FF => {
+         if (!FF) throw aF.create("installation-not-found");
+         return Ac(FF)
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L878-L880` → after: `L407-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L407-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L407-L432) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L878-L880)

```diff
-     class Wj {
-       constructor(ss) {
-         this.app = ss, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+ 
+     function Ac(FF) {
+       return 1 === (cF = FF).registrationStatus && cF.registrationTime + eF < Date.now() ? {
+         fid: FF.fid,
+         registrationStatus: 0
+       } : FF;
+       var cF
+     }
+     async function uc(FF, cF) {
+       let {
+         appConfig: IF,
+         heartbeatServiceProvider: KF
+       } = FF;
+       const sF = function(FF, cF) {
+           let {
+             fid: IF
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L882-L883` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L434-L447) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L882-L883)

```diff
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, Gs.W)() && (0, Gs.jb)().then((() => !0)).catch((() => !1))
+       const iF = {
+           installation: {
+             sdkVersion: DF,
+             appId: IF.appId
+           }
+         },
+         bF = {
+           method: "POST",
+           headers: AF,
+           body: JSON.stringify(iF)
+         },
+         oF = await lF((() => fetch(sF, bF)));
+       if (oF.ok) {
+         return TF(await oF.json())
```

#### 33. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L885-L887` → after: `L449-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L449-L479) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L885-L887)

```diff
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(ss) {
+       throw await dF("Generate Auth Token", oF)
+     }
+     async function ic(FF) {
+       let cF, IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const KF = await cc(FF.appConfig, (KF => {
+         if (!oc(KF)) throw aF.create("not-registered");
+         const sF = KF.authToken;
+         if (!IF && function(FF) {
+             return 2 === FF.requestStatus && ! function(FF) {
+               const cF = Date.now();
+               return cF < FF.creationTime || FF.creationTime + FF.expiresIn < cF + CF
+             }(FF)
+           }(sF)) return KF;
+         if (1 === sF.requestStatus) return cF = async function(FF, cF) {
+           let IF = await bc(FF.appConfig);
+           for (; 1 === IF.authToken.requestStatus;) await HF(100), IF = await bc(FF.appConfig);
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L889-L890` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L481-L485) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L889-L890)

```diff
-               const ds = await gj();
-               return await ds.transaction(pj).objectStore(pj).get(Rj(ss))
+               const IF = await uc(FF, cF),
+                 KF = Object.assign(Object.assign({}, cF), {
+                   authToken: IF
+                 });
+               return await vF(FF.appConfig, KF), IF
```

#### 35. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L892-L895` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L487-L491) · [Before (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L892-L895)

```diff
-               if (ds instanceof Gs.i) bs.warn(ds.message);
-               else {
-                 const ss = Ej.create("idb-get", {
-                   originalErrorMessage: null === ds || void 0 === ds ? void 0 : ds.message
+               if (!qF(IF) || 401 !== IF.customData.serverCode && 404 !== IF.customData.serverCode) {
+                 const IF = Object.assign(Object.assign({}, cF), {
+                   authToken: {
+                     requestStatus: 0
+                   }
```

#### 36. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L897-L898` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L493-L495) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L897-L898)

```diff
-                 bs.warn(ss.message)
-               }
+                 await vF(FF.appConfig, IF)
+               } else await Fc(FF.appConfig);
+               throw IF
```

#### 37. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L900-L902` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L497) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L900-L902)

```diff
-           }(this.app) || {
-             heartbeats: []
-           }
+           }(FF, IF), IF
```

#### 38. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L905` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L553-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L553-L556) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L905)

```diff
-           heartbeats: []
+           app: cF,
+           appConfig: IF,
+           heartbeatServiceProvider: (0, KF.u)(cF, "heartbeat"),
+           _delete: () => Promise.resolve()
```

#### 39. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L907-L925` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L558-L571) · [Before (L907-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L907-L925)

```diff
-       }
-       async overwrite(ss) {
-         var ds;
-         if (await this._canUseIndexedDBPromise) {
-           const xs = await this.read();
-           return ej(this.app, {
-             lastSentHeartbeatDate: null !== (ds = ss.lastSentHeartbeatDate) && void 0 !== ds ? ds : xs.lastSentHeartbeatDate,
-             heartbeats: ss.heartbeats
-           })
-         }
-       }
-       async add(ss) {
-         var ds;
-         if (await this._canUseIndexedDBPromise) {
-           const xs = await this.read();
-           return ej(this.app, {
- ... (3 more removed lines; see GitHub link above)
+       },
+       Yc = FF => {
+         const cF = FF.getProvider("app").getImmediate(),
+           IF = (0, KF.u)(cF, kc).getImmediate();
+         return {
+           getId: () => async function(FF) {
+             const cF = FF,
+               {
+                 installationEntry: IF,
+                 registrationPromise: KF
+               } = await Ic(cF);
+             return KF ? KF.catch(console.error) : ic(cF).catch(console.error), IF.fid
+           }(IF),
+           getToken: FF => rc(IF, FF)
```

#### 40. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L931-L934` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L605) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L931-L934)

```diff
-       return (0, Gs.p)(JSON.stringify({
-         version: 2,
-         heartbeats: ss
-       })).length
+       return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
```

#### 41. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L936-L960` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L607-L617) · [Before (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L936-L960)

```diff
-     var Hj;
-     Hj = "", Bj(new fs.f("platform-logger", (ss => new es(ss)), "PRIVATE")), Bj(new fs.f("heartbeat", (ss => new Sj(ss)), "PRIVATE")), Fj(Rs, Ss, Hj), Fj(Rs, Ss, "esm2017"), Fj("fire-js", "")
-   },
-   44271: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Xs,
-       f: () => Bs
-     });
-     var fs = xs(44279);
-     class Bs {
-       constructor(ss, ds, xs) {
-         this.name = ss, this.instanceFactory = ds, this.type = xs, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(ss) {
-         return this.instantiationMode = ss, this
-       }
- ... (9 more removed lines; see GitHub link above)
+ 
+     function pc(FF, cF) {
+       const IF = function(FF, cF) {
+           let IF;
+           return window.trustedTypes && (IF = window.trustedTypes.createPolicy(FF, cF)), IF
+         }("firebase-js-sdk-policy", {
+           createScriptURL: tc
+         }),
+         KF = document.createElement("script"),
+         sF = `${Bc}?l=${FF}&id=${cF}`;
+       KF.src = IF ? null === IF || void 0 === IF ? void 0 : IF.createScriptURL(sF) : sF, KF.async = !0, document.head.appendChild(KF)
```

#### 42. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L962-L987` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L619-L621) · [Before (L962-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L962-L987)

```diff
-     const Gs = "[DEFAULT]";
-     class Ys {
-       constructor(ss, ds) {
-         this.name = ss, this.container = ds, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(ss) {
-         const ds = this.normalizeInstanceIdentifier(ss);
-         if (!this.instancesDeferred.has(ds)) {
-           const ss = new fs.d;
-           if (this.instancesDeferred.set(ds, ss), this.isInitialized(ds) || this.shouldAutoInitialize()) try {
-             const xs = this.getOrInitializeService({
-               instanceIdentifier: ds
-             });
-             xs && ss.resolve(xs)
-           } catch (xs) {}
-         }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function fc(FF, cF, IF, KF) {
+       return async function(sF) {
```

#### 43. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L989-L991` → after: `L623-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L623-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L623-L672) · [Before (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L989-L991)

```diff
-           return this.getOrInitializeService({
-             instanceIdentifier: xs
-           })
+           for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
+           if ("event" === sF) {
+             const [KF, sF] = uF;
+             await async function(FF, cF, IF, KF, sF) {
+               try {
+                 let AF = [];
+                 if (sF && sF.send_to) {
+                   let FF = sF.send_to;
+                   Array.isArray(FF) || (FF = [FF]);
+                   const KF = await Rc(IF);
+                   for (const IF of FF) {
+                     const FF = KF.find((FF => FF.measurementId === IF)),
+                       sF = FF && cF[FF.appId];
+                     if (!sF) {
+                       AF = [];
+                       break
+ ... (34 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L993-L1019` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L674) · [Before (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L993-L1019)

```diff
-           if (fs) return null;
-           throw Bs
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(ss) {
-         if (ss.name !== this.name) throw Error(`Mismatching Component ${ss.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ss, this.shouldAutoInitialize()) {
-           if (function(ss) {
-               return "EAGER" === ss.instantiationMode
-             }(ss)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: Gs
- ... (11 more removed lines; see GitHub link above)
+           Jc.error(bF)
```

#### 45. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1022-L1028` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L677-L682) · [Before (L1022-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1022-L1028)

```diff
-       clearInstance() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs;
-         this.instancesDeferred.delete(ss), this.instancesOptions.delete(ss), this.instances.delete(ss)
-       }
-       async delete() {
-         const ss = Array.from(this.instances.values());
-         await Promise.all([...ss.filter((ss => "INTERNAL" in ss)).map((ss => ss.INTERNAL.delete())), ...ss.filter((ss => "_delete" in ss)).map((ss => ss._delete()))])
+     }
+     const Mc = new class {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = FF, this.intervalMillis = cF
```

#### 46. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1030-L1031` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L684-L685) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getThrottleMetadata(FF) {
+         return this.throttleMetadata[FF]
```

#### 47. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1033-L1035` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L687-L688) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs;
-         return this.instances.has(ss)
+       setThrottleMetadata(FF, cF) {
+         this.throttleMetadata[FF] = cF
```

#### 48. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1037-L1039` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L690-L691) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1037-L1039)

```diff
-       getOptions() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs;
-         return this.instancesOptions.get(ss) || {}
+       deleteThrottleMetadata(FF) {
+         delete this.throttleMetadata[FF]
```

#### 49. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1041-L1055` → after: `L693-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L693-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L693-L758) · [Before (L1041-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1041-L1055)

```diff
-       initialize() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: ds = {}
-         } = ss, xs = this.normalizeInstanceIdentifier(ss.instanceIdentifier);
-         if (this.isInitialized(xs)) throw Error(`${this.name}(${xs}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const fs = this.getOrInitializeService({
-           instanceIdentifier: xs,
-           options: ds
-         });
-         for (const [Bs, Gs] of this.instancesDeferred.entries()) {
-           xs === this.normalizeInstanceIdentifier(Bs) && Gs.resolve(fs)
-         }
-         return fs
+     };
+ 
+     function ec(FF) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": FF
+       })
+     }
+     async function Dc(FF) {
+       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mc,
+         IF = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: KF,
+         apiKey: sF,
+         measurementId: AF
+       } = FF.options;
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1057-L1064` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L760-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L760-L795) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1057-L1064)

```diff
-       oE(ss, ds) {
-         var xs;
-         const fs = this.normalizeInstanceIdentifier(ds),
-           Bs = null !== (xs = this.onInitCallbacks.get(fs)) && void 0 !== xs ? xs : new Set;
-         Bs.add(ss), this.onInitCallbacks.set(fs, Bs);
-         const Gs = this.instances.get(fs);
-         return Gs && ss(Gs, fs), () => {
-           Bs.delete(ss)
+       try {
+         const cF = await async function(FF) {
+           var cF;
+           const {
+             appId: IF,
+             apiKey: KF
+           } = FF, sF = {
+             method: "GET",
+             headers: ec(KF)
+           }, AF = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", IF), uF = await fetch(AF, sF);
+           if (200 !== uF.status && 304 !== uF.status) {
+             let FF = "";
+             try {
+               const IF = await uF.json();
+               (null === (cF = IF.error) || void 0 === cF ? void 0 : cF.message) && (FF = IF.error.message)
+             } catch (iF) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1066-L1093` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L797-L802) · [Before (L1066-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1066-L1093)

```diff
-       }
-       invokeOnInitCallbacks(ss, ds) {
-         const xs = this.onInitCallbacks.get(ds);
-         if (xs)
-           for (const Bs of xs) try {
-             Bs(ss, ds)
-           } catch (fs) {}
-       }
-       getOrInitializeService(ss) {
-         let {
-           instanceIdentifier: ds,
-           options: xs = {}
-         } = ss, fs = this.instances.get(ds);
-         if (!fs && this.component && (fs = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (Bs = ds, Bs === Gs ? void 0 : Bs),
-             options: xs
- ... (12 more removed lines; see GitHub link above)
+         const KF = 503 === Number(null === (iF = null === cF || void 0 === cF ? void 0 : cF.customData) || void 0 === iF ? void 0 : iF.httpStatus) ? (0, AF.r)(sF, uF.intervalMillis, 30) : (0, AF.r)(sF, uF.intervalMillis),
+           GF = {
+             throttleEndTimeMillis: Date.now() + KF,
+             backoffCount: sF + 1
+           };
+         return uF.setThrottleMetadata(bF, GF), Jc.debug(`Calling attemptFetch again in ${KF} millis`), Lc(FF, GF, IF, uF)
```

#### 52. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1097-L1106` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L806-L807) · [Before (L1097-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1097-L1106)

```diff
-       constructor(ss) {
-         this.name = ss, this.providers = new Map
-       }
-       R_(ss) {
-         const ds = this.getProvider(ss.name);
-         if (ds.isComponentSet()) throw new Error(`Component ${ss.name} has already been registered with ${this.name}`);
-         ds.setComponent(ss)
-       }
-       addOrOverwriteComponent(ss) {
-         this.getProvider(ss.name).isComponentSet() && this.providers.delete(ss.name), this.R_(ss)
+       constructor() {
+         this.listeners = []
```

#### 53. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1108-L1111` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L809-L810) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1108-L1111)

```diff
-       getProvider(ss) {
-         if (this.providers.has(ss)) return this.providers.get(ss);
-         const ds = new Ys(ss, this);
-         return this.providers.set(ss, ds), ds
+       addEventListener(FF) {
+         this.listeners.push(FF)
```

#### 54. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1113-L1114` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L812-L813) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       abort() {
+         this.listeners.forEach((FF => FF()))
```

#### 55. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1117-L1153` → after: `L816-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L816-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L816-L852) · [Before (L1117-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1117-L1153)

```diff
-   },
-   44283: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Bs,
-       e: () => Es,
-       i: () => qs,
-       j: () => Ns
-     });
-     const fs = [];
-     var Bs;
-     ! function(ss) {
-       ss[ss.DEBUG = 0] = "DEBUG", ss[ss.VERBOSE = 1] = "VERBOSE", ss[ss.INFO = 2] = "INFO", ss[ss.WARN = 3] = "WARN", ss[ss.ERROR = 4] = "ERROR", ss[ss.SILENT = 5] = "SILENT"
-     }(Bs || (Bs = {}));
-     const Gs = {
-         debug: Bs.DEBUG,
-         verbose: Bs.VERBOSE,
- ... (21 more removed lines; see GitHub link above)
+     let xc, ac;
+ 
+     function qc(FF) {
+       ac = FF
+     }
+ 
+     function Pc(FF) {
+       xc = FF
+     }
+     async function Tc(FF, cF, IF, KF, sF, uF, iF) {
+       var bF;
+       const oF = Dc(FF);
+       oF.then((cF => {
+         IF[cF.measurementId] = cF.appId, FF.options.measurementId && cF.measurementId !== FF.options.measurementId && Jc.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${cF.measurement … [truncated]
+       })).catch((FF => Jc.error(FF))), cF.push(oF);
+       const rF = async function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1156-L1166` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L855) · [Before (L1156-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1156-L1166)

```diff
-         this.name = ss, this._logLevel = Ys, this._logHandler = rs, this._userLogHandler = null, fs.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(ss) {
-         if (!(ss in Bs)) throw new TypeError(`Invalid value "${ss}" assigned to \`logLevel\``);
-         this._logLevel = ss
-       }
-       setLogLevel(ss) {
-         this._logLevel = "string" === typeof ss ? Gs[ss] : ss
+         this.app = FF
```

#### 57. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1168-L1169` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L857-L858) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       _delete() {
+         return delete Xc[this.app.options.appId], Promise.resolve()
```

#### 58. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1171-L1199` → after: `L860-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L860-L911) · [Before (L1171-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1171-L1199)

```diff
-       set logHandler(ss) {
-         if ("function" !== typeof ss) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ss
-       }
-       get userLogHandler() {
-         return this._userLogHandler
-       }
-       set userLogHandler(ss) {
-         this._userLogHandler = ss
-       }
-       debug() {
-         for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
-         this._userLogHandler && this._userLogHandler(this, Bs.DEBUG, ...ds), this._logHandler(this, Bs.DEBUG, ...ds)
-       }
-       log() {
-         for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
- ... (13 more removed lines; see GitHub link above)
+     }
+     let Xc = {},
+       yc = [];
+     const lc = {};
+     let Hc, Oc, Uc = "dataLayer",
+       hc = "gtag",
+       mc = !1;
+ 
+     function nc(FF) {
+       if (mc) throw Vc.create("already-initialized");
+       FF.dataLayerName && (Uc = FF.dataLayerName), FF.gtagName && (hc = FF.gtagName)
+     }
+ 
+     function Zc(FF, cF, IF) {
+       ! function() {
+         const FF = [];
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1204-L1206` → after: `L925-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L925-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L925-L992) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1204-L1206)

```diff
-       fs.forEach((ds => {
-         ds.setLogLevel(ss)
-       }))
+       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const IF = (0, KF.u)(FF, zc);
+       if (IF.isInitialized()) {
+         const FF = IF.getImmediate();
+         if ((0, AF.y)(cF, IF.getOptions())) return FF;
+         throw Vc.create("already-initialized")
+       }
+       return IF.initialize({
+         options: cF
+       })
+     }
+     async function wc() {
+       if ((0, AF.T)()) return !1;
+       if (!(0, AF.j)()) return !1;
+       if (!(0, AF.Z)()) return !1;
+       try {
+ ... (52 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1210-L1230` → after: `L996-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L996-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L996-L1013) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1210-L1230)

```diff
-       for (const xs of fs) {
-         let fs = null;
-         ds && ds.level && (fs = Gs[ds.level]), xs.userLogHandler = null === ss ? null : function(ds, xs) {
-           for (var Gs = arguments.length, Ys = new Array(Gs > 2 ? Gs - 2 : 0), Xs = 2; Xs < Gs; Xs++) Ys[Xs - 2] = arguments[Xs];
-           const rs = Ys.map((ss => {
-             if (null == ss) return null;
-             if ("string" === typeof ss) return ss;
-             if ("number" === typeof ss || "boolean" === typeof ss) return ss.toString();
-             if (ss instanceof Error) return ss.message;
-             try {
-               return JSON.stringify(ss)
-             } catch (ds) {
-               return null
-             }
-           })).filter((ss => ss)).join(" ");
-           xs >= (null !== fs && void 0 !== fs ? fs : ds.logLevel) && ss({
- ... (5 more removed lines; see GitHub link above)
+       FF = (0, AF.O)(FF), async function(FF, cF) {
+         const IF = await FF;
+         window[`ga-disable-${IF}`] = !cF
+       }(Xc[FF.app.options.appId], cF).catch((FF => Jc.error(FF)))
+     }
+ 
+     function cI(FF) {
+       Oc ? Oc("set", FF) : Pc(FF)
+     }
+ 
+     function II(FF, cF, IF, KF) {
+       FF = (0, AF.O)(FF), async function(FF, cF, IF, KF, sF) {
+         if (sF && sF.global) FF("event", IF, KF);
+         else {
+           const sF = await cF;
+           FF("event", IF, Object.assign(Object.assign({}, KF), {
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1232` → after: `L1015-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1015-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/331.js#L1015-L1019) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/331.js#L1232)

```diff
-       }
+       }(Oc, Xc[FF.app.options.appId], cF, IF, KF).catch((FF => Jc.error(FF)))
+     }
+ 
+     function KI(FF) {
+       Oc ? Oc("consent", "update", FF) : qc(FF)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L1)

```diff
- /*! For license information please see d74n7s.332.d3bc09ec.chunk.js.LICENSE.txt */
+ /*! For license information please see tjvbl.332.ef46b5b1.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L5-L68` → after: `L5-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L5-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L5-L2364) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L5-L68)

```diff
-   44290: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       getAnalytics: () => nj,
-       getGoogleAnalyticsClientId: () => Dj,
-       initializeAnalytics: () => Mj,
-       isSupported: () => tj,
-       logEvent: () => fd,
-       setAnalyticsCollectionEnabled: () => dd,
-       setConsent: () => Jd,
-       setCurrentScreen: () => hj,
-       setDefaultEventParameters: () => xd,
-       setUserId: () => sd,
-       setUserProperties: () => jd,
-       settings: () => kj
-     });
-     var fs = xs(44264),
- ... (48 more removed lines; see GitHub link above)
+     43997: (FF, cF, IF) => {
+         IF.r(cF), IF.d(cF, {
+           ActionCodeOperation: () => kF,
+           ActionCodeURL: () => gc,
+           AuthCredential: () => lc,
+           AuthErrorCodes: () => JF,
+           EmailAuthCredential: () => Zc,
+           EmailAuthProvider: () => vc,
+           FacebookAuthProvider: () => KI,
+           FactorId: () => bF,
+           GithubAuthProvider: () => AI,
+           GoogleAuthProvider: () => sI,
+           OAuthCredential: () => Nc,
+           OAuthProvider: () => II,
+           OperationType: () => GF,
+           PhoneAuthCredential: () => Ec,
+ ... (2344 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L70-L81` → after: `L2366-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2366-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L2366-L2413) · [Before (L70-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L70-L81)

```diff
-           ss.addEventListener("complete", Bs), ss.addEventListener("error", Gs), ss.addEventListener("abort", Gs)
-         }));
-         qs.set(ss, ds)
-       }(ss), ds = ss, (Xs || (Xs = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => ds instanceof ss)) ? new Proxy(ss, Ls) : ss);
-       var ds
-     }
- 
-     function is(ss) {
-       if (ss instanceof IDBRequest) return function(ss) {
-         const ds = new Promise(((ds, xs) => {
-           const fs = () => {
-               ss.removeEventListener("success", Bs), ss.removeEventListener("error", Gs)
+           if (null === (KF = sF._getRecaptchaConfig()) || void 0 === KF ? void 0 : KF.emailPasswordEnabled) {
+             const FF = await Cc(sF, AF, "getOobCode", !0);
+             IF && CI(sF, FF, IF), await mc(sF, FF)
+           } else IF && CI(sF, AF, IF), await mc(sF, AF).catch((async FF => {
+             if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
+             {
+               console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
+               const FF = await Cc(sF, AF, "getOobCode", !0);
+               IF && CI(sF, FF, IF), await mc(sF, FF)
+             }
+           }))
+         }
+         async function aI(FF, cF, IF) {
+           await Hc((0, KF.O)(FF), {
+             oobCode: cF,
+             newPassword: IF
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L83-L84` → after: `L2415-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2415-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L2415-L2490) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L83-L84)

```diff
-             Bs = () => {
-               ds(is(ss.result)), fs()
+             operation: AF
+           }
+         }
+         async function TI(FF, cF) {
+           const {
+             data: IF
+           } = await PI((0, KF.O)(FF), cF);
+           return IF.email
+         }
+         async function dI(FF, cF, IF) {
+           var KF;
+           const sF = qc(FF),
+             AF = {
+               returnSecureToken: !0,
+               email: cF,
+               password: IF,
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L86-L87` → after: `L2492-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2492-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L2492-L2518) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L86-L87)

```diff
-             Gs = () => {
-               xs(ss.error), fs()
+             {
+               signinMethods: sF
+             } = await async function(FF, cF) {
+               return lF(FF, "POST", "/v1/accounts:createAuthUri", yF(FF, cF))
+             }((0, KF.O)(FF), IF);
+           return sF || []
+         }
+         async function UI(FF, cF) {
+           const IF = (0, KF.O)(FF),
+             sF = {
+               requestType: "VERIFY_EMAIL",
+               idToken: await FF.getIdToken()
+             };
+           cF && CI(IF.auth, sF, cF);
+           const {
+             email: AF
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L89-L207` → after: `L2520-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2520-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L2520-L2737) · [Before (L89-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L89-L207)

```diff
-           ss.addEventListener("success", Bs), ss.addEventListener("error", Gs)
-         }));
-         return ds.then((ds => {
-           ds instanceof IDBCursor && Es.set(ds, ss)
-         })).catch((() => {})), ws.set(ds, ss), ds
-       }(ss);
-       if (Ks.has(ss)) return Ks.get(ss);
-       const ds = Fs(ss);
-       return ds !== ss && (Ks.set(ss, ds), ws.set(ds, ss)), ds
-     }
-     const Os = ss => ws.get(ss);
-     const ps = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       us = ["put", "add", "delete", "clear"],
-       gs = new Map;
- 
-     function es(ss, ds) {
- ... (103 more removed lines; see GitHub link above)
+           IF && CI(sF.auth, AF, IF);
+           const {
+             email: uF
+           } = await async function(FF, cF) {
+             return hc(FF, cF)
+           }(sF.auth, AF);
+           uF !== FF.email && await FF.reload()
+         }
+         async function mI(FF, cF) {
+           let {
+             displayName: IF,
+             photoURL: sF
+           } = cF;
+           if (void 0 === IF && void 0 === sF) return;
+           const AF = (0, KF.O)(FF),
+             uF = {
+ ... (202 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L209-L229` → after: `L2739-L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2739-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L2739-L3074) · [Before (L209-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L209-L229)

```diff
-           return ds.substr(0, 22)
-         }(ss);
-         return os.test(ds) ? ds : ""
-       } catch (ss) {
-         return ""
-       }
-     }
- 
-     function Is(ss) {
-       return `${ss.appName}!${ss.appId}`
-     }
-     const Qs = new Map;
- 
-     function ks(ss, ds) {
-       const xs = Is(ss);
-       Ps(xs, ds),
- ... (5 more removed lines; see GitHub link above)
+           const sF = (0, KF.O)(FF),
+             AF = cF;
+           return eF(cF.customData.operationType, sF, "argument-error"), eF(null === (IF = AF.customData._serverResponse) || void 0 === IF ? void 0 : IF.mfaPendingCredential, sF, "argument-error"), GK._fromError(sF, AF)
+         }
+         class QK {
+           constructor(FF) {
+             this.user = FF, this.enrolledFactors = [], FF._onReload((cF => {
+               cF.mfaInfo && (this.enrolledFactors = cF.mfaInfo.map((cF => eI._fromServerResponse(FF.auth, cF))))
+             }))
+           }
+           static _fromUser(FF) {
+             return new QK(FF)
+           }
+           async getSession() {
+             return rK._fromIdtoken(await this.user.getIdToken(), this.user.auth)
+           }
+ ... (320 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L231-L310` → after: `L3076-L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3076-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3076-L3115) · [Before (L231-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L231-L310)

```diff
-           ts()
-         }(xs, ds)
-     }
- 
-     function Ps(ss, ds) {
-       const xs = Qs.get(ss);
-       if (xs)
-         for (const fs of xs) fs(ds)
-     }
-     let ns = null;
- 
-     function Ms() {
-       return !ns && "BroadcastChannel" in self && (ns = new BroadcastChannel("[Firebase] FID Change"), ns.onmessage = ss => {
-         Ps(ss.data.key, ss.data.fid)
-       }), ns
-     }
- ... (64 more removed lines; see GitHub link above)
+           return new aK(KF).toPromise()
+         }
+ 
+         function dK(FF, cF) {
+           const IF = qK(FF, !0).delete(cF);
+           return new aK(IF).toPromise()
+         }
+         class XK {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+           }
+           async _openDb() {
+             return this.db || (this.db = await PK()), this.db
+           }
+           async _withRetries(FF) {
+             let cF = 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L313-L369` → after: `L3175-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3175-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3175-L3363) · [Before (L313-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L313-L369)

```diff
-               const xs = {
-                   fid: ds.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 fs = async function(ss, ds) {
-                   try {
-                     const xs = await async function(ss, ds) {
-                       let {
-                         appConfig: xs,
-                         heartbeatServiceProvider: fs
-                       } = ss, {
-                         fid: Bs
-                       } = ds;
-                       const Gs = ys(xs),
-                         Ys = As(xs),
- ... (41 more removed lines; see GitHub link above)
+               of FF) IF.add(KF), JSON.stringify(this.localCache[KF]) !== JSON.stringify(sF) && (this.notifyListeners(KF, sF), cF.push(KF));
+             for (const KF of Object.keys(this.localCache)) this.localCache[KF] && !IF.has(KF) && (this.notifyListeners(KF, null), cF.push(KF));
+             return cF
+           }
+           notifyListeners(FF, cF) {
+             this.localCache[FF] = cF;
+             const IF = this.listeners[FF];
+             if (IF)
+               for (const KF of Array.from(IF)) KF(cF)
+           }
+           startPolling() {
+             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
+           }
+           stopPolling() {
+             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           }
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L372-L376` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3366-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3366-L3377) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L372-L376)

```diff
-             return 1 === ds.registrationStatus ? {
-               installationEntry: ds,
-               registrationPromise: Jj(ss)
-             } : {
-               installationEntry: ds
+           }
+           assertNotDestroyed() {
+             eF(!this.destroyed, this.auth, "internal-error")
+           }
+           async makeRenderPromise() {
+             if (await this.init(), !this.widgetId) {
+               let FF = this.container;
+               if (!this.isInvisible) {
+                 const cF = document.createElement("div");
+                 FF.appendChild(cF), FF = cF
+               }
+               this.widgetId = this.getAssertedRecaptcha().render(FF, this.parameters)
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L378-L422` → after: `L3379-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3379-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3379-L3549) · [Before (L378-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L378-L422)

```diff
-           }(ss, fs);
-         return ds = Bs.registrationPromise, Bs.installationEntry
-       }));
-       return "" === xs.fid ? {
-         installationEntry: await ds
-       } : {
-         installationEntry: xs,
-         registrationPromise: ds
-       }
-     }
-     async function Jj(ss) {
-       let ds = await Bj(ss.appConfig);
-       for (; 1 === ds.registrationStatus;) await ls(100), ds = await Bj(ss.appConfig);
-       if (0 === ds.registrationStatus) {
-         const {
-           installationEntry: ds,
- ... (29 more removed lines; see GitHub link above)
+             return this.widgetId
+           }
+           async init() {
+             eF(xF() && !DK(), this.auth, "internal-error"), await
+             function() {
+               let FF = null;
+               return new Promise((cF => {
+                 "complete" !== document.readyState ? (FF = () => cF(), window.addEventListener("load", FF)) : cF()
+               })).catch((cF => {
+                 throw FF && window.removeEventListener("load", FF), cF
+               }))
+             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
+             const FF = await async function(FF) {
+               return (await lF(FF, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
+             }(this.auth);
+             eF(FF, this.auth, "internal-error"), this.parameters.sitekey = FF
+ ... (155 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L424-L470` → after: `L3551-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3551-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3551-L3587) · [Before (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L424-L470)

```diff
-           return `${ys(ss)}/${xs}/authTokens:generate`
-         }(xs, ds),
-         Gs = zs(xs, ds),
-         Ys = fs.getImmediate({
-           optional: !0
-         });
-       if (Ys) {
-         const ss = await Ys.getHeartbeatsHeader();
-         ss && Gs.append("x-firebase-client", ss)
-       }
-       const Xs = {
-           installation: {
-             sdkVersion: Ws,
-             appId: xs.appId
-           }
-         },
- ... (31 more removed lines; see GitHub link above)
+           return eF(IF, cF, "internal-error"), VI(IF, new Ks(FF), FF.bypassAuthState)
+         }
+         async function us(FF) {
+           const {
+             auth: cF,
+             user: IF
+           } = FF;
+           return eF(IF, cF, "internal-error"), JI(IF, new Ks(FF), FF.bypassAuthState)
+         }
+         class is {
+           constructor(FF, cF, IF, KF) {
+             let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this.auth = FF, this.resolver = IF, this.user = KF, this.bypassAuthState = sF, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(cF) ? cF : [cF]
+           }
+           execute() {
+             return new Promise((async (FF, cF) => {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L472-L473` → after: `L3589-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3589-L3595) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L472-L473)

```diff
-               requestStatus: 1,
-               requestTime: Date.now()
+               auth: this.auth,
+               requestUri: cF,
+               sessionId: IF,
+               tenantId: sF || void 0,
+               postBody: KF || void 0,
+               user: this.user,
+               bypassAuthState: this.bypassAuthState
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L481-L485` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3598) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L481-L485)

```diff
-               const xs = await Yj(ss, ds),
-                 fs = Object.assign(Object.assign({}, ds), {
-                   authToken: xs
-                 });
-               return await jj(ss.appConfig, fs), xs
+               this.resolve(await this.getIdpTask(uF)(iF))
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L487-L495` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3600) · [Before (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L487-L495)

```diff
-               if (!Ts(xs) || 401 !== xs.customData.serverCode && 404 !== xs.customData.serverCode) {
-                 const xs = Object.assign(Object.assign({}, ds), {
-                   authToken: {
-                     requestStatus: 0
-                   }
-                 });
-                 await jj(ss.appConfig, xs)
-               } else await dj(ss.appConfig);
-               throw xs
+               this.reject(bF)
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L497-L549` → after: `L3602-L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3602-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3602-L3709) · [Before (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L497-L549)

```diff
-           }(ss, xs), xs
-         }
-       }));
-       return ds ? await ds : fs.authToken
-     }
- 
-     function rj(ss) {
-       return xj(ss, (ss => {
-         if (!Ej(ss)) throw Us.create("not-registered");
-         const ds = ss.authToken;
-         return 1 === (xs = ds).requestStatus && xs.requestTime + bs < Date.now() ? Object.assign(Object.assign({}, ss), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : ss;
-         var xs
- ... (37 more removed lines; see GitHub link above)
+           }
+           onError(FF) {
+             this.reject(FF)
+           }
+           getIdpTask(FF) {
+             switch (FF) {
+               case "signInViaPopup":
+               case "signInViaRedirect":
+                 return ss;
+               case "linkViaPopup":
+               case "linkViaRedirect":
+                 return us;
+               case "reauthViaPopup":
+               case "reauthViaRedirect":
+                 return As;
+               default:
+ ... (92 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L552-L602` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3854-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3854-L3858) · [Before (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L552-L602)

```diff
-         return {
-           app: ds,
-           appConfig: xs,
-           heartbeatServiceProvider: (0, fs.y)(ds, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       Lj = ss => {
-         const ds = ss.getProvider("app").getImmediate(),
-           xs = (0, fs.y)(ds, Kj).getImmediate();
-         return {
-           getId: () => async function(ss) {
-             const ds = ss,
-               {
-                 installationEntry: xs,
-                 registrationPromise: fs
- ... (35 more removed lines; see GitHub link above)
+           for (const KF of cF) try {
+             if (Ts(KF)) return
+           } catch (IF) {}
+           tF(FF, "unauthorized-domain")
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L604-L606` → after: `L3860-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3860-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3860-L3875) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L604-L606)

```diff
-     function gj(ss) {
-       return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
-     }
+         function Ts(FF) {
+           const cF = CF(),
+             {
+               protocol: IF,
+               hostname: KF
+             } = new URL(cF);
+           if (FF.startsWith("chrome-extension://")) {
+             const sF = new URL(FF);
+             return "" === sF.hostname && "" === KF ? "chrome-extension:" === IF && FF.replace("chrome-extension://", "") === cF.replace("chrome-extension://", "") : "chrome-extension:" === IF && sF.hostname === KF
+           }
+           if (!qs.test(IF)) return !1;
+           if (as.test(FF)) return KF === FF;
+           const sF = FF.replace(/\./g, "\\.");
+           return new RegExp("^(.+\\." + sF + "|" + sF + ")$", "i").test(KF)
+         }
+         const ds = new qF(3e4, 6e4);
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L608-L645` → after: `L3877-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3877-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3877-L3900) · [Before (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L608-L645)

```diff
-     function ej(ss, ds) {
-       const xs = function(ss, ds) {
-           let xs;
-           return window.trustedTypes && (xs = window.trustedTypes.createPolicy(ss, ds)), xs
-         }("firebase-js-sdk-policy", {
-           createScriptURL: uj
-         }),
-         fs = document.createElement("script"),
-         Bs = `${Fj}?l=${ss}&id=${ds}`;
-       fs.src = xs ? null === xs || void 0 === xs ? void 0 : xs.createScriptURL(Bs) : Bs, fs.async = !0, document.head.appendChild(fs)
-     }
- 
-     function Rj(ss, ds, xs, fs) {
-       return async function(Bs) {
-         try {
-           for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
- ... (22 more removed lines; see GitHub link above)
+         function Xs() {
+           const FF = eK().___jsl;
+           if (null === FF || void 0 === FF ? void 0 : FF.H)
+             for (const cF of Object.keys(FF.H))
+               if (FF.H[cF].r = FF.H[cF].r || [], FF.H[cF].L = FF.H[cF].L || [], FF.H[cF].r = [...FF.H[cF].L], FF.CP)
+                 for (let IF = 0; IF < FF.CP.length; IF++) FF.CP[IF] = null
+         }
+         let ys = null;
+ 
+         function ls(FF) {
+           return ys = ys || function(FF) {
+             return new Promise(((cF, IF) => {
+               var KF, sF, AF;
+ 
+               function uF() {
+                 Xs(), gapi.load("gapi.iframes", {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L647-L656` → after: `L3902-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3902-L3908) · [Before (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L647-L656)

```diff
-             }(ss, ds, xs, fs, Bs)
-           } else if ("config" === Bs) {
-             const [Bs, Gs] = Ys;
-             await async function(ss, ds, xs, fs, Bs, Gs) {
-               const Ys = fs[Bs];
-               try {
-                 if (Ys) await ds[Ys];
-                 else {
-                   const ss = (await gj(xs)).find((ss => ss.measurementId === Bs));
-                   ss && await ds[ss.appId]
+               if (null === (sF = null === (KF = eK().gapi) || void 0 === KF ? void 0 : KF.iframes) || void 0 === sF ? void 0 : sF.Iframe) cF(gapi.iframes.getContext());
+               else {
+                 if (!(null === (AF = eK().gapi) || void 0 === AF ? void 0 : AF.load)) {
+                   const cF = Dc("iframefcb");
+                   return eK()[cF] = () => {
+                     gapi.load ? uF() : IF(RF(FF, "network-request-failed"))
+                   }, ec(`https://apis.google.com/js/api.js?onload=${cF}`).catch((FF => IF(FF)))
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L658-L659` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3910) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L658-L659)

```diff
-               } catch (Xs) {
-                 ij.error(Xs)
+                 uF()
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L661-L749` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3912-L3913) · [Before (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L661-L749)

```diff
-               ss("config", Bs, Gs)
-             }(ss, ds, xs, fs, Bs, Gs)
-           } else if ("consent" === Bs) {
-             const [ds] = Ys;
-             ss("consent", "update", ds)
-           } else if ("get" === Bs) {
-             const [ds, xs, fs] = Ys;
-             ss("get", ds, xs, fs)
-           } else if ("set" === Bs) {
-             const [ds] = Ys;
-             ss("set", ds)
-           } else ss(Bs, ...Ys)
-         } catch (rs) {
-           ij.error(rs)
-         }
-       }
- ... (73 more removed lines; see GitHub link above)
+             })).catch((FF => {
+               throw ys = null, FF
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L751-L756` → after: `L3915-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3915-L3952) · [Before (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L751-L756)

```diff
-           }))
-         }(xs, fs)
-       } catch (qs) {
-         if (Es) return ij.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Es} provided in the "measurementId" field in the local Firebase config. [${null===qs||void 0===qs?void 0:qs.message}]`), {
-           appId: rs,
-           measurementId: Es
+           }(FF), ys
+         }
+         const Hs = new qF(5e3, 15e3),
+           Os = {
+             style: {
+               position: "absolute",
+               top: "-100px",
+               width: "1px",
+               height: "1px"
+             },
+             "aria-hidden": "true",
+             tabindex: "-1"
+           },
+           Us = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L758-L774` → after: `L3954-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3954-L3960) · [Before (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L758-L774)

```diff
-         throw qs
-       }
-       try {
-         const ds = await async function(ss) {
-           var ds;
-           const {
-             appId: xs,
-             apiKey: fs
-           } = ss, Bs = {
-             method: "GET",
-             headers: bj(fs)
-           }, Gs = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", xs), Ys = await fetch(Gs, Bs);
-           if (200 !== Ys.status && 304 !== Ys.status) {
-             let ss = "";
-             try {
-               const xs = await Ys.json();
- ... (1 more removed lines; see GitHub link above)
+         class ns {
+           constructor(FF) {
+             this.window = FF, this.associatedEvent = null
+           }
+           close() {
+             if (this.window) try {
+               this.window.close()
```

#### 25. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L797-L1013` → after: `L3964-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3964-L3997) · [Before (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L797-L1013)

```diff
-         const fs = 503 === Number(null === (Xs = null === ds || void 0 === ds ? void 0 : ds.customData) || void 0 === Xs ? void 0 : Xs.httpStatus) ? (0, Gs.t)(Bs, Ys.intervalMillis, 30) : (0, Gs.t)(Bs, Ys.intervalMillis),
-           Ns = {
-             throttleEndTimeMillis: Date.now() + fs,
-             backoffCount: Bs + 1
-           };
-         return Ys.setThrottleMetadata(rs, Ns), ij.debug(`Calling attemptFetch again in ${fs} millis`), cj(ss, Ns, xs, Ys)
-       }
-     }
-     class Hj {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(ss) {
-         this.listeners.push(ss)
-       }
-       abort() {
- ... (201 more removed lines; see GitHub link above)
+ 
+         function Zs(FF, cF, IF) {
+           let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
+             AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
+           const uF = Math.max((window.screen.availHeight - AF) / 2, 0).toString(),
+             iF = Math.max((window.screen.availWidth - sF) / 2, 0).toString();
+           let bF = "";
+           const oF = Object.assign(Object.assign({}, ms), {
+               width: sF.toString(),
+               height: AF.toString(),
+               top: uF,
+               left: iF
+             }),
+             rF = (0, KF.R)().toLowerCase();
+           IF && (bF = Qc(rF) ? "_blank" : IF), Gc(rF) && (cF = cF || "http://localhost", oF.scrollbars = "yes");
+           const GF = Object.entries(oF).reduce(((FF, cF) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1015-L1043` → after: `L3999-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/332.js#L3999-L4026) · [Before (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/332.js#L1015-L1043)

```diff
-       }(oj, Aj[ss.app.options.appId], ds, xs, fs).catch((ss => ij.error(ss)))
-     }
- 
-     function Jd(ss) {
-       oj ? oj("consent", "update", ss) : Tj(ss)
-     }
-     const Bd = "@firebase/analytics",
-       Gd = "0.10.0";
-     (0, fs.z)(new Ys.f(Vj, ((ss, ds) => {
-       let {
-         options: xs
-       } = ds;
-       return Pj(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), xs)
-     }), "PUBLIC")), (0, fs.z)(new Ys.f("analytics-internal", (function(ss) {
-       try {
-         const ds = ss.getProvider(Vj).getImmediate();
- ... (13 more removed lines; see GitHub link above)
+         const Ns = "__/auth/handler",
+           ws = "emulator/auth/handler",
+           Es = encodeURIComponent("fac");
+         async function gs(FF, cF, IF, AF, uF, iF) {
+             eF(FF.config.authDomain, FF, "auth-domain-config-required"), eF(FF.config.apiKey, FF, "invalid-api-key");
+             const bF = {
+               apiKey: FF.config.apiKey,
+               appName: FF.name,
+               authType: IF,
+               redirectUrl: AF,
+               v: sF.f,
+               eventId: uF
+             };
+             if (cF instanceof FI) {
+               cF.setDefaultLanguage(FF.languageCode), bF.providerId = cF.providerId || "", (0, KF.X)(cF.getCustomParameters()) || (bF.customParameters = JSON.stringify(cF.getCustomParameters()));
+               for (const [FF, cF] of Object.entries(iF || {})) bF[FF] = cF
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5-L4026` → after: `L4-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/333.js#L4-L1413) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/333.js#L5-L4026)

```diff
-     44294: (ss, ds, xs) => {
-         xs.r(ds), xs.d(ds, {
-           ActionCodeOperation: () => Ks,
-           ActionCodeURL: () => Dj,
-           AuthCredential: () => aj,
-           AuthErrorCodes: () => is,
-           EmailAuthCredential: () => Pj,
-           EmailAuthProvider: () => jd,
-           FacebookAuthProvider: () => Jd,
-           FactorId: () => rs,
-           GithubAuthProvider: () => Gd,
-           GoogleAuthProvider: () => Bd,
-           OAuthCredential: () => Mj,
-           OAuthProvider: () => fd,
-           OperationType: () => Ns,
-           PhoneAuthCredential: () => hj,
- ... (4006 more removed lines; see GitHub link above)
+   44027: (FF, cF, IF) => {
+     IF.d(cF, {
+       $: () => QF,
+       $b: () => FI,
+       $c: () => eF,
+       $e: () => HI,
+       Ad: () => PF,
+       Ae: () => JI,
+       Af: () => AK,
+       Bc: () => oF,
+       Bd: () => XF,
+       Bf: () => FK,
+       C: () => Uc,
+       Cb: () => HF,
+       Cd: () => dF,
+       Ce: () => RI,
+ ... (1394 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L4-L457) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   44340: (ss, ds, xs) => {
+   44058: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => bF,
+       f: () => iF,
+       i: () => uF
+     });
+     var KF = IF(44060),
+       sF = IF(6506),
+       AF = IF(44067);
+ 
+     function uF(FF) {
+       return FF.payloadKind === sF.bc.Msgpack ? (0, KF.e)(FF.payload) : void 0
+     }
+ 
+     function iF(FF, cF) {
+       if (cF.payloadKind === sF.bc.Bytes || cF.payloadKind === sF.bc.MsgpackBin) return (0, AF.c)(FF, cF.payload)
+ ... (438 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L26-L42` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L463-L464) · [Before (L26-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L26-L42)

```diff
-       If: () => Rd,
-       Jb: () => is,
-       Je: () => yd,
-       K: () => cs,
-       Kb: () => Oj,
-       Kc: () => Ej,
-       Kd: () => Pj,
-       Ke: () => md,
-       L: () => vs,
-       Lb: () => hs,
-       Lf: () => Fd,
-       Mc: () => rj,
-       Md: () => os,
-       Oc: () => fj,
-       Od: () => Kj,
-       Oe: () => Td,
- ... (1 more removed lines; see GitHub link above)
+       M: () => QF,
+       O: () => eF,
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L44-L50` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L466-L467) · [Before (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L44-L50)

```diff
-       Pb: () => dd,
-       Pd: () => tj,
-       Pe: () => kd,
-       Pf: () => ld,
-       Qb: () => Us,
-       Qf: () => od,
-       Rb: () => sj,
+       Q: () => pF,
+       R: () => rF,
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L52-L65` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L469) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L52-L65)

```diff
-       Sc: () => bs,
-       Sd: () => oj,
-       Se: () => Qd,
-       Sf: () => ud,
-       T: () => ws,
-       Tf: () => Vd,
-       V: () => Qs,
-       Vb: () => Ds,
-       Vc: () => us,
-       Vd: () => dj,
-       Ve: () => Id,
-       Wc: () => fs,
-       Wd: () => jj,
-       Wf: () => zd,
+       U: () => DF,
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L67-L85` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L471) · [Before (L67-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L67-L85)

```diff
-       Yb: () => xj,
-       Yd: () => Is,
-       Ye: () => rx,
-       Zb: () => Vj,
-       Zf: () => Sd,
-       _c: () => Ss,
-       ab: () => ts,
-       ac: () => ns,
-       ae: () => gs,
-       af: () => bd,
-       ag: () => gd,
-       be: () => Ns,
-       bg: () => td,
-       c: () => Gs,
-       cc: () => Ts,
-       cd: () => Fs,
- ... (3 more removed lines; see GitHub link above)
+       _: () => VF,
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L87-L101` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L473-L476) · [Before (L87-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L87-L101)

```diff
-       dd: () => Vs,
-       ec: () => Gj,
-       ee: () => rd,
-       eg: () => nd,
-       f: () => Rs,
-       fc: () => Os,
-       fg: () => Kd,
-       gc: () => ps,
-       gd: () => Ls,
-       gf: () => Wd,
-       hb: () => sd,
-       hd: () => Gd,
-       hg: () => Ld,
-       ie: () => Yx,
-       if: () => Ud,
+       e: () => RF,
+       g: () => BF,
+       gb: () => CF,
+       i: () => JF,
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L118-L127` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L480-L481) · [Before (L118-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L118-L127)

```diff
-       ob: () => as,
-       od: () => es,
-       pd: () => Zs,
-       qb: () => Jd,
-       qf: () => Xx,
-       rc: () => ms,
-       re: () => wd,
-       s: () => mj,
-       tb: () => Bd,
-       td: () => ys,
+       p: () => AF,
+       q: () => tF,
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L129-L143` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L483-L484) · [Before (L129-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L129-L143)

```diff
-       ub: () => ls,
-       ud: () => As,
-       ue: () => hd,
-       uf: () => fx,
-       vc: () => Ps,
-       vd: () => Cs,
-       wb: () => fd,
-       xb: () => xd,
-       xe: () => Md,
-       y: () => ks,
-       yd: () => Lj,
-       yf: () => Bx,
-       zc: () => Mj,
-       ze: () => Zd,
-       zf: () => xx
+       w: () => oF,
+       z: () => uF
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L145` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L486) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L145)

```diff
-     const fs = -2147483648,
+     const KF = 2,
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L147-L772` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L488-L491) · [Before (L147-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L147-L772)

```diff
-       Gs = 12,
-       Ys = 4095,
-       Xs = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       rs = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
-         Spectating: 16,
-         AttemptingBreak: 32,
- ... (610 more removed lines; see GitHub link above)
+       AF = 27,
+       uF = 40,
+       iF = 52,
+       bF = 59,
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L774-L803` → after: `L493-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L493-L512) · [Before (L774-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L774-L803)

```diff
-       Xd = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
-         SoundPos: 41,
-         SoundSet: 42,
- ... (14 more removed lines; see GitHub link above)
+       rF = 83,
+       GF = 84,
+       kF = 89,
+       QF = 91,
+       YF = 93,
+       zF = 94,
+       BF = 95,
+       JF = 97,
+       SF = 101,
+       VF = 102,
+       tF = 73,
+       RF = 16,
+       pF = 86,
+       fF = 60,
+       MF = 17,
+       eF = 56,
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L805-L854` → after: `L514-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L514-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L514-L678) · [Before (L805-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L805-L854)

```diff
-         case 32:
-           return 4 === fs && (null === (Gs = Bs.tickEnd) || void 0 === Gs || Gs.call(Bs, ij.zE(ds, xs)), !0);
-         case 33:
-           return 12 === fs && (null === (Ys = Bs.entitySpawned) || void 0 === Ys || Ys.call(Bs, Oj.serverId(ds, xs), Oj.index(ds, xs), Oj.kind(ds, xs)), !0);
-         case 34:
-           return 12 === fs && (null === (Xs = Bs.entityDespawned) || void 0 === Xs || Xs.call(Bs, Oj.serverId(ds, xs), Oj.index(ds, xs), Oj.kind(ds, xs)), !0);
-         case 39:
-           return !(fs < 20) && (null === (rs = Bs.changeBlockFail) || void 0 === rs || rs.call(Bs, pj.pos(ds, xs, 0), pj.pos(ds, xs, 1), pj.pos(ds, xs, 2), pj.actual(ds, xs), pj.dataLen(ds, xs), xs + 20, fs - 20), !0);
-         case 46:
-           return 0 === fs && (null === (Es = Bs.changeBlockFailEnd) || void 0 === Es || Es.call(Bs), !0);
-         case 48:
-           return 20 === fs && (null === (qs = Bs.inventoryEvent) || void 0 === qs || qs.call(Bs, uj.what(ds, xs), uj.value(ds, xs), uj.pos(ds, xs, 0), uj.pos(ds, xs, 1), uj.pos(ds, xs, 2), uj.block(ds, xs)), !0);
-         case 49:
-           return 4 === fs && (null === (Ns = Bs.heldItemChanged) || void 0 === Ns || Ns.call(Bs, gj.item(ds, xs), gj.slot(ds, xs)), !0);
-         case 50:
-           return 16 === fs && (null === (Ks = Bs.shotDamage) || void 0 === Ks || Ks.call(Bs, ej.target(ds, xs), ej.damage(ds, xs), ej.distance(ds, xs), ej.crit(ds, xs)), !0);
- ... (34 more removed lines; see GitHub link above)
+         case KF:
+           return function(FF) {
+             return {
+               pF: wF(FF),
+               eF: FF.float(),
+               DF: FF.long()
+             }
+           }(cF);
+         case sF:
+           return function(FF) {
+             return {
+               SF: TF(FF),
+               VF: TF(FF)
+             }
+           }(cF);
+         case AF:
+ ... (149 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L856` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L680) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L856)

```diff
-           return !1
+           throw new Error(`no reader for to-client message ${FF}`)
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L859-L986` → after: `L683-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L683-L687) · [Before (L859-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L859-L986)

```diff
-     const Ed = {
-       SetChunkAddDistance: 2,
-       WatchEntityInfo: 66,
-       EventResync: 67,
-       WatchPromptPick: 68,
-       SetLocalDbId: 69,
-       SetAltVeto: 128,
-       EnchantOfferRequest: 130,
-       ClearPickupDelay: 131,
-       SyncOpMarker: 132,
-       SetHooks: 133,
-       SetPublicLobby: 144,
-       ClickCodeBlock: 145,
-       Send: 256,
-       Leave: 257,
-       SetPaused: 258,
- ... (112 more removed lines; see GitHub link above)
+ 
+     function xF(FF) {
+       return {
+         entityName: FF.str()
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L989-L992` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L690-L692) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L989-L992)

```diff
-     function Sd(ss, ds, xs) {
-       const fs = ss.WE(258, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setUint8(fs + 0, xs), !0
+     function aF(FF) {
+       const cF = FF.index(4);
+       return 0 === cF ? FF.str() : 1 === cF ? FF.long() : 2 === cF ? FF.bool() : xF(FF)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L995-L1002` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L695-L698) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L995-L1002)

```diff
-     function bd(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-       const Es = ss.WE(320, ds, 48 + rs.length);
-       if (Es < 0) return !1;
-       const qs = ss.view;
-       qs.setUint32(Es + 0, xs, !0), qs.setUint16(Es + 4, fs, !0), qs.setUint16(Es + 6, Bs, !0), qs.setUint32(Es + 8, Gs, !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat64(Es + 12 + 8 * Ns, Ys[Ns], !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat32(Es + 36 + 4 * Ns, Xs[Ns], !0);
-       return Nd(qs).set(rs, qs.byteOffset + Es + 48), !0
+     function qF(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return FF.map(aF)
+       }(FF)
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1005-L1012` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L701-L705) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1005-L1012)

```diff
-     function Wd(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-       const Es = ss.WE(321, ds, 48 + rs.length);
-       if (Es < 0) return !1;
-       const qs = ss.view;
-       qs.setUint32(Es + 0, xs, !0), qs.setInt32(Es + 4, fs, !0), qs.setUint16(Es + 8, Bs, !0), qs.setUint16(Es + 10, Gs, !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat64(Es + 12 + 8 * Ns, Ys[Ns], !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat32(Es + 36 + 4 * Ns, Xs[Ns], !0);
-       return Nd(qs).set(rs, qs.byteOffset + Es + 48), !0
+     function PF(FF) {
+       return {
+         translationKey: FF.str(),
+         params: qF(FF)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1015-L1022` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L708-L709) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1015-L1022)

```diff
-     function cd(ss, ds, xs, fs, Bs, Gs, Ys) {
-       const Xs = ss.WE(322, ds, 44 + Ys.length);
-       if (Xs < 0) return !1;
-       const rs = ss.view;
-       rs.setUint32(Xs + 0, xs, !0), rs.setUint32(Xs + 4, fs, !0);
-       for (let Es = 0; Es < 3; Es++) rs.setFloat64(Xs + 8 + 8 * Es, Bs[Es], !0);
-       for (let Es = 0; Es < 3; Es++) rs.setFloat32(Xs + 32 + 4 * Es, Gs[Es], !0);
-       return Nd(rs).set(Ys, rs.byteOffset + Xs + 44), !0
+     function TF(FF) {
+       return 0 === FF.index(2) ? null : FF.str()
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1025-L1028` → after: `L712-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L712-L719) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1025-L1028)

```diff
-     function Hd(ss, ds, xs) {
-       const fs = ss.WE(323, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setUint32(fs + 0, xs, !0), !0
+     function dF(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           color: TF(FF),
+           colour: TF(FF),
+           fontSize: TF(FF)
+         }
+       }(FF)
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1031-L1037` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L722-L726) · [Before (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1031-L1037)

```diff
-     function vd(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(324, ds, 32 + Gs.length);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       Xs.setUint32(Ys + 0, xs, !0), Xs.setUint32(Ys + 4, fs, !0);
-       for (let rs = 0; rs < 3; rs++) Xs.setFloat64(Ys + 8 + 8 * rs, Bs[rs], !0);
-       return Nd(Xs).set(Gs, Xs.byteOffset + Ys + 32), !0
+     function XF(FF) {
+       return {
+         icon: FF.str(),
+         style: dF(FF)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1040-L1041` → after: `L729-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L729-L737) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1040-L1041)

```diff
-     function Ud(ss, ds) {
-       return !(ss.WE(325, ds, 0) < 0)
+     function yF(FF) {
+       const cF = FF.index(3);
+       return 0 === cF ? {
+         string: FF.str()
+       } : 1 === cF ? {
+         styledEntityName: xF(FF)
+       } : {
+         styledTranslatedText: PF(FF)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1044-L1048` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L740-L742) · [Before (L1044-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1044-L1048)

```diff
-     function Td(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(384, ds, 16);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       return Xs.setUint32(Ys + 0, xs, !0), Xs.setUint32(Ys + 4, fs, !0), Xs.setFloat32(Ys + 8, Bs, !0), Xs.setFloat32(Ys + 12, Gs, !0), !0
+     function lF(FF) {
+       const cF = FF.index(3);
+       return 0 === cF ? null : 1 === cF ? FF.str() : FF.long()
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1051-L1057` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L745-L746) · [Before (L1051-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1051-L1057)

```diff
-     function yd(ss, ds, xs, fs, Bs, Gs, Ys) {
-       const Xs = ss.WE(385, ds, 36 + Ys.length);
-       if (Xs < 0) return !1;
-       const rs = ss.view;
-       rs.setUint32(Xs + 0, xs, !0), rs.setUint32(Xs + 4, fs, !0);
-       for (let Es = 0; Es < 3; Es++) rs.setFloat64(Xs + 8 + 8 * Es, Bs[Es], !0);
-       return rs.setUint32(Xs + 32, Gs, !0), Nd(rs).set(Ys, rs.byteOffset + Xs + 36), !0
+     function HF(FF) {
+       return 0 === FF.index(2) ? null : FF.float()
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1060-L1067` → after: `L749-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L749-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L749-L759) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1060-L1067)

```diff
-     function Zd(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-       const Es = ss.WE(386, ds, 56 + rs.length);
-       if (Es < 0) return !1;
-       const qs = ss.view;
-       qs.setUint32(Es + 0, xs, !0), qs.setUint8(Es + 4, fs);
-       for (let Ns = 0; Ns < 4; Ns++) qs.setFloat32(Es + 8 + 4 * Ns, Bs[Ns], !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat64(Es + 24 + 8 * Ns, Gs[Ns], !0);
-       return qs.setUint32(Es + 48, Ys, !0), qs.setUint32(Es + 52, Xs, !0), Nd(qs).set(rs, qs.byteOffset + Es + 56), !0
+     function OF(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           color: TF(FF),
+           colour: TF(FF),
+           fontWeight: lF(FF),
+           fontStyle: TF(FF),
+           fontSize: TF(FF),
+           opacity: HF(FF)
+         }
+       }(FF)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1070-L1079` → after: `L762-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L762-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L762-L767) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1070-L1079)

```diff
-     function Cd(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-       const Es = ss.WE(387, ds, 56);
-       if (Es < 0) return !1;
-       const qs = ss.view;
-       qs.setUint32(Es + 0, xs, !0), qs.setUint16(Es + 4, fs, !0), qs.setUint8(Es + 6, Bs);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat64(Es + 8 + 8 * Ns, Gs[Ns], !0);
-       for (let Ns = 0; Ns < 2; Ns++) qs.setFloat32(Es + 32 + 4 * Ns, Ys[Ns], !0);
-       qs.setFloat32(Es + 40, Xs, !0);
-       for (let Ns = 0; Ns < 3; Ns++) qs.setFloat32(Es + 44 + 4 * Ns, rs[Ns], !0);
-       return !0
+     function UF(FF) {
+       return {
+         str: yF(FF),
+         style: OF(FF),
+         clickableUrl: TF(FF)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1082-L1085` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L770-L771) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1082-L1085)

```diff
-     function Ad(ss, ds, xs) {
-       const fs = ss.WE(388, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setUint32(fs + 0, xs, !0), !0
+     function hF(FF) {
+       return FF.str()
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1088-L1092` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L774-L775) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1088-L1092)

```diff
-     function zd(ss, ds, xs, fs) {
-       const Bs = ss.WE(389, ds, 8);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setInt32(Bs + 0, xs, !0), Gs.setFloat32(Bs + 4, fs, !0), !0
+     function mF(FF) {
+       return FF.pG(hF)
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1095-L1099` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L778-L779) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1095-L1099)

```diff
-     function ld(ss, ds, xs, fs) {
-       const Bs = ss.WE(390, ds, 8);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setInt32(Bs + 0, xs, !0), Gs.setFloat32(Bs + 4, fs, !0), !0
+     function nF(FF) {
+       return 0 === FF.index(2) ? null : mF(FF)
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1102-L1106` → after: `L782-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L782-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L782-L790) · [Before (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1102-L1106)

```diff
-     function od(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(391, ds, 12);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       return Xs.setFloat32(Ys + 0, xs, !0), Xs.setFloat32(Ys + 4, fs, !0), Xs.setUint8(Ys + 8, Bs), Xs.setUint8(Ys + 9, Gs), !0
+     function ZF(FF) {
+       return {
+         type: FF.str(),
+         progress: FF.float(),
+         width: TF(FF),
+         height: TF(FF),
+         colours: nF(FF),
+         backgroundColour: TF(FF)
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1109-L1112` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L793-L798) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1109-L1112)

```diff
-     function md(ss, ds, xs) {
-       const fs = ss.WE(392, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setUint32(fs + 0, xs, !0), !0
+     function jF(FF) {
+       return {
+         type: FF.str(),
+         action: FF.str(),
+         style: OF(FF)
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1115-L1119` → after: `L801-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L801-L817) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1115-L1119)

```diff
-     function Id(ss, ds, xs, fs, Bs) {
-       const Gs = ss.WE(393, ds, 12);
-       if (Gs < 0) return !1;
-       const Ys = ss.view;
-       return Ys.setUint32(Gs + 0, xs, !0), Ys.setUint16(Gs + 4, fs, !0), Ys.setFloat32(Gs + 8, Bs, !0), !0
+     function NF(FF) {
+       const cF = FF.index(7);
+       return 0 === cF ? {
+         string: FF.str()
+       } : 1 === cF ? {
+         entityName: xF(FF)
+       } : 2 === cF ? {
+         translatedText: PF(FF)
+       } : 3 === cF ? {
+         styledIcon: XF(FF)
+       } : 4 === cF ? {
+         fF: UF(FF)
+       } : 5 === cF ? {
+         styledProgressBar: ZF(FF)
+       } : {
+         styledKeyBinding: jF(FF)
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1122-L1130` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L820-L821) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1122-L1130)

```diff
-     function Qd(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
-       const Ks = ss.WE(394, ds, 56 + Ns.length);
-       if (Ks < 0) return !1;
-       const ws = ss.view;
-       ws.setUint32(Ks + 0, xs, !0), ws.setUint16(Ks + 4, fs, !0), ws.setUint8(Ks + 6, Bs), ws.setUint8(Ks + 7, Gs);
-       for (let Ls = 0; Ls < 3; Ls++) ws.setFloat64(Ks + 8 + 8 * Ls, Ys[Ls], !0);
-       ws.setFloat32(Ks + 32, Xs, !0), ws.setInt32(Ks + 36, rs, !0);
-       for (let Ls = 0; Ls < 3; Ls++) ws.setFloat32(Ks + 40 + 4 * Ls, Es[Ls], !0);
-       return ws.setFloat32(Ks + 52, qs, !0), Nd(ws).set(Ns, ws.byteOffset + Ks + 56), !0
+     function wF(FF) {
+       return FF.pG(NF)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1133-L1136` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L825-L826) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1133-L1136)

```diff
-     function kd(ss, ds, xs) {
-       const fs = ss.WE(398, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setUint32(fs + 0, xs, !0), !0
+     function gF(FF) {
+       return EF[FF.index(5)]
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1139-L1143` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L829-L830) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1139-L1143)

```diff
-     function Pd(ss, ds, xs, fs, Bs) {
-       const Gs = ss.WE(399, ds, 12);
-       if (Gs < 0) return !1;
-       const Ys = ss.view;
-       return Ys.setUint32(Gs + 0, xs, !0), Ys.setUint32(Gs + 4, fs, !0), Ys.setFloat32(Gs + 8, Bs, !0), !0
+     function WF(FF) {
+       return 0 === FF.index(2) ? null : FF.double()
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1146-L1149` → after: `L833-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L833-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L833-L845) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1146-L1149)

```diff
-     function nd(ss, ds, xs) {
-       const fs = ss.WE(448, ds, 4);
-       if (fs < 0) return !1;
-       return ss.view.setFloat32(fs + 0, xs, !0), !0
+     function vF(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           QI: WF(FF),
+           YI: FF.double(),
+           zI: FF.double(),
+           BI: FF.bool(),
+           description: wF(FF),
+           JI: FF.str(),
+           scale: WF(FF),
+           rotation: WF(FF)
+         }
+       }(FF)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1152-L1157` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L848-L849) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1152-L1157)

```diff
-     function Md(ss, ds, xs, fs) {
-       const Bs = ss.WE(450, ds, 12);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       for (let Ys = 0; Ys < 2; Ys++) Gs.setFloat32(Bs + 0 + 4 * Ys, xs[Ys], !0);
-       return Gs.setUint8(Bs + 8, fs), !0
+     function Fc(FF) {
+       return 0 === FF.index(2) ? null : FF.bool()
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1160-L1164` → after: `L852-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L852-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L852-L863) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1160-L1164)

```diff
-     function td(ss, ds, xs, fs) {
-       const Bs = ss.WE(452, ds, 8);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setFloat32(Bs + 0, xs, !0), Gs.setUint8(Bs + 4, fs), !0
+     function cc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           VI: FF.double(),
+           icon: FF.str(),
+           label: wF(FF),
+           tI: FF.bool(),
+           scale: WF(FF),
+           rotation: WF(FF),
+           RI: Fc(FF)
+         }
+       }(FF)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1167-L1171` → after: `L866-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L866-L881) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1167-L1171)

```diff
-     function hd(ss, ds, xs, fs, Bs) {
-       const Gs = ss.WE(454, ds, 4);
-       if (Gs < 0) return !1;
-       const Ys = ss.view;
-       return Ys.setUint8(Gs + 0, xs), Ys.setUint8(Gs + 1, fs), Ys.setUint8(Gs + 2, Bs), !0
+     function Ic(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           QI: WF(FF),
+           fI: FF.double(),
+           MI: FF.double(),
+           eI: FF.double(),
+           gravity: FF.double(),
+           DI: FF.double(),
+           LI: FF.double(),
+           CI: FF.double(),
+           BI: FF.bool(),
+           description: wF(FF),
+           icon: TF(FF)
+         }
+       }(FF)
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1174-L1179` → after: `L884-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L884-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L884-L894) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1174-L1179)

```diff
-     function Dd(ss, ds, xs, fs) {
-       const Bs = ss.WE(455, ds, 40);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       for (let Ys = 0; Ys < 9; Ys++) Gs.setInt32(Bs + 0 + 4 * Ys, xs[Ys], !0);
-       return Gs.setUint32(Bs + 36, fs, !0), !0
+     function Kc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           speed: FF.double(),
+           aI: FF.double(),
+           label: wF(FF),
+           icon: TF(FF),
+           scale: WF(FF),
+           rotation: WF(FF)
+         }
+       }(FF)
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1182-L1186` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L897-L898) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1182-L1186)

```diff
-     function sx(ss, ds, xs, fs) {
-       const Bs = ss.WE(456, ds, 8);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setFloat32(Bs + 0, xs, !0), Gs.setUint8(Bs + 4, fs), !0
+     function sc(FF) {
+       return 0 === FF.index(2) ? null : FF.long()
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1189-L1195` → after: `L901-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L901-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L901-L911) · [Before (L1189-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1189-L1195)

```diff
-     function jx(ss, ds, xs, fs, Bs) {
-       const Gs = ss.WE(457, ds, 16);
-       if (Gs < 0) return !1;
-       const Ys = ss.view;
-       for (let Xs = 0; Xs < 3; Xs++) Ys.setInt32(Gs + 0 + 4 * Xs, xs[Xs], !0);
-       for (let Xs = 0; Xs < 3; Xs++) Ys.setInt8(Gs + 12 + 1 * Xs, fs[Xs]);
-       return Ys.setUint8(Gs + 15, Bs), !0
+     function Ac(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           TI: FF.long(),
+           dI: FF.double(),
+           XI: FF.double(),
+           yI: sc(FF),
+           label: wF(FF),
+           icon: TF(FF)
+         }
+       }(FF)
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1198-L1203` → after: `L914-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L914-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L914-L922) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1198-L1203)

```diff
-     function dx(ss, ds, xs, fs) {
-       const Bs = ss.WE(458, ds, 16);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       for (let Ys = 0; Ys < 3; Ys++) Gs.setFloat32(Bs + 0 + 4 * Ys, xs[Ys], !0);
-       return Gs.setFloat32(Bs + 12, fs, !0), !0
+     function uc(FF) {
+       return {
+         type: gF(FF),
+         progressBar: vF(FF),
+         timedClick: cc(FF),
+         gravityBar: Ic(FF),
+         precisionBar: Kc(FF),
+         rhythmClick: Ac(FF)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1206-L1210` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L926-L929) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1206-L1210)

```diff
-     function xx(ss, ds, xs, fs) {
-       const Bs = ss.WE(530, ds, 4 + fs.length);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setUint8(Bs + 0, xs), Nd(Gs).set(fs, Gs.byteOffset + Bs + 4), !0
+     function bc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return ic[FF.index(2)]
+       }(FF)
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1213-L1217` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L932-L933) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1213-L1217)

```diff
-     function fx(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(531, ds, 12 + Gs.length);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       return Xs.setFloat32(Ys + 0, xs, !0), Xs.setFloat32(Ys + 4, fs, !0), Xs.setUint32(Ys + 8, Bs, !0), Nd(Xs).set(Gs, Xs.byteOffset + Ys + 12), !0
+     function oc(FF) {
+       return FF.float()
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1220-L1224` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L936-L937) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1220-L1224)

```diff
-     function Jx(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(532, ds, 12 + Gs.length);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       return Xs.setInt32(Ys + 0, xs, !0), Xs.setInt32(Ys + 4, fs, !0), Xs.setUint32(Ys + 8, Bs, !0), Nd(Xs).set(Gs, Xs.byteOffset + Ys + 12), !0
+     function rc(FF) {
+       return FF.pG(oc)
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1227-L1231` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L940-L941) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1227-L1231)

```diff
-     function Bx(ss, ds, xs, fs, Bs) {
-       const Gs = ss.WE(533, ds, 8 + Bs.length);
-       if (Gs < 0) return !1;
-       const Ys = ss.view;
-       return Ys.setInt32(Gs + 0, xs, !0), Ys.setInt32(Gs + 4, fs, !0), Nd(Ys).set(Bs, Ys.byteOffset + Gs + 8), !0
+     function Gc(FF) {
+       return 0 === FF.index(2) ? null : rc(FF)
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1234-L1235` → after: `L944-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L944-L945) · [Before (L1234-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1234-L1235)

```diff
-     function Gx(ss, ds) {
-       return !(ss.WE(576, ds, 0) < 0)
+     function kc(FF) {
+       return 0 === FF.index(2) ? null : wF(FF)
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1238-L1245` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L948-L949) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1238-L1245)

```diff
-     function Yx(ss, ds, xs, fs, Bs, Gs) {
-       const Ys = ss.WE(577, ds, 36 + Gs.length);
-       if (Ys < 0) return !1;
-       const Xs = ss.view;
-       Xs.setUint8(Ys + 0, xs);
-       for (let rs = 0; rs < 16; rs++) Xs.setUint8(Ys + 4 + 1 * rs, fs[rs]);
-       for (let rs = 0; rs < 16; rs++) Xs.setUint8(Ys + 20 + 1 * rs, Bs[rs]);
-       return Nd(Xs).set(Gs, Xs.byteOffset + Ys + 36), !0
+     function Qc(FF) {
+       return FF.long()
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1248-L1252` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L952-L955) · [Before (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1248-L1252)

```diff
-     function Xx(ss, ds, xs, fs) {
-       const Bs = ss.WE(578, ds, 4 + fs.length);
-       if (Bs < 0) return !1;
-       const Gs = ss.view;
-       return Gs.setUint8(Bs + 0, xs), Nd(Gs).set(fs, Gs.byteOffset + Bs + 4), !0
+     function Yc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return FF.pG(Qc)
+       }(FF)
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1255-L1259` → after: `L958-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L958-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L958-L964) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1255-L1259)

```diff
-     function rx(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
-       const rs = ss.WE(579, ds, 36);
-       if (rs < 0) return !1;
-       const Es = ss.view;
-       return Es.setFloat64(rs + 0, xs, !0), Es.setFloat64(rs + 8, fs, !0), Es.setFloat64(rs + 16, Bs, !0), Es.setFloat64(rs + 24, Gs, !0), Es.setUint16(rs + 32, Ys, !0), Es.setUint8(rs + 34, Xs), !0
+     function zc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           Ac: FF.str(),
+           kc: FF.long()
+         }
+       }(FF)
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1261-L1375` → after: `L966-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L966-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L966-L976) · [Before (L1261-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1261-L1375)

```diff
-     class Ex {
-       constructor(ss, ds) {
-         this.core = ss, this.afterCall = ds
-       }
-       canModify(ss, ds, xs) {
-         const fs = this.core.nGs(ss, ds, xs);
-         return this.afterCall(), fs
-       }
-       terrainBlocked(ss, ds, xs, fs, Bs) {
-         const Gs = this.core.NXs(ss, ds, xs, fs, Bs);
-         return this.afterCall(), Gs
-       }
-       jV(ss, ds, xs, fs) {
-         const Bs = this.core.HN(ss, ds, xs, fs);
-         return this.afterCall(), Bs
-       }
- ... (99 more removed lines; see GitHub link above)
+ 
+     function Bc(FF) {
+       const cF = FF.index(3);
+       return 0 === cF ? null : 1 === cF ? FF.str() : PF(FF)
+     }
+ 
+     function Jc(FF) {
+       return {
+         lI: FF.str(),
+         HI: FF.str(),
+         OI: FF.str()
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1377-L1379` → after: `L978-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L978-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L978-L985) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1377-L1379)

```diff
-       salvageRecipe(ss) {
-         const ds = this.core.QYs(ss);
-         return this.afterCall(), ds
+     }
+ 
+     function Sc(FF) {
+       return {
+         Sc: FF.str(),
+         Vc: TF(FF),
+         tc: TF(FF),
+         Rc: mF(FF)
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1381-L1383` → after: `L987-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L987-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L987-L998) · [Before (L1381-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1381-L1383)

```diff
-       craftingView(ss, ds, xs) {
-         const fs = this.core.sYs(ss, ds, xs);
-         return this.afterCall(), fs
+     }
+ 
+     function Vc(FF) {
+       return FF.pG(Sc)
+     }
+ 
+     function tc(FF) {
+       return {
+         fK: FF.str(),
+         x: FF.long(),
+         y: FF.long(),
+         z: FF.long()
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1385-L1387` → after: `L1000-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1000-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1000-L1025) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1385-L1387)

```diff
-       directorView() {
-         const ss = this.core.fYs();
-         return this.afterCall(), ss
+     }
+ 
+     function Rc(FF) {
+       return FF.pG(tc)
+     }
+ 
+     function pc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return {
+           jK: FF.float(),
+           NK: FF.long(),
+           wK: FF.long()
+         }
+       }(FF)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1389-L1391` → after: `L1027-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1027-L1038) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1389-L1391)

```diff
-       directorDefaultPose() {
-         const ss = this.core.jYs();
-         return this.afterCall(), ss
+     }
+ 
+     function Mc(FF) {
+       return 0 === FF.index(2) ? null : function(FF) {
+         return FF.pG(fc)
+       }(FF)
+     }
+ 
+     function ec(FF) {
+       return {
+         TK: FF.str(),
+         dK: Mc(FF)
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1393-L1395` → after: `L1040-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1040-L1045) · [Before (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1393-L1395)

```diff
-       directorEntity(ss) {
-         const ds = this.core.dYs(ss);
-         return this.afterCall(), ds
+     }
+ 
+     function Dc(FF) {
+       return {
+         blockName: FF.str(),
+         frequency: FF.float()
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1397-L1399` → after: `L1047-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1047-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1047-L1058) · [Before (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1397-L1399)

```diff
-       directorPose(ss, ds, xs, fs, Bs, Gs) {
-         const Ys = this.core.xYs(ss, ds, xs, fs, Bs, Gs);
-         return this.afterCall(), Ys
+     }
+ 
+     function Lc(FF) {
+       return FF.pG(Dc)
+     }
+ 
+     function Cc(FF) {
+       return {
+         WK: FF.str(),
+         vK: FF.str(),
+         frequency: FF.float(),
+         Fs: Lc(FF)
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1401-L1403` → after: `L1060-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1060-L1073) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1401-L1403)

```diff
-       passTimings(ss) {
-         const ds = this.core.WYs(ss);
-         return this.afterCall(), ds
+     }
+ 
+     function xc(FF) {
+       return FF.pG(Cc)
+     }
+ 
+     function ac(FF) {
+       return {
+         blockName: FF.str(),
+         radius: FF.long(),
+         ss: FF.long(),
+         LK: FF.long(),
+         CK: FF.long(),
+         bs: FF.float()
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1405-L1407` → after: `L1075-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/334.js#L1075-L1089) · [Before (L1405-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/334.js#L1405-L1407)

```diff
-       drawCensus() {
-         const ss = this.core.JYs();
-         return this.afterCall(), ss
+     }
+ 
+     function qc(FF) {
+       return FF.pG(ac)
+     }
+ 
+     function Pc(FF) {
+       return {
+         LK: FF.long(),
+         CK: FF.long(),
+         xK: FF.long(),
+         aK: FF.bool(),
+         qK: ec(FF),
+         EK: xc(FF),
+         Is: qc(FF)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/335.js#L4-L209) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   44376: (ss, ds, xs) => {
+   44292: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       AchievementsMenuBody: () => xF,
+       AchievementsTabLabel: () => fF,
+       AchievementsTabShown: () => LF,
+       default: () => eF
+     });
+     IF(39227);
+     var KF = IF(83),
+       sF = IF(440),
+       AF = IF(26),
+       uF = IF(1393),
+       iF = IF(1745),
+       bF = IF(44299),
+       oF = IF(44323),
+       rF = IF(44331),
+ ... (190 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7-L8` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/335.js#L212-L213) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/335.js#L7-L8)

```diff
-       f: () => Xs,
-       g: () => Ys
+       e: () => uF,
+       i: () => AF
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10-L45` → after: `L215-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L215-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/335.js#L215-L221) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/335.js#L10-L45)

```diff
-     var fs = xs(44383),
-       Bs = xs(6603),
-       Gs = xs(44386);
- 
-     function Ys(ss) {
-       return ss.payloadKind === Bs.pc.Msgpack ? (0, fs.c)(ss.payload) : void 0
-     }
- 
-     function Xs(ss, ds) {
-       if (ds.payloadKind === Bs.pc.Bytes || ds.payloadKind === Bs.pc.MsgpackBin) return (0, Gs.b)(ss, ds.payload)
-     }
- 
-     function rs(ss) {
-       return null !== ss && "object" === typeof ss
-     }
-   },
- ... (20 more removed lines; see GitHub link above)
+     const KF = 5e3;
+     let sF = null;
+ 
+     function AF(FF) {
+       sF = {
+         key: FF,
+         atMs: performance.now()
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L50-L1121` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/335.js#L226-L230) · [Before (L50-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/335.js#L50-L1121)

```diff
-       return 0 !== rs
-     }
- 
-     function Ks(ss) {
-       return Ys.add(ss), () => {
-         Ys.delete(ss)
-       }
-     }
- 
-     function ws(ss) {
-       return Xs.add(ss), () => {
-         Xs.delete(ss)
-       }
-     }
-     const Ls = "A raw message listener threw";
- 
- ... (1056 more removed lines; see GitHub link above)
+       return sF && performance.now() - sF.atMs < KF ? sF.key : null
+     }
+ 
+     function iF() {
+       sF = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L209` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/336.js#L4-L209)

```diff
-   44640: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       AchievementsMenuBody: () => vs,
-       AchievementsTabLabel: () => Rs,
-       AchievementsTabShown: () => cs,
-       default: () => bs
-     });
-     xs(39358);
-     var fs = xs(66),
-       Bs = xs(447),
-       Gs = xs(16),
-       Ys = xs(1418),
-       Xs = xs(1807),
-       rs = xs(44646),
-       Es = xs(44677),
-       qs = xs(44682),
- ... (190 more removed lines; see GitHub link above)
+   44303: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L211` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/336.js#L211)

```diff
-       b: () => Xs,
+       c: () => AF,
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L215-L216` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/336.js#L10) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/336.js#L215-L216)

```diff
-     const fs = 5e3;
-     let Bs = null;
+     var KF = IF(39293);
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L219-L221` → after: `L13-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L13-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/336.js#L13-L576) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/336.js#L219-L221)

```diff
-       Bs = {
-         key: ss,
-         atMs: performance.now()
+       const cF = new Map;
+       for (const KF of FF) {
+         var IF;
+         if (KF) cF.set(KF.currency, (null !== (IF = cF.get(KF.currency)) && void 0 !== IF ? IF : 0) + KF.amount)
+       }
+       return [...cF].map((FF => {
+         let [cF, IF] = FF;
+         return {
+           currency: cF,
+           amount: IF
+         }
+       }))
+     }
+ 
+     function AF(FF) {
+       let cF = 0;
+ ... (548 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L226-L230` → after: `L581-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L581-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/336.js#L581-L789) · [Before (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/336.js#L226-L230)

```diff
-       return Bs && performance.now() - Bs.atMs < fs ? Bs.key : null
-     }
- 
-     function Xs() {
-       Bs = null
+       return {
+         hasRecord: !1,
+         releasedScopes: rF.e.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, KF.i)(),
+         claims: (0, KF.i)(),
+         counters: (0, KF.i)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, KF.i)()
+       }
+     }
+ 
+     function VF(FF) {
+ ... (193 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   44650: (ss, ds, xs) => {
+   44331: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L6-L8)

```diff
-       b: () => Gs,
-       f: () => Ys,
-       h: () => Bs
+       d: () => Sc
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L8-L18) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L10)

```diff
-     var fs = xs(39431);
+     var KF = IF(83),
+       sF = IF(1294),
+       AF = IF.n(sF),
+       uF = IF(39266),
+       iF = IF(1393),
+       bF = IF(1625),
+       oF = IF(5901),
+       rF = IF(44334),
+       GF = IF(39237),
+       kF = IF(39262),
+       QF = IF(1490);
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L13-L22` → after: `L21-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L21-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L21-L108) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L13-L22)

```diff
-       const ds = new Map;
-       for (const fs of ss) {
-         var xs;
-         if (fs) ds.set(fs.currency, (null !== (xs = ds.get(fs.currency)) && void 0 !== xs ? xs : 0) + fs.amount)
-       }
-       return [...ds].map((ss => {
-         let [ds, xs] = ss;
-         return {
-           currency: ds,
-           amount: xs
+       let {
+         badge: cF,
+         rarities: IF,
+         picked: KF,
+         onPick: sF,
+         dragProps: uF,
+         endsIn: bF = null,
+         caption: oF = null
+       } = FF;
+       const {
+         t: YF,
+         selectedLanguage: zF
+       } = (0, iF.F)(), {
+         face: BF
+       } = cF, JF = cF.tiers.length > 1, SF = IF.get(BF.key), VF = (0, rF.n)(cF), tF = null !== VF, RF = [(0, kF.B)(YF, BF), ...SF ? [(0, kF.s)(YF, zF.code, SF)] : [], ...tF ? [YF("achievements:toClaimTag")] : [], ...bF ? [(0, kF.l)(YF, zF.code, bF)] : [], ...null !== oF ? [oF] :  … [truncated]
+       return (0, QF.jsxs)("button", {
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L24` → after: `L110-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L110-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L110-L163) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L24)

```diff
-       }))
+       }(cF, IF, KF);
+       if (!uF) return null;
+       const oF = uF.count - uF.named.length;
+       return (0, QF.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, QF.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, QF.jsx)(bF.b, {
+             name: "user-group"
+           }), eF(sF, uF.count.toLocaleString(AF.code), 1 === uF.count, uF.others)]
+         }), uF.named.length > 0 && (0, QF.jsxs)("span", {
+           className: "AchievementFriendsLineNames",
+           children: [uF.named.map((FF => (0, QF.jsx)(DF, {
+             friend: FF
+           }, FF.achName))), oF > 0 && (0, QF.jsx)("span", {
+             children: sF("achievements:friendsMore", {
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L31-L38` → after: `L168-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L168-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L168-L433) · [Before (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L31-L38)

```diff
-         keys: ss.achClaims.map((ss => {
-           let {
-             achKey: ds
-           } = ss;
-           return ds
-         })),
-         xp: ds,
-         rewards: Bs(ss.achClaims.map((ss => {
+         isError: !1,
+         name: FF.achName,
+         urlId: FF.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: VF.e,
+         location: {
+           status: "offline"
+         }
+       }
+     }
+     var CF = IF(44362),
+       xF = IF(44370),
+       aF = IF(44372),
+       qF = IF(44378),
+       PF = IF(44383);
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L40` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L435-L436) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L40)

```diff
-             achReward: ds
+             set: iF,
+             badges: oF
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L42-L47` → after: `L438-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L438-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L438-L609) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L42-L47)

```diff
-           return ds && {
-             currency: ds.achCurrency,
-             amount: ds.achAmount
-           }
-         }))),
-         newLevel: fs.c ? ss.achNewLevel : null
+           return (0, QF.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [iF && (0, QF.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, kF.t)(uF, iF.scope)
+             }), (0, QF.jsx)("div", {
+               className: "AchievementCabinetShelfItems",
+               children: oF.map((FF => {
+                 const cF = (0, CF.n)(FF.face.definition);
+                 return (0, QF.jsx)(YF, {
+                   badge: FF,
+                   rarities: IF,
+                   picked: FF === KF,
+                   onPick: cF => {
+                     sF(FF.key, cF)
+                   },
+ ... (156 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L54-L57` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L629-L630) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L54-L57)

```diff
-         keys: [...ss.keys, ...ds.keys],
-         xp: ss.xp + ds.xp,
-         rewards: Bs([...ss.rewards, ...ds.rewards]),
-         newLevel: 0 === xs.length ? null : Math.max(...xs)
+         state: FF,
+         effect: cF
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L60-L264` → after: `L633-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L633-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L633-L643) · [Before (L60-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L60-L264)

```diff
-   },
-   44657: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ls
-     });
-     var fs = xs(39395),
-       Bs = xs(39369),
-       Gs = xs(39389),
-       Ys = xs(39407),
-       Xs = xs(44661),
-       rs = xs(36778),
-       Es = xs(39431),
-       qs = xs(44672),
-       Ns = xs(39416);
-     class Ks {
-       constructor(ss, ds) {
- ... (189 more removed lines; see GitHub link above)
+ 
+     function sc(FF) {
+       return Kc(cc, "dragging" === FF.phase ? {
+         type: "cancel"
+       } : "pending" === FF.phase ? {
+         type: "release"
+       } : Ic)
+     }
+ 
+     function Ac(FF, cF, IF) {
+       return Math.hypot(cF - FF.startX, IF - FF.startY) > wF
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L269-L309` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L647) · [Before (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L269-L309)

```diff
-       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.f;
-       const xs = {
-           ...(0, Ys.k)(),
-           unlocks: {
-             ...ss.unlocks
-           },
-           claims: {
-             ...ss.claims
-           },
-           counters: {
-             ...ss.counters
-           }
-         },
-         fs = (0, Xs.c)(ds, ss.releasedScopes),
-         Bs = new Ks(xs, ds, void 0, fs),
-         rs = {
- ... (25 more removed lines; see GitHub link above)
+       return String(FF)
```

#### 12. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L311-L351` → after: `L649-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L649-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L649-L655) · [Before (L311-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L311-L351)

```diff
-   },
-   44646: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       AchievementClientState: () => is,
-       achievementClientState: () => us
-     });
-     var fs = xs(139),
-       Bs = xs(19),
-       Gs = xs(39389),
-       Ys = xs(40001),
-       Xs = xs(39407),
-       rs = xs(39395),
-       Es = xs(44672),
-       qs = xs(44669),
-       Ns = xs(44650),
-       Ks = xs(44657),
- ... (25 more removed lines; see GitHub link above)
+     var ic = IF(10880);
+     const bc = 600,
+       oc = 150;
+ 
+     function rc(FF, cF) {
+       var IF, KF, sF;
+       return "off" === (sF = null === (IF = document.elementFromPoint(FF, cF)) || void 0 === IF || null === (KF = IF.closest(`[${Fc}]`)) || void 0 === KF ? void 0 : KF.getAttribute(Fc)) || "row" === sF ? sF : null !== sF && void 0 !== sF && /^\d+$/.test(sF) ? Number(sF) : null
```

#### 13. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L353-L406` → after: `L657-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L657-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L657-L718) · [Before (L353-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L353-L406)

```diff
-     class is {
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.f;
-         this.sender = ss, this.pE = ds, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Fs, this.backfills = new Fs, this.claimed = new Fs, this.announced = new Set, this.snapshot = this.buildSnapshot(Os())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
-         }
-       }
-       onUnlock(ss) {
-         return this.unlocks.subscribe(ss)
-       }
- ... (38 more removed lines; see GitHub link above)
+ 
+     function Gc(FF) {
+       const cF = new AbortController;
+       window.addEventListener("click", (IF => {
+         IF.target instanceof Node && FF.contains(IF.target) && (IF.preventDefault(), IF.stopPropagation()), cF.abort()
+       }), {
+         capture: !0,
+         signal: cF.signal
+       }), setTimeout((() => {
+         cF.abort()
+       }), bc)
+     }
+ 
+     function kc(FF, cF, IF, KF, sF, AF, uF) {
+       let iF, bF = cc,
+         oF = 0,
+ ... (46 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L408-L427` → after: `L720-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L720-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L720-L766) · [Before (L408-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L408-L427)

```diff
-           return null === ss || (null === (xs = (0, rs.k)(ds)) || void 0 === xs ? void 0 : xs.scope) === ss
-         }));
-         return ds.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: ss
-         }, this.withClaimed(ds))
-       }
-       sendShown(ss, ds) {
-         const xs = this.snapshot;
-         return this.snapshot = ds, this.notify(), !!this.sender.send(ss) || (this.snapshot === ds && (this.snapshot = xs, this.notify()), !1)
-       }
-       apply(ss) {
-         switch (ss.achKind) {
-           case "snapshot":
-             return void this.applySnapshot(ss);
-           case "unlock":
- ... (4 more removed lines; see GitHub link above)
+           clearTimeout(iF), cancelAnimationFrame(oF), zF.abort(), null === (IF = GF) || void 0 === IF || IF.remove(), GF = null, FF && Gc(cF), uF()
+         },
+         RF = FF => {
+           switch (FF.type) {
+             case "none":
+               return;
+             case "wait":
+               return void(iF = setTimeout((() => {
+                 pF({
+                   type: "hold"
+                 })
+               }), NF));
+             case "release":
+               return void tF(!1);
+             case "pickUp":
+               return ic.h.play("badgePickedUp"), GF = function(FF) {
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L429-L435` → after: `L768-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L768-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L768-L788) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L429-L435)

```diff
-           case "progress":
-             return this.snapshot = this.buildSnapshot({
-               ...this.snapshot,
-               hasRecord: !0,
-               counters: {
-                 ...this.snapshot.counters,
-                 ...ss.achCounters
+         },
+         pF = FF => {
+           const cF = function(FF, cF) {
+             switch (cF.type) {
+               case "press": {
+                 if ("idle" !== FF.phase) return Kc(FF, Ic);
+                 const {
+                   pointerId: IF,
+                   x: KF,
+                   y: sF
+                 } = cF;
+                 return Kc({
+                   phase: "pending",
+                   pointerId: IF,
+                   startX: KF,
+                   startY: sF,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L437-L507` → after: `L790-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L790-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L790-L812) · [Before (L437-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L437-L507)

```diff
-             }), void this.notify();
-           case "seeded":
-             for (const ds of ss.achKeys) this.announced.add(ds);
-             return void this.backfills.emit({
-               scope: ss.achScope,
-               keys: ss.achKeys
-             });
-           case "levelUp":
-             return;
-           case "ui":
-             return void this.applyShown(ss.achShown)
-         }
-       }
-       applyShown(ss) {
-         const ds = !ss;
-         if (ds !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
- ... (55 more removed lines; see GitHub link above)
+               case "pointerDown":
+                 return "idle" === FF.phase || cF.pointerId === FF.pointerId ? Kc(FF, Ic) : sc(FF);
+               case "move": {
+                 if ("idle" === FF.phase || cF.pointerId !== FF.pointerId) return Kc(FF, Ic);
+                 const {
+                   x: IF,
+                   y: KF
+                 } = cF;
+                 if ("pending" === FF.phase) return Ac(FF, IF, KF) ? sc(FF) : Kc({
+                   ...FF,
+                   x: IF,
+                   y: KF
+                 }, Ic);
+                 const sF = FF.moved || Ac(FF, IF, KF);
+                 return Kc({
+                   ...FF,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L509-L515` → after: `L814-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L814-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L814-L843) · [Before (L509-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L509-L515)

```diff
-             }))
-           }
-         }), this.notify()
-       }
-       applyUnlock(ss) {
-         const {
-           achKey: ds
+               case "hold":
+                 return "pending" !== FF.phase ? Kc(FF, Ic) : Kc({
+                   phase: "dragging",
+                   pointerId: FF.pointerId,
+                   startX: FF.startX,
+                   startY: FF.startY,
+                   moved: !1
+                 }, {
+                   type: "pickUp",
+                   x: FF.x,
+                   y: FF.y
+                 });
+               case "up":
+                 return "idle" === FF.phase || cF.pointerId !== FF.pointerId ? Kc(FF, Ic) : "pending" === FF.phase ? Kc(cc, {
+                   type: "release"
+                 }) : Kc(cc, FF.moved || Ac(FF, cF.x, cF.y) ? {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L517-L540` → after: `L845-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L845-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L845-L848) · [Before (L517-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L517-L540)

```diff
-         if (this.announced.has(ds)) return;
-         this.announced.add(ds);
-         const xs = {
-             ...this.snapshot.unlocks,
-             [ds]: ss.achUnlockedAt
-           },
-           fs = (0, Es.d)(this.pE, ds, this.snapshot.showcase),
-           Bs = this.withCreatorGameFirst(ds, ss.achUnlockedAt),
-           Gs = ss.achWith,
-           Ys = null === Gs ? this.snapshot.companions : {
-             ...this.snapshot.companions,
-             [ds]: Gs
-           };
-         this.snapshot = this.buildSnapshot({
-           ...this.snapshot,
-           hasRecord: !0,
- ... (8 more removed lines; see GitHub link above)
+       return window.addEventListener("pointerdown", (FF => {
+         pF({
+           type: "pointerDown",
+           pointerId: FF.pointerId
```

#### 19. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L542-L555` → after: `L850-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L850-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L850-L858) · [Before (L542-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L542-L555)

```diff
-       }
-       markClaimed(ss) {
-         const ds = this.withClaimed(ss);
-         ds !== this.snapshot && (this.snapshot = ds, this.notify())
-       }
-       withClaimed(ss) {
-         const ds = ss.filter((ss => !Object.hasOwn(this.snapshot.claims, ss)));
-         if (0 === ds.length) return this.snapshot;
-         const xs = Math.floor(Date.now() / 1e3),
-           fs = ps(this.snapshot.claims);
-         for (const Bs of ds) fs[Bs] = xs;
-         return this.buildSnapshot({
-           ...this.snapshot,
-           claims: fs
+       }), {
+         capture: !0,
+         signal: fF
+       }), window.addEventListener("pointermove", (FF => {
+         pF({
+           type: "move",
+           pointerId: FF.pointerId,
+           x: FF.clientX,
+           y: FF.clientY
```

#### 20. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L557-L576` → after: `L860-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L860-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L860-L902) · [Before (L557-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L557-L576)

```diff
-       }
-       withCreatorGameFirst(ss, ds) {
-         var xs;
-         const {
-           creatorGames: fs,
-           creatorSet: Bs
-         } = this.snapshot, Gs = null === (xs = (0, rs.k)(ss)) || void 0 === xs ? void 0 : xs.scope;
-         if (!Bs || Gs !== Bs.game.scope) return fs;
-         const Ys = fs.filter((ss => ss.scope !== Gs));
-         return [{
-           scope: Gs,
-           name: Bs.game.name,
-           playedAt: ds
-         }, ...Ys].slice(0, Xs.m)
-       }
-       buildSnapshot(ss) {
- ... (4 more removed lines; see GitHub link above)
+       }), {
+         signal: fF
+       }), window.addEventListener("pointerup", (FF => {
+         pF({
+           type: "up",
+           pointerId: FF.pointerId,
+           x: FF.clientX,
+           y: FF.clientY
+         })
+       }), {
+         signal: fF
+       }), window.addEventListener("pointercancel", (FF => {
+         pF({
+           type: "cancel",
+           pointerId: FF.pointerId
+         })
+ ... (27 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L580` → after: `L906-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L906-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L906-L1024) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L580)

```diff
-     function Os() {
+     function Qc(FF, cF, IF) {
+       const [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(null), [bF, oF] = (0, KF.useState)((() => window.matchMedia("(pointer: fine)").matches)), rF = (0, KF.useRef)(void 0), GF = () => {
+         clearTimeout(rF.current), AF(null), iF(null)
+       }, kF = function(FF, cF) {
+         const IF = (0, KF.useRef)(cF);
+         IF.current = cF;
+         const sF = (0, KF.useRef)(null),
+           AF = (0, KF.useCallback)((() => {
+             var FF;
+             null === (FF = sF.current) || void 0 === FF || FF.dispatch({
+               type: "cancel"
+             })
+           }), []);
+         (0, KF.useEffect)((() => AF), [AF]);
+         const uF = (0, KF.useRef)({
+           swiped: !1,
+ ... (103 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L582-L592` → after: `L1026-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1026-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1026-L1051) · [Before (L582-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L582-L592)

```diff
-         hasRecord: !1,
-         releasedScopes: qs.d.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, fs.f)(),
-         claims: (0, fs.f)(),
-         counters: (0, fs.f)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, fs.f)()
+         shelfBadge: FF => null !== cF && null !== FF.face.unlockedAt ? JF({
+           from: "shelf",
+           badge: FF
+         }) : void 0,
+         slot: (FF, IF) => ({
+           props: null === cF ? {} : {
+             ...IF ? JF({
+               from: "showcase",
+               index: FF
+             }) : {},
+             ...BF(FF)
+           },
+           dragged: "showcase" === (null === sF || void 0 === sF ? void 0 : sF.from) && sF.index === FF,
+           target: null !== zF(FF),
+           over: uF === FF
+         }),
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L596-L599` → after: `L1058-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1058-L1059) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L596-L599)

```diff
-     function ps(ss) {
-       const ds = (0, fs.f)();
-       for (const xs in ss) ds[xs] = ss[xs];
-       return ds
+     function Jc(FF, cF) {
+       return cF.offsetHeight + (parseFloat(getComputedStyle(FF).rowGap) || 0)
```

#### 24. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L601-L604` → after: `L1061-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1061-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1061-L1119) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L601-L604)

```diff
-     const us = new is(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Vs.e.subscribe("connectedGameChanged", (() => {
-           (0, Ls.d)().websocketUrl !== this.queuedFor && this.dropQueued()
+ 
+     function Sc(FF) {
+       let {
+         snapshot: cF,
+         context: IF,
+         openOnKey: sF = null
+       } = FF;
+       const {
+         t: zF,
+         selectedLanguage: BF
+       } = (0, iF.F)(), [JF, SF] = (0, KF.useState)(null), [VF, tF] = (0, KF.useState)(null), RF = (0, KF.useRef)(new Map), pF = (0, KF.useRef)(null), fF = (0, KF.useRef)(null), MF = (0, KF.useRef)(null), eF = (0, KF.useRef)(null), DF = (0, KF.useRef)(null), LF = (0, CF.s)(cF.show … [truncated]
+         const [IF, sF] = (0, KF.useState)(null), AF = cF && !1 !== IF, {
+           cabinet: uF,
+           column: iF,
+           showcase: bF,
+           shelves: oF
+ ... (43 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L606-L625` → after: `L1121-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1121-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1121-L1143) · [Before (L606-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L606-L625)

```diff
-       }
-       send(ss) {
-         if (null === (0, Ls.d)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Ls.d)().websocketUrl), this.queued.push(ss);
-         try {
-           this.flush()
-         } catch (ds) {
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ds), !1
-         }
-         return !0
-       }
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
-       }
-       flush() {
-         const ss = Date.now();
- ... (4 more removed lines; see GitHub link above)
+       } : null, fF), ZF = (0, KF.useMemo)((() => aF.map((FF => ({
+         set: FF,
+         badges: (0, rF.z)(cF, FF, LF),
+         mastered: (0, OF.r)(cF, FF, LF).mastered,
+         retiresAtMs: (0, CF.q)(FF)
+       })))), [cF, aF, LF]), jF = (0, KF.useMemo)((() => [...ZF, ...XF].flatMap((FF => FF.badges))), [ZF, XF]), [NF] = (0, KF.useState)((() => null !== sF && (0, rF.j)(jF, sF) ? sF : null)), [wF, EF] = (0, KF.useState)(null !== NF), [gF, WF] = (0, KF.useState)((() => ({
+         withRecord: cF.hasRecord,
+         key: null !== NF && void 0 !== NF ? NF : (0, rF.w)(cF, ZF[0].badges)
+       })));
+       !gF.withRecord && cF.hasRecord && WF({
+         withRecord: !0,
+         key: null !== NF && void 0 !== NF ? NF : (0, rF.w)(cF, ZF[0].badges)
+       }), (0, KF.useEffect)((() => {
+         if (null === NF) return;
+         const FF = requestAnimationFrame((() => {
+           var FF;
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L627-L632` → after: `L1145-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1145-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1145-L1214) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L627-L632)

```diff
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
-           } catch (ss) {
-             this.dropQueued(), console.warn("Dropped achievement requests", ss)
+       }), []);
+       const vF = null !== JF && void 0 !== JF ? JF : gF.key,
+         Fc = null === vF ? null : (0, rF.j)(jF, vF),
+         cc = (FF, cF) => {
+           SF(FF), tF(null), EF(!0), null !== cF && window.matchMedia(Yc).matches && requestAnimationFrame((() => {
+             cF.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }))
+         },
+         Ic = PF && (0, QF.jsxs)("div", {
+           ...nF.row(),
+           ref: eF,
+           className: "AchievementCabinetShowcase",
+           children: [Array.from({
+ ... (54 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L634-L636` → after: `L1216-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1216-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1216-L1306) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L634-L636)

```diff
-         }), this.sentAtMs[0] + 1e4 - ss))
-       }
-     })
+         }), (0, QF.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, QF.jsxs)("div", {
+             ...nF.off(),
+             ref: MF,
+             className: "AchievementCabinetShelvesColumn",
+             children: [dF && Ic, (0, QF.jsxs)("div", {
+               ref: fF,
+               className: AF()("AchievementCabinetShelves", {
+                 MoreBelow: yF
+               }),
+               children: [!dF && Ic, ZF.map((FF => {
+                 let {
+                   set: KF,
+                   badges: sF,
+                   mastered: AF,
+ ... (75 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L638` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1308) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L638)

```diff
-   44669: (ss, ds, xs) => {
+   44345: (FF, cF, IF) => {
```

#### 29. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L640-L642` → after: `L1310-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1310-L1312) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L640-L642)

```diff
-       d: () => qs,
-       h: () => rs,
-       l: () => Es
+       c: () => GF,
+       e: () => rF,
+       h: () => oF
```

#### 30. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L644-L647` → after: `L1314-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1314-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1314-L1319) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L644-L647)

```diff
-     var fs = xs(39387),
-       Bs = xs(3976),
-       Gs = xs(39395),
-       Ys = xs(39369);
+     var KF = IF(83),
+       sF = IF(1393),
+       AF = IF(1714),
+       uF = IF(44334),
+       iF = IF(39262),
+       bF = IF(1490);
```

#### 31. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L650` → after: `L1322-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1322-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1322-L1333) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L650)

```diff
-       return (0, Bs.f)() || fs.l.includes(ss)
+       const [cF, IF] = (0, KF.useState)(null), [sF, AF] = (0, KF.useState)(null);
+       return {
+         claiming: cF === FF,
+         failed: sF === FF,
+         send: cF => {
+           IF(FF), AF(null), cF().catch((cF => {
+             console.warn("Couldn't claim achievements", cF), AF(FF)
+           })).finally((() => {
+             IF((cF => cF === FF ? null : cF))
+           }))
+         }
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L653-L655` → after: `L1336-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1336-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1336-L1365) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L653-L655)

```diff
-     function rs(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, Bs.f)() || (0, fs.h)(ss, ds, xs)
+     function rF(FF) {
+       let {
+         badge: cF,
+         claims: IF,
+         className: KF,
+         failedClassName: rF
+       } = FF;
+       const {
+         t: GF,
+         selectedLanguage: kF
+       } = (0, sF.F)(), QF = oF(cF.key), YF = (0, uF.n)(cF);
+       return YF ? YF.here ? (0, bF.jsxs)(bF.Fragment, {
+         children: [(0, bF.jsx)(AF.m, {
+           className: KF,
+           disabled: QF.claiming,
+           onClick: () => {
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L658-L659` → after: `L1368-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1368-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1368-L1397) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L658-L659)

```diff
-     function Es(ss, ds) {
-       return ds === Ys._ || (0, Gs.g)(ds) || ("all" === ss || ss.includes(ds)) && Xs(ds)
+     function GF(FF) {
+       let {
+         snapshot: cF,
+         claims: IF,
+         className: KF,
+         failedClassName: uF
+       } = FF;
+       const {
+         t: iF,
+         selectedLanguage: rF
+       } = (0, sF.F)(), GF = oF("all"), kF = cF.claimable.length;
+       return 0 === kF ? null : (0, bF.jsxs)(bF.Fragment, {
+         children: [(0, bF.jsx)(AF.m, {
+           className: KF,
+           disabled: GF.claiming,
+           analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L672` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1400) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L672)

```diff
-   44661: (ss, ds, xs) => {
+   44388: (FF, cF, IF) => {
```

#### 35. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L674` → after: `L1402-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1402-L1403) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L674)

```diff
-       c: () => Vs
+       c: () => QF,
+       g: () => GF
```

#### 36. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L676-L680` → after: `L1405-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1405-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1405-L1424) · [Before (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L676-L680)

```diff
-     var fs = xs(139),
-       Bs = xs(44669),
-       Gs = xs(39395),
-       Ys = xs(39389),
-       Xs = xs(39369);
+     IF(44392);
+     var KF = IF(1294),
+       sF = IF.n(KF),
+       AF = IF(1393),
+       uF = IF(39237),
+       iF = IF(44372),
+       bF = IF(39262),
+       oF = IF(44394),
+       rF = IF(1490);
+ 
+     function GF() {
+       const {
+         t: FF
+       } = (0, AF.F)();
+       return (0, rF.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L683` → after: `L1427-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1427-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1427-L1461) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L683)

```diff
-       return (0, Xs.W)(ss, Number.POSITIVE_INFINITY)
+       let {
+         snapshot: cF
+       } = FF;
+       const {
+         t: IF,
+         selectedLanguage: KF
+       } = (0, AF.F)(), uF = KF.code, iF = (0, oF.h)(cF);
+       return (0, rF.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, rF.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === iF.length ? IF("achievements:creatorGamesEmpty") : IF("achievements:creatorGamesNotice")
+         }), iF.map((FF => (0, rF.jsxs)("section", {
+           className: sF()("AchievementCreatorGame", {
+             Current: FF.current
+           }),
+ ... (19 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L687` → after: `L1465-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1465-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1465-L1479) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L687)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs(ss)).reduce(((ds, xs) => ds + (0, Xs.V)(ss.achievements[xs])), 0)
+       let {
+         snapshot: cF
+       } = FF;
+       const {
+         t: IF
+       } = (0, AF.F)();
+       return 0 === (0, oF.h)(cF).length ? null : (0, rF.jsxs)("section", {
+         className: "AchievementCreatorGamesSection",
+         children: [(0, rF.jsx)("h3", {
+           className: "AchievementCreatorGamesSectionTitle",
+           children: IF("achievements:creatorGames")
+         }), (0, rF.jsx)(kF, {
+           snapshot: cF
+         })]
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L690-L694` → after: `L1482-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1482-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1482-L1519) · [Before (L690-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L690-L694)

```diff
-     function qs(ss, ds, xs) {
-       return rs(ss).filter((fs => {
-         const Bs = ss.achievements[fs].progress;
-         return (null === Bs || void 0 === Bs ? void 0 : Bs.counter) === ds && Bs.target > xs
-       }))
+     function YF(FF) {
+       let {
+         view: cF
+       } = FF;
+       const {
+         t: IF,
+         selectedLanguage: KF
+       } = (0, AF.F)(), oF = null === cF.unlockedAt;
+       return (0, rF.jsxs)("div", {
+         className: sF()("AchievementRow", {
+           Locked: oF
+         }),
+         children: [(0, rF.jsx)(uF.d, {
+           className: "AchievementRowIcon",
+           scope: cF.scope,
+           id: cF.id,
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L698-L704` → after: `L1535-L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1535-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1535-L1580) · [Before (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L698-L704)

```diff
-       const ds = ds => (0, Bs.h)(ss.scope, ds),
-         xs = ds => (0, Bs.h)(ss.scope, ds, "counter");
-       return Object.keys(ss.achievements).every(ds) && Object.keys(ss.counters).every(xs) ? ss : {
-         ...ss,
-         achievements: (0, fs.i)(ss.achievements, ds),
-         counters: (0, fs.i)(ss.counters, xs)
-       }
+       let {
+         level: cF,
+         totalXp: IF,
+         wide: KF = !1
+       } = FF;
+       const {
+         t: rF,
+         selectedLanguage: GF
+       } = (0, uF.F)();
+       if (!AF.e) return null;
+       const kF = GF.code,
+         QF = (0, bF.J)(rF, kF, cF);
+       let YF;
+       return KF ? YF = QF : void 0 !== IF && (YF = rF("achievements:xp", {
+         xp: IF.toLocaleString(kF)
+       })), (0, oF.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L706-L752` → after: `L1582-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1582-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1582-L1613) · [Before (L706-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L706-L752)

```diff
-     class Ks {
-       constructor(ss, ds) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = ss => (0, Gs.g)(ss) || null !== this.shown.getAchievementSet(ss), this.isKeyShown = ss => {
-           var ds;
-           const xs = null === (ds = (0, Gs.k)(ss)) || void 0 === ds ? void 0 : ds.scope;
-           return void 0 !== xs && ((0, Gs.g)(xs) || null !== this.shown.getDefinition(ss))
-         }, this.isCounterShown = ss => {
-           const ds = (0, Gs.k)(ss);
-           if (!ds) return !1;
-           if ((0, Gs.g)(ds.scope)) return !0;
-           const xs = this.shown.getAchievementSet(ds.scope);
-           return null !== xs && Object.hasOwn(xs.counters, ds.name)
-         };
-         const xs = ss.sets.filter((xs => xs !== ss.globalSet && (0, Bs.l)(ds, xs.scope))).map(Ns),
-           fs = function(ss, ds) {
-             const xs = ds.reduce(((ss, ds) => ss + rs(ds).length), 0),
- ... (31 more removed lines; see GitHub link above)
+   },
+   44405: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => bF
+     });
+     const KF = 64;
+     var sF = IF(1756),
+       AF = IF(1322),
+       uF = IF(5414),
+       iF = IF(39278);
+     async function bF(FF) {
+       const cF = await AF.userContextManager.getCurrentUserContext(),
+         IF = [];
+       try {
+         for (let AF = 0; AF < FF.length; AF += KF) {
+           const iF = {
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L755-L756` → after: `L1617-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1617-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1617-L1628) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L755-L756)

```diff
-     const ws = new WeakMap,
-       Ls = 16;
+   },
+   44370: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => GF,
+       g: () => rF
+     });
+     var KF = IF(83),
+       sF = IF(1756),
+       AF = IF(1322),
+       uF = IF(39278);
+     let iF = 0;
+     const bF = new Set;
```

#### 43. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L758-L763` → after: `L1630-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1630-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1630-L1658) · [Before (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L758-L763)

```diff
-     function Vs(ss, ds) {
-       const xs = "all" === ds ? "*" : [...ds].sort().join(",");
-       let fs = ws.get(ss);
-       fs || (fs = new Map, ws.set(ss, fs));
-       let Bs = fs.get(xs);
-       return Bs || (fs.size >= Ls && fs.clear(), Bs = new Ks(ss, ds), fs.set(xs, Bs)), Bs
+     function oF(FF) {
+       iF = FF;
+       for (const cF of bF) cF()
+     }
+ 
+     function rF() {
+       const [FF, cF] = (0, KF.useState)(iF > 0);
+       return (0, KF.useEffect)((() => {
+         const FF = () => {
+           cF(iF > 0)
+         };
+         return FF(), bF.add(FF), () => {
+           bF.delete(FF)
+         }
+       }), []), FF
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L766` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1661) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L766)

```diff
-   44672: (ss, ds, xs) => {
+   44394: (FF, cF, IF) => {
```

#### 45. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L768` → after: `L1663-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1663-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1663-L1664) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L768)

```diff
-       d: () => Xs
+       d: () => uF,
+       h: () => AF
```

#### 46. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L770-L771` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1666) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L770-L771)

```diff
-     var fs = xs(39395),
-       Bs = xs(39369);
+     var KF = IF(39251);
```

#### 47. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L774-L778` → after: `L1669-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1669-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1669-L1674) · [Before (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L774-L778)

```diff
-       var xs, Gs;
-       const Ys = (0, fs.k)(ds),
-         Xs = Ys && ss.getAchievementSet(Ys.scope),
-         rs = null === (xs = ss.getDefinition(ds)) || void 0 === xs || null === (Gs = xs.progress) || void 0 === Gs ? void 0 : Gs.counter;
-       return Xs && void 0 !== rs ? (0, Bs.O)(Xs, rs).map((ss => (0, fs.c)(Xs.scope, ss))) : []
+       let IF = 0;
+       for (const AF in FF.unlocks) {
+         var sF;
+         (null === (sF = (0, KF.l)(AF)) || void 0 === sF ? void 0 : sF.scope) === cF && IF++
+       }
+       return IF
```

#### 48. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L781-L783` → after: `L1677-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1677-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1677-L1719) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L781-L783)

```diff
-     function Ys(ss, ds, xs) {
-       const fs = ss.indexOf(ds);
-       return fs >= 0 && fs < ss.indexOf(xs) ? xs : ds
+     function AF(FF) {
+       const {
+         creatorSet: cF
+       } = FF, IF = [];
+       if (cF) {
+         const {
+           scope: AF,
+           name: uF
+         } = cF.game, iF = cF.achievements.map((cF => {
+           const IF = (0, KF.d)(AF, cF.id),
+             sF = Object.hasOwn(FF.unlocks, IF) ? FF.unlocks[IF] : null,
+             uF = Object.hasOwn(FF.counters, IF) ? FF.counters[IF] : 0;
+           return {
+             key: IF,
+             scope: AF,
+             id: cF.id,
+ ... (27 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L786-L789` → after: `L1722-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L1722-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/337.js#L1722-L1843) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/337.js#L786-L789)

```diff
-     function Xs(ss, ds, xs) {
-       const fs = Gs(ss, ds),
-         Bs = xs.map((ss => Ys(fs, ss, ds)));
-       return [...new Set(Bs)]
+     function uF(FF, cF) {
+       const IF = (0, KF.l)(cF);
+       if (!IF || !(0, KF.h)(IF.scope)) return null;
+       const [sF] = AF(FF), uF = null !== sF && void 0 !== sF && sF.current && sF.scope === IF.scope ? sF.achievements.find((FF => FF.key === cF)) : void 0;
+       return uF ? {
+         ...uF,
+         gameName: sF.name
+       } : null
+     }
+   },
+   44400: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => oF,
+       i: () => rF,
+       k: () => GF
+     });
+ ... (106 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L4-L6)

```diff
-   44682: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Oj
+   44419: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       BloxdInformation: () => QF
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8-L18` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L8-L16) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L8-L18)

```diff
-     var fs = xs(66),
-       Bs = xs(1311),
-       Gs = xs.n(Bs),
-       Ys = xs(39407),
-       Xs = xs(1418),
-       rs = xs(1676),
-       Es = xs(5980),
-       qs = xs(44686),
-       Ns = xs(39366),
-       Ks = xs(39398),
-       ws = xs(1518);
+     var KF = IF(1393),
+       sF = IF(83),
+       AF = IF(120),
+       uF = IF(1714),
+       iF = IF(810),
+       bF = IF(1625),
+       oF = IF(1490);
+     const rF = (0, sF.lazy)((() => Promise.all([IF.e(145), IF.e(746)]).then((() => IF(8348))))),
+       GF = (0, sF.lazy)((() => IF.e(148).then((() => IF(8359)))));
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L20-L112` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L18) · [Before (L20-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L20-L112)

```diff
-     function Ls(ss) {
-       let {
-         badge: ds,
-         rarities: xs,
-         picked: fs,
-         onPick: Bs,
-         dragProps: Ys,
-         endsIn: rs = null,
-         caption: Es = null
-       } = ss;
-       const {
-         t: Ls,
-         selectedLanguage: Vs
-       } = (0, Xs.I)(), {
-         face: Fs
-       } = ds, is = ds.tiers.length > 1, Os = xs.get(Fs.key), ps = (0, qs.l)(ds), us = null !== ps, gs = [(0, Ks.C)(Ls, Fs), ...Os ? [(0, Ks.s)(Ls, Vs.code, Os)] : [], ...us ? [Ls("achievements:toClaimTag")] : [], ...rs ? [(0, Ks.n)(Ls, Vs.code, rs)] : [], ...null !== Es ? [Es] :  … [truncated]
- ... (77 more removed lines; see GitHub link above)
+     function kF() {
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L114-L159` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L20-L39) · [Before (L114-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L114-L159)

```diff
-         className: "AchievementFriendsLine",
-         children: [(0, ws.jsxs)("span", {
-           className: "AchievementFriendsLineCount",
-           children: [(0, ws.jsx)(rs.e, {
-             name: "user-group"
-           }), bs(Bs, Ys.count.toLocaleString(Gs.code), 1 === Ys.count, Ys.others)]
-         }), Ys.named.length > 0 && (0, ws.jsxs)("span", {
-           className: "AchievementFriendsLineNames",
-           children: [Ys.named.map((ss => (0, ws.jsx)(Ws, {
-             friend: ss
-           }, ss.achName))), Es > 0 && (0, ws.jsx)("span", {
-             children: Bs("achievements:friendsMore", {
-               count: Es.toLocaleString(Gs.code)
-             })
-           })]
-         })]
- ... (30 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, oF.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, oF.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, oF.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, oF.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, oF.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+           }), " ", "to report the exploit."]
+         }), (0, oF.jsx)("h3", {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L214` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L41-L45) · [Before (L161-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L161-L214)

```diff
-         },
-         children: ds.achName
-       })
-     }
- 
-     function cs(ss) {
-       return {
-         isError: !1,
-         name: ss.achName,
-         urlId: ss.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: ps.d,
-         location: {
-           status: "offline"
-         }
- ... (38 more removed lines; see GitHub link above)
+         }), (0, oF.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, oF.jsx)("p", {
+           children: (0, oF.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L216-L404` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L47-L51) · [Before (L216-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L216-L404)

```diff
-         }), (0, ws.jsxs)("div", {
-           ref: as,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, ws.jsx)(Ns.d, {
-             className: "AchievementCabinetDetailIcon",
-             scope: es.scope,
-             id: es.id,
-             locked: bs,
-             hidden: es.hidden
-           }), (0, ws.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, ws.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, Ks.C)(us, es)
-             }), (0, ws.jsxs)("span", {
- ... (173 more removed lines; see GitHub link above)
+         }), (0, oF.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, oF.jsx)("p", {
+           children: (0, oF.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L406-L430` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L53-L57) · [Before (L406-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L406-L430)

```diff
-         }), Ls === ds.face.key && (0, ws.jsx)("span", {
-           className: "AchievementCabinetDetailActionFailed",
-           children: Gs("achievements:showcaseFailed")
-         })]
-       })
-     }
- 
-     function as(ss) {
-       let {
-         groups: ds,
-         rarities: xs,
-         picked: fs,
-         onPick: Bs,
-         dragProps: Gs
-       } = ss;
-       const {
- ... (9 more removed lines; see GitHub link above)
+         }), (0, oF.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, oF.jsx)("p", {
+           children: (0, oF.jsx)("b", {
+             children: "Q: What is out of scope?"
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L432-L457` → after: `L59-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/338.js#L59-L70) · [Before (L432-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/338.js#L432-L457)

```diff
-         }), ds.map((ss => {
-           var ds;
-           let {
-             set: Xs,
-             badges: Es
-           } = ss;
-           return (0, ws.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [Xs && (0, ws.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, Ks.t)(Ys, Xs.scope)
-             }), (0, ws.jsx)("div", {
-               className: "AchievementCabinetShelfItems",
-               children: Es.map((ss => {
-                 const ds = (0, Hs.q)(ss.face.definition);
-                 return (0, ws.jsx)(Ls, {
- ... (10 more removed lines; see GitHub link above)
+         }), (0, oF.jsxs)("p", {
+           children: ["A:", (0, oF.jsxs)("ul", {
+             children: [(0, oF.jsx)("li", {
+               children: "Social engineering / phishing"
+             }), (0, oF.jsx)("li", {
+               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
+             }), (0, oF.jsx)("li", {
+               children: "Use of stolen credentials"
+             }), (0, oF.jsx)("li", {
+               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
+             }), (0, oF.jsx)("li", {
+               children: "Non-security related bugs - please report in #report-a-bug in our discord"
```
