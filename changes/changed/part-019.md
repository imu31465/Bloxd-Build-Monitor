# Changed — Bundle Modifications Report (Part 019 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `19 / 73` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 53. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1094-L1099` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1065-L1072) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1094-L1099)

```diff
-     function fs(ss) {
-       var ws = -1,
-         Gs = Array(ss.size);
-       return ss.forEach((function(ss, us) {
-         Gs[++ws] = [us, ss]
-       })), Gs
+     function wW(rr, Wr) {
+       const or = CW(rr, Wr);
+       if (AW(or) || "open" === fW(or)) return "";
+       if (!or.includes("\\")) return or;
+       const mr = function(rr) {
+         return rr.replace(KW, ((rr, Wr, or) => void 0 !== Wr ? String.fromCodePoint(Math.min(parseInt(Wr, 16), 1114111)) : null !== or && void 0 !== or ? or : ""))
+       }(or);
+       return CW(mr, Wr) !== mr || AW(mr) ? "" : or
```

#### 54. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1103-L1105` → after: `L1076-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1076-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1076-L1077) · [Before (L1103-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1103-L1105)

```diff
-       return function(Gs) {
-         return ss(ws(Gs))
-       }
+       const or = pW.test(rr) ? wW(rr, Wr) : rr;
+       return or.split("/* rr_split */").every((rr => "between" === fW(rr))) ? or : ""
```

#### 55. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1108-L1156` → after: `L1080-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1080-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1080-L1108) · [Before (L1108-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1108-L1156)

```diff
-     function Xs(ss) {
-       var ws = -1,
-         Gs = Array(ss.size);
-       return ss.forEach((function(ss) {
-         Gs[++ws] = ss
-       })), Gs
-     }
-     var As = Array.prototype,
-       ds = Function.prototype,
-       is = Object.prototype,
-       sw = Rs["__core-js_shared__"],
-       ww = function() {
-         var ss = /[^.]+$/.exec(sw && sw.keys && sw.keys.IE_PROTO || "");
-         return ss ? "Symbol(src)_1." + ss : ""
-       }(),
-       Gw = ds.toString,
- ... (33 more removed lines; see GitHub link above)
+     function kW(rr, Wr, or) {
+       if ("string" === typeof Wr) {
+         const mr = rr.toLowerCase();
+         if (zW.has(mr)) return null;
+         if (NW.has(mr)) return function(rr, Wr) {
+           return rr.split(",").every((rr => {
+             const or = rr.trim().split(/\s+/)[0];
+             return void 0 === or || "" === or || aW(or, Wr)
+           }))
+         }(Wr, or) ? Wr : null;
+         if (UW.has(mr)) {
+           return Wr.split(";").every((rr => aW(rr, or))) ? kW("", Wr, or) : null
+         }
+         return BW.has(mr) ? aW(Wr, or) ? Wr : null : "_csstext" === mr ? OW(Wr, or) : pW.test(Wr) ? wW(Wr, or) : Wr
+       }
+       if (Array.isArray(Wr)) return Wr.map((rr => kW("", rr, or)));
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1160-L1165` → after: `L1113-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1113-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1113-L1124) · [Before (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1160-L1165)

```diff
-     function ew(ss) {
-       var ws = -1,
-         Gs = ss ? ss.length : 0;
-       for (this.clear(); ++ws < Gs;) {
-         var us = ss[ws];
-         this.set(us[0], us[1])
+     function hW(rr, Wr) {
+       const or = (rr, mr) => {
+         if (null === rr || "object" !== typeof rr) return;
+         const xr = rr;
+         if (Wr(xr, mr), Array.isArray(xr.childNodes))
+           for (const Wr of xr.childNodes) or(Wr, xr.id)
+       };
+       for (const mr of rr) {
+         const rr = mr.data;
+         if (mr.type === cr.d.FullSnapshot) or(null === rr || void 0 === rr ? void 0 : rr.node, null);
+         else if (mr.type === cr.d.IncrementalSnapshot && Array.isArray(null === rr || void 0 === rr ? void 0 : rr.adds))
+           for (const Wr of rr.adds) or(null === Wr || void 0 === Wr ? void 0 : Wr.node, null === Wr || void 0 === Wr ? void 0 : Wr.parentId)
```

#### 57. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1170-L1175` → after: `L1129-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1129-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1129-L1147) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1170-L1175)

```diff
-       var ws = -1,
-         Gs = ss ? ss.length : 0;
-       for (this.clear(); ++ws < Gs;) {
-         var us = ss[ws];
-         this.set(us[0], us[1])
-       }
+       const Wr = new Set,
+         or = [];
+       hW(rr, ((rr, mr) => {
+         let {
+           id: xr,
+           tagName: Vr
+         } = rr;
+         "number" === typeof xr && ("string" === typeof Vr && "style" === Vr.toLowerCase() && Wr.add(xr), or.push({
+           id: xr,
+           parentId: mr
+         }))
+       }));
+       const mr = new Set;
+       for (const {
+           id: xr,
+           parentId: Vr
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1179` → after: `L1177-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1177-L1180) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1179)

```diff
-       this.__data__ = new ew(ss)
+       const Wr = rr.attributes,
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.rel,
+         mr = null === Wr || void 0 === Wr ? void 0 : Wr.href;
+       return "link" === rr.tagName && "string" === typeof or && or.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof mr ? mr : null
```

#### 59. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1182-L1195` → after: `L1183-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1183-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1183-L1199) · [Before (L1182-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1182-L1195)

```diff
-     function Tw(ss, ws) {
-       var Gs = Aw(ss) || function(ss) {
-           return function(ss) {
-             return function(ss) {
-               return !!ss && "object" == typeof ss
-             }(ss) && dw(ss)
-           }(ss) && uw.call(ss, "callee") && (!Zw.call(ss, "callee") || nw.call(ss) == cs)
-         }(ss) ? function(ss, ws) {
-           for (var Gs = -1, us = Array(ss); ++Gs < ss;) us[Gs] = ws(Gs);
-           return us
-         }(ss.length, String) : [],
-         us = Gs.length,
-         ns = !!us;
-       for (var Es in ss) !ws && !uw.call(ss, Es) || ns && ("length" == Es || aw(Es, us)) || Gs.push(Es);
+     function HW(rr) {
+       const Wr = new Map;
+       hW(rr, (rr => {
+         const or = qW(rr);
+         null !== or && Wr.set(rr.id, or)
+       }));
+       const or = new Map;
+       for (const xr of rr) {
+         const rr = xr.data;
+         if (xr.type === cr.d.IncrementalSnapshot && (null === rr || void 0 === rr ? void 0 : rr.source) === cr.e.Mutation)
+           for (const xr of null !== (mr = rr.attributes) && void 0 !== mr ? mr : []) {
+             var mr;
+             const rr = xr.attributes._cssText,
+               Vr = Wr.get(xr.id);
+             "string" !== typeof rr || void 0 === Vr || or.has(Vr) || or.set(Vr, rr)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1200-L1201` → after: `L1204-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1204-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1204-L1252) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1200-L1201)

```diff
-       var us = ss[ws];
-       uw.call(ss, ws) && Xw(us, Gs) && (void 0 !== Gs || ws in ss) || (ss[ws] = Gs)
+       var mr;
+       if ("string" === typeof rr) {
+         if (!Wr) return rr;
+         const mr = function(rr) {
+           return rr.replace(MW, "$1-webkit-mask-clip: $3; $2")
+         }(rr);
+         return null === or.pointer ? mr : function(rr, Wr) {
+           return rr.replace(IW, (rr => rr.replace(vW, ((rr, or, mr) => {
+             const xr = or.toLowerCase(),
+               Vr = bW[Wr][xr];
+             if (void 0 === mr) return "none" === Vr ? eW : tW;
+             const Zr = mr.toLowerCase();
+             return GW[xr].includes(Zr) ? Zr === Vr ? tW : eW : rr
+           }))))
+         }(mr, or.pointer)
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1203-L1207` → after: `L1254-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1254-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1254-L1347) · [Before (L1203-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1203-L1207)

```diff
- 
-     function Sw(ss, ws) {
-       for (var Gs = ss.length; Gs--;)
-         if (Xw(ss[Gs][0], ws)) return Gs;
-       return -1
+     const TW = "brv-styles",
+       YW = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       sW = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class yW {
+       static create(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         if (!Wr.some((rr => rr.type === cr.d.FullSnapshot))) return null;
+         const Rr = function(rr, Wr) {
+           const or = {
+             sheets: HW(rr),
+             styleTextIds: cW(rr),
+             pointer: Wr
+           };
+           return rr.map((rr => {
+             if (rr.type !== cr.d.FullSnapshot && rr.type !== cr.d.IncrementalSnapshot) return rr;
+             const Wr = uW(rr.data, !1, or);
+             return Wr === rr.data ? rr : {
+ ... (78 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1209-L1293` → after: `L1349-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1349-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1349-L1391) · [Before (L1209-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1209-L1293)

```diff
- 
-     function tw(ss, ws, Gs, us, ns, xs, ls) {
-       var Hs;
-       if (us && (Hs = xs ? us(ss, ns, xs, ls) : us(ss)), void 0 !== Hs) return Hs;
-       if (!wG(ss)) return ss;
-       var Ts = Aw(ss);
-       if (Ts) {
-         if (Hs = function(ss) {
-             var ws = ss.length,
-               Gs = ss.constructor(ws);
-             ws && "string" == typeof ss[0] && uw.call(ss, "index") && (Gs.index = ss.index, Gs.input = ss.input);
-             return Gs
-           }(ss), !ws) return function(ss, ws) {
-           var Gs = -1,
-             us = ss.length;
-           ws || (ws = Array(us));
- ... (69 more removed lines; see GitHub link above)
+     const iW = {
+       width: 1280,
+       height: 720
+     };
+     class PW {
+       constructor(rr, Wr) {
+         this.root = rr, this.onViewportChanged = Wr, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", rr.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(rr)
+       }
+       setViewport(rr) {
+         var Wr;
+         null === rr || rr.width <= 0 || rr.height <= 0 || rr.width === (null === (Wr = this.viewport) || void 0 === Wr ? void 0 : Wr.width) && rr.height === this.viewport.height || (this.viewport = rr, this.element.style.width = `${rr.width}px`, this.element.style.height = `${rr. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (27 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1295-L1297` → after: `L1393-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1393-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1393-L1405) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1295-L1297)

```diff
-             var cs
-           }(ss, Ss, tw, ws)
-         }
+           }(rr)) && void 0 !== Wr ? Wr : []
+         })))
+       }
+       get(rr) {
+         return this.urls.get(rr)
+       }
+       update(rr, Wr, or) {
+         this.urls.request(function(rr, Wr, or, mr) {
+           return rr.filter((rr => rr.endMs > Wr && rr.startMs < Wr + or && mr(rr.sequence))).map((rr => rr.sequence))
+         }(rr, Wr, 12e4 * Math.max(1, or), (rr => this.urls.needs(rr))))
+       }
+       destroy() {
+         this.urls.destroy()
```

#### 64. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1317-L1320` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1408-L1424) · [Before (L1317-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1317-L1320)

```diff
- 
-     function Rw(ss) {
-       return !(!wG(ss) || (ws = ss, ww && ww in ws)) && (sG(ss) || as(ss) ? Ew : Hs).test(Nw(ss));
-       var ws
+     async function ro(rr, Wr, or) {
+       const mr = [];
+       let xr = rr.length,
+         Vr = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, rr.length)
+       }, (() => (async () => {
+         for (; Vr < xr;) {
+           const dr = Vr++;
+           try {
+             mr[dr] = await Wr(rr[dr], or)
+           } catch (Zr) {
+             if (or.aborted) throw Zr;
+             console.warn(`Replay video part ${dr} failed to load; playing the parts before it.`, Zr), xr = Math.min(xr, dr)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1324-L1325` → after: `L1428-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1428-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1428-L1459) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1324-L1325)

```diff
-       var ws = new ss.constructor(ss.byteLength);
-       return new jw(ws).set(new jw(ss)), ws
+       const Wr = [];
+       let or = 0;
+       for (const Xr of rr) Wr.push(or), or += Xr.byteLength;
+       let mr = 0;
+       const xr = or => {
+           for (; Wr[mr] > or;) mr--;
+           for (; mr + 1 < Wr.length && Wr[mr + 1] <= or;) mr++;
+           return rr[mr][or - Wr[mr]]
+         },
+         Vr = rr => xr(rr) * 2 ** 24 + 65536 * xr(rr + 1) + 256 * xr(rr + 2) + xr(rr + 3);
+       let Zr = 0,
+         dr = !1,
+         Rr = !1,
+         gr = 0;
+       for (; Zr + 8 <= or;) {
+         const rr = String.fromCharCode(xr(Zr + 4), xr(Zr + 5), xr(Zr + 6), xr(Zr + 7));
+ ... (16 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1327-L1333` → after: `L1461-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1461-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1461-L1492) · [Before (L1327-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1327-L1333)

```diff
- 
-     function Vw(ss, ws, Gs, us) {
-       Gs || (Gs = {});
-       for (var ns = -1, cs = ws.length; ++ns < cs;) {
-         var Es = ws[ns],
-           Ks = us ? us(Gs[Es], ss[Es], Es, Gs, ss) : void 0;
-         hw(Gs, Es, void 0 === Ks ? ss[Es] : Ks)
+     class mo {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oo,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = rr, this.capacity = Wr, this.blobs = new Map
+       }
+       get(rr, Wr) {
+         const or = xo(rr, Wr),
+           mr = this.blobs.get(or);
+         return void 0 === mr ? null : (this.remember(or, mr), mr)
+       }
+       async load(rr, Wr, or) {
+         const mr = await ro(Wr, this.fetchPart, or),
+           xr = function(rr) {
+             const Wr = rr.map((rr => new Uint8Array(rr))),
+               or = Wo(Wr);
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1347-L1428` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1497) · [Before (L1347-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1347-L1428)

```diff
-       var Gs = function(ss, ws) {
-         return null == ss ? void 0 : ss[ws]
-       }(ss, ws);
-       return Rw(Gs) ? Gs : void 0
-     }
-     Iw.prototype.clear = function() {
-       this.__data__ = mw ? mw(null) : {}
-     }, Iw.prototype.delete = function(ss) {
-       return this.has(ss) && delete this.__data__[ss]
-     }, Iw.prototype.get = function(ss) {
-       var ws = this.__data__;
-       if (mw) {
-         var Gs = ws[ss];
-         return Gs === us ? void 0 : Gs
-       }
-       return uw.call(ws, ss) ? ws[ss] : void 0
- ... (66 more removed lines; see GitHub link above)
+       return `${rr}/${Wr}`
```

#### 68. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1432-L1440` → after: `L1501-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1501-L1510) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1432-L1440)

```diff
-       if (null != ss) {
-         try {
-           return Gw.call(ss)
-         } catch (ws) {}
-         try {
-           return ss + ""
-         } catch (ws) {}
-       }
-       return ""
+       const Wr = function(rr) {
+         return rr.map(((Wr, or) => {
+           const mr = rr[or + 1];
+           return void 0 === mr ? Wr.endMs : Math.min(Wr.endMs, mr.startMs)
+         }))
+       }(rr);
+       return rr.map(((rr, or) => ({
+         ...rr,
+         endMs: Wr[or]
+       }))).filter((rr => rr.endMs > rr.startMs))
```

#### 69. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1444-L1459` → after: `L1514-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1514-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1514-L1523) · [Before (L1444-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1444-L1459)

```diff
-       return ss === ws || ss !== ss && ws !== ws
-     }(kw && Yw(new kw(new ArrayBuffer(1))) != ms || Qw && Yw(new Qw) != Zs || Mw && Yw(Mw.resolve()) != xs || lw && Yw(new lw) != ks || Cw && Yw(new Cw) != ls) && (Yw = function(ss) {
-       var ws = nw.call(ss),
-         Gs = ws == Ps ? ss.constructor : void 0,
-         us = Gs ? Nw(Gs) : void 0;
-       if (us) switch (us) {
-         case gw:
-           return ms;
-         case rw:
-           return Zs;
-         case Dw:
-           return xs;
-         case yw:
-           return ks;
-         case Fw:
-           return ls
+       let or = 0,
+         mr = rr.length - 1;
+       for (; or <= mr;) {
+         const xr = or + mr >> 1,
+           Vr = rr[xr];
+         if (Wr < Vr.startMs) mr = xr - 1;
+         else {
+           if (!(Wr >= Vr.endMs)) return Vr;
+           or = xr + 1
+         }
```

#### 70. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1461-L1468` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1525) · [Before (L1461-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1461-L1468)

```diff
-       return ws
-     });
-     var Aw = Array.isArray;
- 
-     function dw(ss) {
-       return null != ss && function(ss) {
-         return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= ns
-       }(ss.length) && !sG(ss)
+       return null
```

#### 71. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1474-L1476` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1528-L1529) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1474-L1476)

```diff
-     function sG(ss) {
-       var ws = wG(ss) ? nw.call(ss) : "";
-       return ws == bs || ws == os
+     function Ro(rr, Wr) {
+       return (Wr - rr.startMs) / 1e3
```

#### 72. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1480-L1481` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1533) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1480-L1481)

```diff
-       var ws = typeof ss;
-       return !!ss && ("object" == ws || "function" == ws)
+       return Math.max(.4, .1 * rr)
```

#### 73. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1485-L1493` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1537) · [Before (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1485-L1493)

```diff
-       return dw(ss) ? Tw(ss) : function(ss) {
-         if (!fw(ss)) return qw(ss);
-         var ws = [];
-         for (var Gs in Object(ss)) uw.call(ss, Gs) && "constructor" != Gs && ws.push(Gs);
-         return ws
-       }(ss)
-     }
-     ss.exports = function(ss) {
-       return tw(ss, !0, !0)
+       return Math.max(.0625, Math.min(16, rr))
```

#### 74. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1495-L1503` → after: `L1539-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1539-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1539-L1559) · [Before (L1495-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1495-L1503)

```diff
-   },
-   42407: ss => {
-     function ws(ss, ws, Gs) {
-       for (var us = ss.length, ns = -1 / 0, cs = 1 / 0, Es = 0; Es < us; Es++) {
-         var Ks = (Gs[0][Es] - ss[Es]) / ws[Es],
-           bs = (Gs[1][Es] - ss[Es]) / ws[Es];
-         if (Ks > bs) {
-           var os = Ks;
-           Ks = bs, bs = os
+     class no {
+       constructor(rr, Wr, or, mr, xr, Vr, Zr) {
+         this.still = Wr, this.clock = or, this.frameDurationS = mr, this.wallNowMs = xr, this.onLoadFailed = Zr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new mo, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Vo(rr), this.segmentUrls = new jW(Vr), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(rr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1508-L1515` → after: `L1562-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1562-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1562-L1590) · [Before (L1508-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1508-L1515)

```diff
-       return ns > cs ? 1 / 0 : ns
-     }
-     ss.exports = function(ss, Gs, us, ns) {
-       var cs = ws(Gs, us, ns);
-       if (cs === 1 / 0) ss = null;
-       else {
-         ss = ss || [];
-         for (var Es = 0; Es < Gs.length; Es++) ss[Es] = Gs[Es] + us[Es] * cs
+       failedAt(rr) {
+         const Wr = Zo(this.segments, rr);
+         return null !== Wr && this.failed.has(Wr.sequence)
+       }
+       replaceSegments(rr, Wr) {
+         for (const or of this.slots.values()) this.release(or);
+         this.slots.clear(), this.failed.clear(), this.segments = Vo(rr), this.segmentUrls.reset(this.segments), this.still = Wr
+       }
+       update(rr) {
+         var Wr, or;
+         this.segmentUrls.update(this.segments, rr, this.clock.speed);
+         const mr = Zo(this.segments, rr),
+           xr = function(rr, Wr) {
+             const or = rr.find((rr => rr.startMs > Wr));
+             return void 0 === or ? null : or.startMs - Wr <= ("parts" in or ? 15e3 : 8e3) ? or : null
+           }(this.segments, rr);
+ ... (13 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1517-L1526` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1592-L1606) · [Before (L1517-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1517-L1526)

```diff
-       return ss
-     }, ss.exports.oU = ws
-   },
-   41710: (ss, ws, Gs) => {
-     var us = Gs(41718);
- 
-     function ns(ss) {
-       for (var ws, Gs, ns = 0, cs = ss.length, Es = 0; Es < ss.length;) {
-         for (ws = ss[Es], Gs = 0; Es < cs && ss[Es] === ws;) ++Es, ++Gs;
-         ns += us.log2(Gs) / 7 | 0, ns += us.log2(ws >>> 0) / 7 | 0, ns += 2
+       getSyncStats() {
+         const {
+           frames: rr,
+           sumAbsDriftMs: Wr,
+           maxAbsDriftMs: or,
+           withinOneFrame: mr,
+           seeks: xr
+         } = this.stats;
+         return {
+           frames: rr,
+           meanAbsDriftMs: 0 === rr ? 0 : Wr / rr,
+           maxAbsDriftMs: or,
+           withinOneFrame: 0 === rr ? 1 : mr / rr,
+           seeks: xr
+         }
```

#### 77. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1528-L1538` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1608-L1615) · [Before (L1528-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1528-L1538)

```diff
-       return ns
-     }
-     ws.size = ns, ws.encode = function(ss, ws) {
-       ws || (ws = new Uint8Array(ns(ss)));
-       for (var Gs, us, cs = 0, Es = ws.length, Ks = 0; Ks < ss.length;) {
-         for (Gs = ss[Ks], us = 0; Ks < ss.length && ss[Ks] === Gs;) ++Ks, ++us;
-         for (; cs < Es && us >= 128;) ws[cs++] = 128 + (127 & us), us >>>= 7;
-         if (cs >= Es) throw new Error("RLE buffer overflow");
-         for (ws[cs++] = us, Gs >>>= 0; cs < Es && Gs >= 128;) ws[cs++] = 128 + (127 & Gs), Gs >>>= 7;
-         if (cs >= Es) throw new Error("RLE buffer overflow");
-         ws[cs++] = Gs
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 78. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1540-L1548` → after: `L1617-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1617-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1617-L1756) · [Before (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1540-L1548)

```diff
-       return ws
-     }, ws.decode = function(ss, ws) {
-       for (var Gs, us, ns, cs, Es = ws.length, Ks = ss.length, bs = 0, os = 0; os < Ks;) {
-         for (Gs = 0, us = 0; os < Ks && ss[os] >= 128;) Gs += (127 & ss[os++]) << us, us += 7;
-         if (Gs += ss[os++] << us, os >= Ks) throw new Error("RLE buffer underrun");
-         if (bs + Gs > Es) throw new Error("Chunk buffer overflow");
-         for (ns = 0, us = 0; os < Ks && ss[os] >= 128;) ns += (127 & ss[os++]) << us, us += 7;
-         if (os >= Ks) throw new Error("RLE buffer underrun");
-         for (ns += ss[os++] << us, cs = 0; cs < Gs; ++cs) ws[bs++] = ns
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const rr of this.slots.values()) this.release(rr);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(rr, Wr) {
+         const {
+           video: or
+         } = rr;
+         if (or.seeking) return;
+         const {
+           playing: mr,
+           speed: xr
+         } = this.clock, Vr = mr && xr < 16, Zr = function(rr) {
+ ... (124 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1552-L1619` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1759-L1760) · [Before (L1552-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1552-L1619)

```diff
-   },
-   41718: (ss, ws) => {
-     function Gs(ss) {
-       var ws = 32;
-       return (ss &= -ss) && ws--, 65535 & ss && (ws -= 16), 16711935 & ss && (ws -= 8), 252645135 & ss && (ws -= 4), 858993459 & ss && (ws -= 2), 1431655765 & ss && (ws -= 1), ws
-     }
-     ws.INT_BITS = 32, ws.INT_MAX = 2147483647, ws.INT_MIN = -1 << 31, ws.sign = function(ss) {
-       return (ss > 0) - (ss < 0)
-     }, ws.abs = function(ss) {
-       var ws = ss >> 31;
-       return (ss ^ ws) - ws
-     }, ws.min = function(ss, ws) {
-       return ws ^ (ss ^ ws) & -(ss < ws)
-     }, ws.max = function(ss, ws) {
-       return ss ^ (ss ^ ws) & -(ss < ws)
-     }, ws.isPow2 = function(ss) {
- ... (52 more removed lines; see GitHub link above)
+     const So = 1 / 30,
+       Eo = ["#noa-canvas", "#noa-container"];
```

#### 80. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1621-L1624` → after: `L1762-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1762-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1762-L1815) · [Before (L1621-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1621-L1624)

```diff
-       static GetPlanes(ss) {
-         const ws = [];
-         for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
-         return ns.GetPlanesToRef(ss, ws), ws
+       constructor(rr, Wr) {
+         var or, mr, xr, Vr, Zr, dr, Rr, gr;
+         let Xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.yn);
+           const rr = performance.now();
+           this.applySkips();
+           const Wr = this.clock.timeMs();
+           this.annotations.update(Wr, this.clock.speed), this.videoLayer.update(Wr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Wr)) : this.domLayer.update(Wr, this.clock.playing, rr);
+           const or = this.getState();
+           (null === this.lastState || function(rr, Wr) {
+             return Object.keys(rr).some((or => "positionMs" === or ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Wr.positionMs / 1e3) : rr[or] !== Wr[or]))
+           }(or, this.lastState)) && this.emitState(or)
+         };
+         const nr = () => performance.now();
+         this.lowFps = null !== (or = Xr.lowFps) && void 0 !== or ? or : 25;
+ ... (38 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1626-L1628` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1817-L1828) · [Before (L1626-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1626-L1628)

```diff
-       static GetNearPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
+       getState() {
+         const rr = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(rr),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(rr),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 82. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1630-L1632` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1830-L1831) · [Before (L1630-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1630-L1632)

```diff
-       static GetFarPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 83. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1634-L1636` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1833-L1834) · [Before (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1634-L1636)

```diff
-       static GetLeftPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 84. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1638-L1640` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1836-L1837) · [Before (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1638-L1640)

```diff
-       static GetRightPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 85. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1642-L1644` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1839-L1840) · [Before (L1642-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1642-L1644)

```diff
-       static GetTopPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 86. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1646-L1648` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1842-L1843) · [Before (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1646-L1648)

```diff
-       static GetBottomPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 87. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1650-L1651` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1845-L1846) · [Before (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1650-L1651)

```diff
-       static GetPlanesToRef(ss, ws) {
-         ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 88. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1653-L1656` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1848-L1849) · [Before (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1653-L1656)

```diff
-       static IsPointInFrustum(ss, ws) {
-         for (let Gs = 0; Gs < 6; Gs++)
-           if (ws[Gs].dotCoordinate(ss) < 0) return !1;
-         return !0
+       seekToPosition(rr) {
+         this.seekToTime(this.timeline.toTime(rr))
```

#### 89. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1658-L1667` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1851-L1852) · [Before (L1658-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1658-L1667)

```diff
-     }
-   },
-   41747: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => ns
-     });
-     var us = Gs(41092);
-     class ns {
-       constructor(ss, ws, Gs, ns) {
-         this.normal = new us.o(ss, ws, Gs), this.d = ns
+       seekBy(rr) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
```

#### 90. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1669-L1670` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1854-L1855) · [Before (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1669-L1670)

```diff
-       MJs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       stepFrame(rr) {
+         this.clock.pause(), this.seekBy(rr * So * 1e3)
```

#### 91. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1672-L1673` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1857-L1859) · [Before (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1672-L1673)

```diff
-       clone() {
-         return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
+       setSpeed(rr) {
+         var Wr;
+         this.clock.setSpeed(rr), null === (Wr = this.domLayer) || void 0 === Wr || Wr.setSpeed(rr), this.emit()
```

#### 92. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1675-L1676` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1861-L1862) · [Before (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1675-L1676)

```diff
-       getClassName() {
-         return "Plane"
+       setSkipInactive(rr) {
+         this.skipInactive = rr, this.emit()
```

#### 93. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1678-L1680` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1864-L1867) · [Before (L1678-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1678-L1680)

```diff
-       getHashCode() {
-         let ss = this.normal.getHashCode();
-         return ss = 397 * ss ^ this.d, ss
+       goToChapter(rr) {
+         const Wr = this.clock.timeMs(),
+           or = 1 === rr ? this.chapters.find((rr => rr.startMs > Wr + 500)) : this.chapters.findLast((rr => rr.startMs < Wr - 2e3));
+         void 0 !== or && this.seekToTime(or.startMs)
```

#### 94. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1682-L1764` → after: `L1869-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1869-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1869-L1874) · [Before (L1682-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1682-L1764)

```diff
-       normalize() {
-         const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let ws = 0;
-         return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
-       }
-       transform(ss) {
-         const ws = ns._TmpMatrix;
-         ss.invertToRef(ws);
-         const Gs = ws.m,
-           us = this.normal.x,
-           cs = this.normal.y,
-           Es = this.normal.z,
-           Ks = this.d,
-           bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
-           os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
-           Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
- ... (67 more removed lines; see GitHub link above)
+       destroy() {
+         var rr;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       }
+       getNotice(rr) {
+         return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
```

#### 95. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1766-L1767` → after: `L1876-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1876-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1876-L1884) · [Before (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1766-L1767)

```diff
-       toGlobal(ss, ws) {
-         return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
+       applySkips() {
+         var rr;
+         if (!this.clock.playing) return;
+         const Wr = this.clock.timeMs(),
+           or = this.timeline.nextPlayableTime(Wr);
+         if (null === or) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const mr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => or >= rr.startMs && or < rr.endMs - 500)) : void 0,
+           xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.endMs) && void 0 !== rr ? rr : or;
+         xr !== Wr && this.seekToTime(xr)
```

#### 96. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1769-L1770` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1886-L1887) · [Before (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1769-L1770)

```diff
-       toGlobalToRef(ss, ws, Gs) {
-         return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
+       seekToTime(rr) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, rr))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
```

#### 97. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1772-L1773` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1889-L1891) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1772-L1773)

```diff
-       clone() {
-         return new us(this.x, this.y, this.width, this.height)
+       syncDom() {
+         var rr;
+         null === (rr = this.domLayer) || void 0 === rr || rr.sync(this.clock.timeMs(), this.clock.playing)
```

#### 98. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1776-L1781` → after: `L2107-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2107-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L2107-L2111) · [Before (L1776-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1776-L1781)

```diff
-   },
-   41901: (ss, ws, Gs) => {
-     function us() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const ws = 16 * Math.random() | 0;
-         return ("x" === ss ? ws : 3 & ws | 8).toString(16)
+ 
+     function Co(rr) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
+         console.warn("Couldn't toggle fullscreen.", rr)
```

#### 99. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1784-L1786` → after: `L2114-L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2114-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L2114-L2708) · [Before (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1784-L1786)

```diff
-     Gs.d(ws, {
-       e: () => us
-     })
+ 
+     function Ao(rr) {
+       let {
+         data: Wr,
+         className: or,
+         autoPlay: xr = !1,
+         options: Vr,
+         labels: Zr = Lo,
+         onController: dr
+       } = rr;
+       const Rr = (0, mr.useRef)(null),
+         gr = (0, mr.useRef)(null),
+         Xr = (0, mr.useRef)(Vr);
+       Xr.current = Vr;
+       const nr = (0, mr.useRef)(xr);
+       nr.current = xr;
+ ... (579 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302, 307, 311];
+ export const ids = [302];
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   44759: (ss, ws, Gs) => {
+   41862: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L8-L10) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L7)

```diff
-       g: () => Ks
+       e: () => kZ,
+       g: () => hZ,
+       k: () => SR
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L11` → after: `L12-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L12-L39) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L9-L11)

```diff
-     var us = Gs(42727),
-       ns = Gs(44535),
-       cs = Gs(44732),
+     var mr, xr = Object.defineProperty,
+       Vr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? xr(rr, Wr, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: or
+       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
+       Zr = Object.defineProperty,
+       dr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? Zr(rr, Wr, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: or
+       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
+       Rr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(Rr || {});
+     const gr = {
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L9968-L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9968-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L9968-L9970) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L15)

```diff
-         this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
+         Vr(this, "mediaMap", new Map), Vr(this, "warn"), Vr(this, "service"), Vr(this, "speedService"), Vr(this, "emitter"), Vr(this, "getCurrentTime"), Vr(this, "metadataCallbackMap", new Map), this.warn = rr.warn, this.service = rr.service, this.speedService = rr.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L17-L19` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L9972-L9978) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L17-L19)

```diff
-       add(ss) {
-         const ws = ss.getSimpleName();
-         this.attached[ws] ? us.c.Warn("camera input of type " + ws + " already exists on camera") : (this.attached[ws] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(t … [truncated]
+       syncAllMediaElements() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((Wr, or) => {
+           this.syncTargetWithState(or), rr.pause && or.pause()
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L21-L25` → after: `L9980-L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L9980-L9981) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L21-L25)

```diff
-       remove(ss) {
-         for (const ws in this.attached) {
-           const Gs = this.attached[ws];
-           if (Gs === ss) return Gs.detachControl(), Gs.camera = null, delete this.attached[ws], void this.rebuildInputCheck()
-         }
+       start() {
+         this.syncAllMediaElements()
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L27-L31` → after: `L9983-L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L9983-L9986) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L27-L31)

```diff
-       removeByType(ss) {
-         for (const ws in this.attached) {
-           const Gs = this.attached[ws];
-           Gs.getClassName() === ss && (Gs.detachControl(), Gs.camera = null, delete this.attached[ws], this.rebuildInputCheck())
-         }
+       pause() {
+         this.syncAllMediaElements({
+           pause: !0
+         })
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L37` → after: `L9988-L10000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9988-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L9988-L10000) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L33-L37)

```diff
-       _addCheckInputs(ss) {
-         const ws = this.checkInputs;
-         return () => {
-           ws(), ss()
-         }
+       seekTo(rr) {
+         let {
+           time: Wr,
+           target: or,
+           mediaState: mr
+         } = rr;
+         if (mr.isPlaying) {
+           const rr = (Wr - mr.lastInteractionTimeOffset) / 1e3 * mr.playbackRate,
+             xr = "duration" in or && or.duration;
+           if (Number.isNaN(xr)) return void this.waitForMetadata(or);
+           let Vr = mr.currentTimeAtLastInteraction + rr;
+           or.loop && !1 !== xr && (Vr %= xr), or.currentTime = Vr
+         } else or.pause(), or.currentTime = mr.currentTimeAtLastInteraction
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L39-L40` → after: `L10002-L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10002-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10002-L10016) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L39-L40)

```diff
-       attachInput(ss) {
-         this.attachedToElement && ss.attachControl(this.noPreventDefault)
+       waitForMetadata(rr) {
+         if (this.metadataCallbackMap.has(rr)) return;
+         if (!("addEventListener" in rr)) return;
+         const Wr = () => {
+           this.metadataCallbackMap.delete(rr);
+           const Wr = this.mediaMap.get(rr);
+           Wr && this.seekTo({
+             time: this.getCurrentTime(),
+             target: rr,
+             mediaState: Wr
+           })
+         };
+         this.metadataCallbackMap.set(rr, Wr), rr.addEventListener("loadedmetadata", Wr, {
+           once: !0
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L42-L46` → after: `L10018-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10018-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10018-L10040) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L42-L46)

```diff
-       attachElement() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           ss = !cs.e.ForceAttachControlToAlwaysPreventDefault && ss, this.attachedToElement = !0, this.noPreventDefault = ss;
-           for (const ws in this.attached) this.attached[ws].attachControl(ss)
+       getMediaStateFromMutation(rr) {
+         let {
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         } = rr;
+         const xr = this.mediaMap.get(Wr),
+           {
+             type: Vr,
+             playbackRate: Zr,
+             currentTime: dr,
+             muted: Rr,
+             volume: gr,
+             loop: Xr
+           } = mr;
+         return {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L49-L58` → after: `L10043-L10059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10043-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10043-L10059) · [Before (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L49-L58)

```diff
-       detachElement() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const ws in this.attached) this.attached[ws].detachControl(), ss && (this.attached[ws].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const ss in this.attached) {
-           const ws = this.attached[ss];
-           ws.checkInputs && (this.checkInputs = this._addCheckInputs(ws.checkInputs.bind(ws)))
+       syncTargetWithState(rr) {
+         const Wr = this.mediaMap.get(rr);
+         if (!Wr) return;
+         const {
+           muted: or,
+           loop: mr,
+           volume: xr,
+           isPlaying: Vr
+         } = Wr, Zr = this.service.state.matches("paused"), dr = Wr.playbackRate * this.speedService.state.context.timer.speed;
+         try {
+           this.seekTo({
+             time: this.getCurrentTime(),
+             target: rr,
+             mediaState: Wr
+           }), rr.volume !== xr && (rr.volume = xr), rr.muted = or, rr.loop = mr, rr.playbackRate !== dr && (rr.playbackRate = dr), Vr && !Zr ? rr.play() : rr.pause()
+         } catch (Rr) {
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L61-L62` → after: `L10062-L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10062-L10088) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       addMediaElements(rr, Wr, or) {
+         if (!["AUDIO", "VIDEO"].includes(rr.nodeName)) return;
+         const mr = rr,
+           xr = or.getMeta(mr);
+         if (!xr || !("attributes" in xr)) return;
+         const Vr = this.service.state.matches("paused"),
+           Zr = xr.attributes;
+         let dr = !1;
+         dr = Zr.rr_mediaState ? "played" === Zr.rr_mediaState : null !== mr.getAttribute("autoplay"), dr && Vr && mr.pause();
+         let Rr = 1;
+         "number" === typeof Zr.rr_mediaPlaybackRate && (Rr = Zr.rr_mediaPlaybackRate);
+         let gr = !1;
+         gr = "boolean" === typeof Zr.rr_mediaMuted ? Zr.rr_mediaMuted : null !== mr.getAttribute("muted");
+         let Xr = !1;
+         Xr = "boolean" === typeof Zr.rr_mediaLoop ? Zr.rr_mediaLoop : null !== mr.getAttribute("loop");
+         let nr = 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L64-L71` → after: `L10090-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10090-L10100) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L64-L71)

```diff
-       serialize(ss) {
-         const ws = {};
-         for (const Gs in this.attached) {
-           const ss = this.attached[Gs],
-             us = ns.b.Serialize(ss);
-           ws[ss.getClassName()] = us
-         }
-         ss.inputsmgr = ws
+       mediaMutation(rr) {
+         let {
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         } = rr;
+         this.mediaMap.set(Wr, this.getMediaStateFromMutation({
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         })), this.syncTargetWithState(Wr)
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L73-L92` → after: `L10102-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10102-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10102-L10106) · [Before (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L73-L92)

```diff
-       parse(ss) {
-         const ws = ss.inputsmgr;
-         if (ws) {
-           this.clear();
-           for (const ss in ws) {
-             const Gs = Es[ss];
-             if (Gs) {
-               const us = ws[ss],
-                 cs = ns.b.Parse((() => new Gs), us, null);
-               this.add(cs)
-             }
-           }
-         } else
-           for (const Gs in this.attached) {
-             const ws = Es[this.attached[Gs].getClassName()];
-             if (ws) {
- ... (4 more removed lines; see GitHub link above)
+       isSupportedMediaElement(rr) {
+         return ["AUDIO", "VIDEO"].includes(rr.nodeName)
+       }
+       reset() {
+         this.mediaMap.clear()
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L95-L147` → after: `L10109-L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10109-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10109-L10143) · [Before (L95-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L95-L147)

```diff
-   },
-   44764: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us.d
-     });
-     var us = Gs(44767);
-     (0, us.e)()
-   },
-   44767: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Zs,
-       e: () => Ps
-     });
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
- ... (37 more removed lines; see GitHub link above)
+ 
+     function ZR(rr, Wr) {
+       if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
+       const or = rr,
+         mr = or.open,
+         xr = mr && or.matches("dialog:modal"),
+         Vr = or.getAttribute("rr_open_mode"),
+         Zr = "string" === typeof(null == Wr ? void 0 : Wr.attributes.open) || "string" === typeof or.getAttribute("open"),
+         dr = "modal" === Vr;
+       mr && !(xr && "non-modal" === Vr || !xr && dr) || (or.isConnected ? (mr && or.close(), Zr && (dr ? or.showModal() : or.show())) : console.warn("dialog is not attached to the dom", or))
+     }
+ 
+     function dR(rr, Wr) {
+       if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
+       const or = rr;
+       or.isConnected ? null === Wr.attributes.open && (or.removeAttribute("open"), or.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", or)
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L149-L150` → after: `L10145-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10145-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10145-L10311) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L149-L150)

```diff
-           getTypeID() {
-             return Ks.e.LIGHTTYPEID_HEMISPHERICLIGHT
+         }
+       },
+       gR = "[replayer]",
+       XR = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
+ 
+     function nR(rr) {
+       return rr.type == OZ.IncrementalSnapshot && (rr.data.source == kZ.TouchMove || rr.data.source == kZ.MouseInteraction && rr.data.type == hZ.TouchStart)
+     }
+     class SR {
+       constructor(rr, Wr) {
+         var or = this;
+ ... (151 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L152-L153` → after: `L10313-L10315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10313-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10313-L10315) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L152-L153)

```diff
-           prepareLightSpecificDefines(ss, ws) {
-             ss["HEMILIGHT" + ws] = !0
+           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
+             const [rr, Wr] = this.lastMouseDownEvent;
+             rr.dispatchEvent(Wr)
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L155-L166` → after: `L10317-L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10317-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10317-L10355) · [Before (L155-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L155-L166)

```diff
-         }, (() => {
-           const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
-           ws = [(0, ns.s)()], Gs = [(0, ns.L)()], (0, us.f)(null, null, ws, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: ss => "groundColor" in ss,
-               get: ss => ss.groundColor,
-               set: (ss, ws) => {
-                 ss.groundColor = ws
+           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
+         })), this.emitter.on(tZ.PlayBack, (() => {
+           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
+         }));
+         const xr = new cd([], {
+           speed: this.config.speed
+         });
+         this.service = Pd({
+           events: rr.map((rr => Wr && Wr.unpackFn ? Wr.unpackFn(rr) : rr)).sort(((rr, Wr) => rr.timestamp - Wr.timestamp)),
+           timer: xr,
+           timeOffset: 0,
+           baselineTime: 0,
+           lastPlayedEvent: null
+         }, {
+           getCastFn: this.getCastFn,
+           applyEventsSynchronously: this.applyEventsSynchronously,
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L169-L179` → after: `L10358-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10358-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10358-L10367) · [Before (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L169-L179)

```diff
-             metadata: cs
-           }, os, Zs), (0, us.f)(null, null, Gs, {
-             kind: "field",
-             name: "direction",
-             static: !1,
-             private: !1,
-             access: {
-               has: ss => "direction" in ss,
-               get: ss => ss.direction,
-               set: (ss, ws) => {
-                 ss.direction = ws
+             skipping: {
+               on: {
+                 BACK_TO_NORMAL: {
+                   target: "normal",
+                   actions: ["restoreSpeed"]
+                 },
+                 SET_SPEED: {
+                   target: "normal",
+                   actions: ["setSpeed"]
+                 }
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L182-L187` → after: `L10376-L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10376-L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10376-L10385) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L182-L187)

```diff
-             metadata: cs
-           }, Us, Ps), cs && Object.defineProperty(ss, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: cs
+             recordSpeed: Md({
+               normalSpeed: rr => rr.timer.speed
+             }),
+             restoreSpeed: rr => {
+               rr.timer.setSpeed(rr.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((rr => {
+           this.emitter.emit(tZ.StateChange, {
+             speed: rr
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L189-L218` → after: `L10387-L10411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10387-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10387-L10411) · [Before (L189-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L189-L218)

```diff
-         })(), ss
-       })(),
-       Us = !1;
- 
-     function Ps() {
-       Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
-     }
-   },
-   41189: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       Color3: () => us.d,
-       d: () => us.e
-     });
-     var us = Gs(41193);
-     (0, us.i)()
-   },
- ... (14 more removed lines; see GitHub link above)
+         })), this.mediaManager = new VR({
+           warn: this.warn.bind(this),
+           service: this.service,
+           speedService: this.speedService,
+           emitter: this.emitter,
+           getCurrentTime: this.getCurrentTime.bind(this)
+         });
+         const Zr = this.service.state.context.events.find((rr => rr.type === OZ.Meta)),
+           dr = this.service.state.context.events.find((rr => rr.type === OZ.FullSnapshot));
+         if (Zr) {
+           const {
+             width: rr,
+             height: Wr
+           } = Zr.data;
+           setTimeout((() => {
+             this.emitter.emit(tZ.Resize, {
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L222` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10413-L10414) · [Before (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L220-L222)

```diff
-       static GetFarPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
+       get timer() {
+         return this.service.state.context.timer
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L224-L226` → after: `L10416-L10417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10416-L10417) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L224-L226)

```diff
-       static GetLeftPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
+       on(rr, Wr) {
+         return this.emitter.on(rr, Wr), this
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L228-L230` → after: `L10419-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10419-L10420) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L228-L230)

```diff
-       static GetRightPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
+       off(rr, Wr) {
+         return this.emitter.off(rr, Wr), this
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L232-L234` → after: `L10422-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10422-L10430) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L232-L234)

```diff
-       static GetTopPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
+       setConfig(rr) {
+         Object.keys(rr).forEach((Wr => {
+           rr[Wr], this.config[Wr] = rr[Wr]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof rr.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: rr.speed
+           }
+         }), "undefined" !== typeof rr.mouseTail && (!1 === rr.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L236-L238` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10432-L10439) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
+       getMetaData() {
+         const rr = this.service.state.context.events[0],
+           Wr = this.service.state.context.events[this.service.state.context.events.length - 1];
+         return {
+           startTime: rr.timestamp,
+           endTime: Wr.timestamp,
+           totalTime: Wr.timestamp - rr.timestamp
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L240-L241` → after: `L10441-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10441-L10442) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L240-L241)

```diff
-       static GetPlanesToRef(ss, ws) {
-         ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L243-L246` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10444-L10449) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L243-L246)

```diff
-       static IsPointInFrustum(ss, ws) {
-         for (let Gs = 0; Gs < 6; Gs++)
-           if (ws[Gs].dotCoordinate(ss) < 0) return !1;
-         return !0
+       getTimeOffset() {
+         const {
+           baselineTime: rr,
+           events: Wr
+         } = this.service.state.context;
+         return rr - Wr[0].timestamp
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L248-L257` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10451-L10452) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L248-L257)

```diff
-     }
-   },
-   41747: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => ns
-     });
-     var us = Gs(41092);
-     class ns {
-       constructor(ss, ws, Gs, ns) {
-         this.normal = new us.o(ss, ws, Gs), this.d = ns
+       getMirror() {
+         return this.mirror
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L259-L260` → after: `L10454-L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10454-L10464) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L259-L260)

```diff
-       MJs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       play() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         var Wr, or;
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: rr
+           }
+         }), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.remove("rrweb-paused"), this.emitter.emit(tZ.Start)
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L262-L263` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10466-L10472) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L262-L263)

```diff
-       clone() {
-         return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
+       pause(rr) {
+         var Wr, or;
+         void 0 === rr && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof rr && (this.play(rr), this.service.send({
+           type: "PAUSE"
+         })), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.add("rrweb-paused"), this.emitter.emit(tZ.Pause)
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L265-L266` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10474-L10476) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L265-L266)

```diff
-       getClassName() {
-         return "Plane"
+       resume() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(rr), this.emitter.emit(tZ.Resume)
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L268-L270` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10478-L10479) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L268-L270)

```diff
-       getHashCode() {
-         let ss = this.normal.getHashCode();
-         return ss = 397 * ss ^ this.d, ss
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(tZ.Destroy)
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L272-L306` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10481-L10487) · [Before (L272-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L272-L306)

```diff
-       normalize() {
-         const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let ws = 0;
-         return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
-       }
-       transform(ss) {
-         const ws = ns._TmpMatrix;
-         ss.invertToRef(ws);
-         const Gs = ws.m,
-           us = this.normal.x,
-           cs = this.normal.y,
-           Es = this.normal.z,
-           Ks = this.d,
-           bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
-           os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
-           Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
- ... (19 more removed lines; see GitHub link above)
+       startLive(rr) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: rr
+           }
+         })
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L308-L309` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10489-L10496) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L308-L309)

```diff
-       isFrontFacingTo(ss, ws) {
-         return us.o.Dot(this.normal, ss) <= ws
+       addEvent(rr) {
+         const Wr = this.config.unpackFn ? this.config.unpackFn(rr) : rr;
+         nR(Wr) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: Wr
+           }
+         })))
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L311-L312` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10498-L10499) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L311-L312)

```diff
-       signedDistanceTo(ss) {
-         return us.o.Dot(ss, this.normal) + this.d
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L314-L315` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10501-L10502) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L314-L315)

```diff
-       static FromArray(ss) {
-         return new ns(ss[0], ss[1], ss[2], ss[3])
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L317-L319` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10504-L10505) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L317-L319)

```diff
-       static FromPoints(ss, ws, Gs) {
-         const us = new ns(0, 0, 0, 0);
-         return us.copyFromPoints(ss, ws, Gs), us
+       resetCache() {
+         this.cache = jo()
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L321-L323` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10507-L10519) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L321-L323)

```diff
-       static FromPositionAndNormal(ss, ws) {
-         const Gs = new ns(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(ss, ws, Gs)
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var Wr;
+           if (!rr.root.isConnected) throw new Error(rm);
+           const or = rr.root.ownerDocument.createElement("iframe");
+           for (const [xr, Vr] of Object.entries(rr.iframeAttributes || {})) "sandbox" !== xr && or.setAttribute(xr, Vr);
+           or.setAttribute("sandbox", "allow-same-origin"), rr.root.appendChild(or);
+           const mr = or.contentDocument;
+           if (!mr || !or.contentWindow) throw null == (Wr = or.parentNode) || Wr.removeChild(or), new Error(rm);
+           return Wm.add(mr), or
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (hd(this.iframe.contentWindow, this.iframe.contentDocument), NZ(this.iframe.contentWindow))
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L325-L326` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10521-L10555) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(ss, ws, Gs) {
-         return Gs.normal.iW(ws), Gs.normal.normalize(), Gs.d = -ss.dot(Gs.normal), Gs
+       rebuildFullSnapshot(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const or = [],
+           mr = new Set,
+           xr = (Wr, xr) => {
+             if ("DIALOG" === Wr.nodeName && mr.add(Wr), this.collectIframeAndAttachDocument(or, Wr), this.mediaManager.isSupportedMediaElement(Wr)) {
+               const {
+                 events: or
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(Wr, rr.timestamp - or[0].timestamp, this.mirror)
+             }
+             for (const rr of this.config.plugins || []) rr.onBuild && rr.onBuild(Wr, {
+               id: xr,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L328-L330` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10557-L10575) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(ss, ws, Gs) {
-         const ns = -(ws.x * ss.x + ws.y * ss.y + ws.z * ss.z);
-         return us.o.Dot(Gs, ws) + ns
+       insertStyleRules(rr, Wr) {
+         var or;
+         const mr = (xr = this.config.blockClass, [`.${xr} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var xr;
+         if (this.config.pauseAnimation && mr.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), mr.length)
+           if (this.usingVirtualDom) {
+             const or = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(or, vV(or, this.virtualDom.unserializedId)), rr.insertBefore(or, Wr), or.rules.push({
+               source: kZ.StyleSheetRule,
+               adds: mr.map(((rr, Wr) => ({
+                 rule: rr,
+                 index: Wr
+               })))
+             })
+           } else {
+             const xr = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L332-L354` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10577-L10610) · [Before (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L332-L354)

```diff
-     }
-     ns._TmpMatrix = us.d.Identity()
-   },
-   41090: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       Matrix: () => us.d,
-       Quaternion: () => us.g,
-       RegisterMathVector: () => us.j,
-       TmpVectors: () => us.l,
-       Vector2: () => us.m,
-       AP: () => us.o,
-       Vector4: () => us.s
-     });
-     var us = Gs(41092);
-     (0, us.j)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       attachDocumentToIframe(rr, Wr) {
+         const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           mr = [],
+           xr = new Set,
+           Vr = (rr, Vr) => {
+             "DIALOG" === rr.nodeName && xr.add(rr), this.collectIframeAndAttachDocument(mr, rr);
+             const Zr = or.getMeta(rr);
+             if ((null == Zr ? void 0 : Zr.type) === eZ.Element && "HTML" === (null == Zr ? void 0 : Zr.tagName.toUpperCase())) {
+               const {
+                 documentElement: rr,
+                 head: or
+               } = Wr.contentDocument;
+               this.insertStyleRules(rr, or)
+             }
+             if (!this.usingVirtualDom)
+               for (const Wr of this.config.plugins || []) Wr.onBuild && Wr.onBuild(rr, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L356-L357` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10612-L10619) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L356-L357)

```diff
-       toGlobal(ss, ws) {
-         return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
+       collectIframeAndAttachDocument(rr, Wr) {
+         if (DZ(Wr, this.mirror)) {
+           const or = this.newDocumentQueue.find((rr => rr.parentId === this.mirror.getId(Wr)));
+           or && rr.push({
+             mutationInQueue: or,
+             builtNode: Wr
+           })
+         }
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L359-L360` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10621-L10643) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L359-L360)

```diff
-       toGlobalToRef(ss, ws, Gs) {
-         return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
+       waitForStylesheetLoad() {
+         var rr;
+         const Wr = null == (rr = this.iframe.contentDocument) ? void 0 : rr.head;
+         if (Wr) {
+           const rr = new Set;
+           let or, mr = this.service.state;
+           const xr = () => {
+             mr = this.service.state
+           };
+           this.emitter.on(tZ.Start, xr), this.emitter.on(tZ.Pause, xr);
+           const Vr = () => {
+             this.emitter.off(tZ.Start, xr), this.emitter.off(tZ.Pause, xr)
+           };
+           Wr.querySelectorAll('link[rel="stylesheet"]').forEach((Wr => {
+             Wr.sheet || (rr.add(Wr), Wr.addEventListener("load", (() => {
+               rr.delete(Wr), 0 === rr.size && -1 !== or && (mr.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(tZ.LoadStylesheetEnd), or && clearTimeout(or), Vr())
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L362-L363` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10645-L10653) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L362-L363)

```diff
-       clone() {
-         return new us(this.x, this.y, this.width, this.height)
+       async preloadAllImages() {
+         const rr = [];
+         for (const Wr of this.service.state.context.events)
+           if (Wr.type === OZ.IncrementalSnapshot && Wr.data.source === kZ.CanvasMutation) {
+             rr.push(this.deserializeAndPreloadCanvasEvents(Wr.data, Wr));
+             ("commands" in Wr.data ? Wr.data.commands : [Wr.data]).forEach((rr => {
+               this.preloadImages(rr, Wr)
+             }))
+           } return Promise.all(rr)
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L365-L425` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10655-L10661) · [Before (L365-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L365-L425)

```diff
-     }
-   },
-   44905: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => os
-     });
-     var us = Gs(41092),
-       ns = Gs(41193),
-       cs = Gs(44907),
-       Es = Gs(44917),
-       Ks = Gs(44935);
- 
-     function bs(ss) {
-       let ws = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Gs = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         cs = [],
- ... (45 more removed lines; see GitHub link above)
+       preloadImages(rr, Wr) {
+         if ("drawImage" === rr.property && "string" === typeof rr.args[0] && !this.imageMap.has(Wr)) {
+           const rr = document.createElement("canvas"),
+             Wr = rr.getContext("2d"),
+             or = null == Wr ? void 0 : Wr.createImageData(rr.width, rr.height);
+           null == Wr || Wr.putImageData(or, 0, 0)
+         }
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L427-L480` → after: `L10663-L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10663-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10663-L10685) · [Before (L427-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L427-L480)

```diff
-       return Ds
-     }
- 
-     function os(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const us = new cs.d(ss, Gs);
-       ws.sideOrientation = cs.d._GetDefaultSideOrientation(ws.sideOrientation), us._originalBuilderSideOrientation = ws.sideOrientation;
-       return bs(ws).applyToMesh(us, ws.updatable), us
-     }
-     let Zs = !1;
-     Zs || (Zs = !0, Es.e.CreateBox = bs, cs.d.CreateBox = function(ss, ws) {
-       return os(ss, {
-         size: ws,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
- ... (38 more removed lines; see GitHub link above)
+       async deserializeAndPreloadCanvasEvents(rr, Wr) {
+         if (!this.canvasEventMap.has(Wr)) {
+           const or = {
+             isUnchanged: !0
+           };
+           if ("commands" in rr) {
+             const mr = await Promise.all(rr.commands.map((async rr => {
+               const Wr = await Promise.all(rr.args.map(WR(this.imageMap, null, or)));
+               return {
+                 ...rr,
+                 args: Wr
+               }
+             })));
+             !1 === or.isUnchanged && this.canvasEventMap.set(Wr, {
+               ...rr,
+               commands: mr
+ ... (7 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L523` → after: `L10689-L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10689-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10689-L10849) · [Before (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L485-L523)

```diff
-       const bs = new cs.e;
-       return bs.indices = ws, bs.positions = Gs, ns && (bs.colors = Es), bs
-     }
- 
-     function Zs(ss) {
-       const ws = ss.dashSize || 3,
-         Gs = ss.gapSize || 1,
-         ns = ss.dashNb || 200,
-         Es = ss.points,
-         Ks = [],
-         bs = [],
-         os = us.o.Zero();
-       let Zs, Us, Ps, xs = 0,
-         qs = 0;
-       for (Ps = 0; Ps < Es.length - 1; Ps++) Es[Ps + 1].subtractToRef(Es[Ps], os), xs += os.length();
-       const ks = xs / ns,
- ... (23 more removed lines; see GitHub link above)
+       applyIncremental(rr, Wr) {
+         var or, mr, xr;
+         const {
+           data: Vr
+         } = rr;
+         switch (Vr.source) {
+           case kZ.Mutation:
+             try {
+               this.applyMutation(Vr, Wr)
+             } catch (Zr) {
+               this.warn(`Exception in mutation ${Zr.message||Zr}`, Vr)
+             }
+             break;
+           case kZ.Drag:
+           case kZ.TouchMove:
+           case kZ.MouseMove:
+ ... (145 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L604-L609` → after: `L10852-L10874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10852-L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10852-L10874) · [Before (L604-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L604-L609)

```diff
-       constructor(ss) {
-         let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           us = arguments.length > 5 ? arguments[5] : void 0,
-           ns = arguments.length > 6 ? arguments[6] : void 0,
-           Ks = arguments.length > 7 ? arguments[7] : void 0;
-         super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ws, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = us, this.useVertexAlpha = ns, this.color = new  … [truncated]
+       applyMutation(rr, Wr) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && Wr && (this.usingVirtualDom = !0, eV(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const Rr in this.legacy_missingNodeRetryMap) try {
+             const rr = this.legacy_missingNodeRetryMap[Rr],
+               Wr = tV(rr.node, this.virtualDom, this.mirror);
+             Wr && (rr.node = Wr)
+           } catch (dr) {
+             this.warn(dr)
+           }
+         const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         rr.removes = rr.removes.filter((Wr => !!or.RH(Wr.id) || (this.warnNodeNotFound(rr, Wr.id), !1))), rr.removes.forEach((Wr => {
+           var mr;
+           const xr = or.RH(Wr.id);
+           if (!xr) return;
+           let Vr = or.RH(Wr.parentId);
+           if (!Vr) return this.warnNodeNotFound(rr, Wr.parentId);
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L611-L621` → after: `L10876-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10876-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10876-L10932) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L611-L621)

```diff
-           attributes: [Es.h.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? bs.defines.push("#define VERTEXALPHA") : bs.needAlphaBlending = !1, this.useVertexColor ? (bs.defines.push("#define VERTEXCOLOR"), bs.attributes.push(Es.h.ColorKind)) : (bs.uniforms.push("color"), this._color4 = new cs.e), Ks) this.material = Ks;
-         else {
-           this.RY().NP().isWebGPU && !Ps.ForceGLSL && (this._shaderLanguage = 1), bs.shaderLanguage = this._shaderLanguage, bs.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([Gs.e(710).then((() => Gs(58423))), Gs.e(716).then((() => Gs(58432)))]) : await Promise.all([Gs.e(692).then((() => Gs(58436))), Gs.e(698).then((() => Gs(58438)))])
+             ...this.legacy_missingNodeRetryMap
+           },
+           xr = [],
+           Vr = rr => {
+             var Wr, Vr;
+             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+             let Zr = or.RH(rr.parentId);
+             if (!Zr) return rr.node.type === eZ.Document ? this.newDocumentQueue.push(rr) : xr.push(rr);
+             rr.node.isShadow && (LZ(Zr) || Zr.attachShadow({
+               mode: "open"
+             }), Zr = Zr.shadowRoot);
+             let dr = null,
+               Rr = null;
+             if (rr.previousId && (dr = or.RH(rr.previousId)), rr.nextId && (Rr = or.RH(rr.nextId)), (rr => {
+                 let Wr = null;
+                 return rr.nextId && (Wr = or.RH(rr.nextId)), null !== rr.nextId && void 0 !== rr.nextId && -1 !== rr.nextId && !Wr
+ ... (41 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L623-L624` → after: `L10934-L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10934-L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L10934-L10948) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L623-L624)

```diff
-           const ss = new Zs.p("colorShader", this.RY(), "color", bs, !1);
-           ss.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ss)
+         rr.adds.forEach((rr => {
+           Vr(rr)
+         }));
+         const Zr = Date.now();
+         for (; xr.length;) {
+           const rr = UZ(xr);
+           if (xr.length = 0, Date.now() - Zr > 500) {
+             this.warn("Timeout in the loop, please check the resolve tree data:", rr);
+             break
+           }
+           for (const Wr of rr) {
+             or.RH(Wr.value.parentId) ? zZ(Wr, (rr => {
+               Vr(rr)
+             })) : this.debug("Drop resolve tree since there is no parent for the root node.", Wr)
+           }
```

#### 53. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L627-L628` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11022-L11043) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L627-L628)

```diff
-       getClassName() {
-         return "LinesMesh"
+       applyScroll(rr, Wr) {
+         var or, mr;
+         const xr = this.mirror.RH(rr.id);
+         if (!xr) return this.debugNodeNotFound(rr, rr.id);
+         const Vr = this.mirror.getMeta(xr);
+         if (xr === this.iframe.contentDocument) null == (or = this.iframe.contentWindow) || or.scrollTo({
+           top: rr.y,
+           left: rr.x,
+           behavior: Wr ? "auto" : "smooth"
+         });
+         else if ((null == Vr ? void 0 : Vr.type) === eZ.Document) null == (mr = xr.defaultView) || mr.scrollTo({
+           top: rr.y,
+           left: rr.x,
+           behavior: Wr ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L630-L631` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11045-L11050) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L630-L631)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       applyInput(rr) {
+         const Wr = this.mirror.RH(rr.id);
+         if (!Wr) return this.debugNodeNotFound(rr, rr.id);
+         try {
+           Wr.checked = rr.isChecked, Wr.value = rr.text
+         } catch (or) {}
```

#### 55. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L633-L637` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11052-L11078) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L633-L637)

```diff
-       set material(ss) {
-         const ws = this.material;
-         if (ws === ss) return;
-         const Gs = ws && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(ss), Gs && ws?.dispose()
+       applySelection(rr) {
+         try {
+           const Wr = new Set,
+             or = rr.zS.map((rr => {
+               let {
+                 start: or,
+                 startOffset: mr,
+                 end: xr,
+                 endOffset: Vr
+               } = rr;
+               const Zr = this.mirror.RH(or),
+                 dr = this.mirror.RH(xr);
+               if (!Zr || !dr) return;
+               const Rr = new Range;
+               Rr.setStart(Zr, mr), Rr.setEnd(dr, Vr);
+               const gr = Zr.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L639-L640` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11080-L11083) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L639-L640)

```diff
-       _setInternalMaterial(ss) {
-         this._setMaterial(ss), this.material && (this.material.fillMode = os.b.LineListDrawMode, this.material.disableLighting = !0)
+       applyStyleSheetMutation(rr) {
+         var Wr;
+         let or = null;
+         rr.styleId ? or = this.styleMirror.getStyle(rr.styleId) : rr.id && (or = (null == (Wr = this.mirror.RH(rr.id)) ? void 0 : Wr.sheet) || null), or && (rr.source === kZ.StyleSheetRule ? this.applyStyleSheetRule(rr, or) : rr.source === kZ.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L642-L643` → after: `L11085-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11085-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11085-L11154) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L642-L643)

```diff
-       get checkCollisions() {
-         return !1
+       applyStyleSheetRule(rr, Wr) {
+         var or, mr, xr, Vr;
+         if (null == (or = rr.adds) || or.forEach((rr => {
+             let {
+               rule: or,
+               index: mr
+             } = rr;
+             try {
+               if (Array.isArray(mr)) {
+                 const {
+                   positions: rr,
+                   index: xr
+                 } = QZ(mr), Vr = lZ(Wr.cssRules, rr);
+                 null == Vr || Vr.insertRule(or, xr)
+               } else {
+                 const rr = void 0 === mr ? void 0 : Math.min(mr, Wr.cssRules.length);
+ ... (54 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L645-L649` → after: `L11156-L11161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11156-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11156-L11161) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L645-L649)

```diff
-       set checkCollisions(ss) {}
-       _bind(ss, ws) {
-         if (!this._geometry) return this;
-         const Gs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ws, Gs) : this._geometry._bind(ws, Gs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+       legacy_resolveMissingNode(rr, Wr, or, mr) {
+         const {
+           previousId: xr,
+           nextId: Vr
+         } = mr, Zr = xr && rr[xr], dr = Vr && rr[Vr];
+         if (Zr) {
```

#### 59. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L651-L655` → after: `L11163-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11163-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11163-L11173) · [Before (L651-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L651-L655)

```diff
-             r: ss,
-             g: ws,
-             b: Gs
-           } = this.color;
-           this._color4.set(ss, ws, Gs, this.alpha), this.material.setColor4("color", this._color4)
+             node: mr,
+             mutation: xr
+           } = Zr;
+           Wr.insertBefore(mr, or), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
+         }
+         if (dr) {
+           const {
+             node: mr,
+             mutation: xr
+           } = dr;
+           Wr.insertBefore(mr, or.nextSibling), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
```

#### 60. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L659-L662` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11176-L11185) · [Before (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L659-L662)

```diff
-       _draw(ss, ws, Gs) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const us = this.RY().NP();
-         return this._unIndexed ? us.drawArraysType(os.b.LineListDrawMode, ss.verticesStart, ss.verticesCount, Gs) : us.drawElementsType(os.b.LineListDrawMode, ss.indexStart, ss.indexCount, Gs), this
+       moveAndHover(rr, Wr, or, mr, xr) {
+         const Vr = this.mirror.RH(or);
+         if (!Vr) return this.debugNodeNotFound(xr, or);
+         const Zr = KZ(Vr, this.iframe),
+           dr = rr * Zr.absoluteScale + Zr.x,
+           Rr = Wr * Zr.absoluteScale + Zr.y;
+         this.mouse.style.left = `${dr}px`, this.mouse.style.top = `${Rr}px`, mr || this.drawMouseTail({
+           x: dr,
+           y: Rr
+         }), this.hoverElements(Vr)
```

#### 61. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L664-L666` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11187-L11201) · [Before (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L664-L666)

```diff
-       dispose(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ws) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
+       drawMouseTail(rr) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: Wr,
+           lineWidth: or,
+           strokeStyle: mr,
+           duration: xr
+         } = !0 === this.config.mouseTail ? XR : Object.assign({}, XR, this.config.mouseTail), Vr = () => {
+           if (!this.mouseTail) return;
+           const rr = this.mouseTail.getContext("2d");
+           rr && this.tailPositions.length && (rr.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), rr.beginPath(), rr.lineWidth = or, rr.lineCap = Wr, rr.strokeStyle = mr, rr.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Wr => r … [truncated]
+         };
+         this.tailPositions.push(rr), Vr(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((Wr => Wr !== rr)), Vr()
+         }), xr / this.speedService.state.context.timer.speed)
```

#### 62. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L668-L675` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11203-L11209) · [Before (L668-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L668-L675)

```diff
-       clone(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Gs = arguments.length > 2 ? arguments[2] : void 0;
-         if (ws && void 0 === ws._addToSceneRootNodes) {
-           const Gs = ws;
-           return Gs.source = this, new Ps(ss, this.RY(), Gs.parent, Gs.source, Gs.doNotCloneChildren)
-         }
-         return new Ps(ss, this.RY(), ws, this, Gs)
+       hoverElements(rr) {
+         var Wr;
+         null == (Wr = this.lastHoveredRootNode || this.iframe.contentDocument) || Wr.querySelectorAll(".\\:hover").forEach((rr => {
+           rr.classList.remove(":hover")
+         })), this.lastHoveredRootNode = rr.getRootNode();
+         let or = rr;
+         for (; or;) or.classList && or.classList.add(":hover"), or = or.parentElement
```

#### 63. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L677-L683` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11211-L11212) · [Before (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L677-L683)

```diff
-       createInstance(ss) {
-         const ws = new xs(ss, this);
-         if (this.U_) {
-           ws.U_ = {};
-           for (const ss in this.U_) ws.U_[ss] = this.U_[ss]
-         }
-         return ws
+       isUserInteraction(rr) {
+         return rr.type === OZ.IncrementalSnapshot && (rr.data.source > kZ.Mutation && rr.data.source <= kZ.Input)
```

#### 64. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L685-L686` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11214-L11219) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L685-L686)

```diff
-       serialize(ss) {
-         super.serialize(ss), ss.color = this.color.MJs(), ss.alpha = this.alpha
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(tZ.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 65. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L688-L690` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11221-L11222) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L688-L690)

```diff
-       static Parse(ss, ws) {
-         const Gs = new Ps(ss.name, ws);
-         return Gs.color = cs.d.FromArray(ss.color), Gs.alpha = ss.alpha, Gs
+       warnNodeNotFound(rr, Wr) {
+         this.warn(`Node with id '${Wr}' not found. `, rr)
```

#### 66. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L692-L696` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11224-L11225) · [Before (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L692-L696)

```diff
-     }
-     Ps.ForceGLSL = !1;
-     class xs extends bs.d {
-       constructor(ss, ws) {
-         super(ss, ws), this.intersectionThreshold = ws.intersectionThreshold
+       warnCanvasMutationFailed(rr, Wr) {
+         this.warn("Has error on canvas update", Wr, "canvas mutation:", rr)
```

#### 67. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L698-L699` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11227-L11228) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L698-L699)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       debugNodeNotFound(rr, Wr) {
+         this.debug(`Node with id '${Wr}' not found. `, rr)
```

#### 68. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L701-L746` → after: `L11230-L11239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11230-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11230-L11239) · [Before (L701-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L701-L746)

```diff
-     }
-     let qs = !1;
- 
-     function ks() {
-       qs || (qs = !0, Ks.d._LinesMeshParser = (ss, ws) => Ps.Parse(ss, ws))
-     }(us = Ps.prototype).enableEdgesRendering ?? (us.enableEdgesRendering = (0, Us.j)("LinesMesh", "enableEdgesRendering")), (ns = xs.prototype).enableEdgesRendering ?? (ns.enableEdgesRendering = (0, Us.j)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   42718: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs
-     });
-     var us = Gs(42727);
-     const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(ws) : null;
-     class cs {
- ... (30 more removed lines; see GitHub link above)
+       warn() {
+         if (this.config.showWarning) {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           this.config.logger.warn(gR, ...Wr)
+         }
+       }
+       debug() {
+         if (this.config.showDebug) {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           this.config.logger.log(gR, ...Wr)
```

#### 69. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L750-L838` → after: `L11243-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/302.js#L11243-L11249) · [Before (L750-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/302.js#L750-L838)

```diff
-   },
-   41901: (ss, ws, Gs) => {
-     function us() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const ws = 16 * Math.random() | 0;
-         return ("x" === ss ? ws : 3 & ws | 8).toString(16)
-       }))
-     }
-     Gs.d(ws, {
-       e: () => us
-     })
-   },
-   42727: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us
-     });
- ... (73 more removed lines; see GitHub link above)
+     const {
+       addCustomEvent: ER
+     } = kd, {
+       freezePage: BR
+     } = kd, {
+       takeFullSnapshot: NR
+     } = kd
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303, 307];
+ export const ids = [303];
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   57728: (ss, ws, Gs) => {
+   41864: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       b: () => Es
+       e: () => Sr,
+       installListedShaderPack: () => nr
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L14015` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L9-L21) · [Before (L8-L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L8-L14015)

```diff
-     var us = Gs(57658),
-       ns = Gs(44504);
-     let cs = !1;
- 
-     function Es() {
-       cs || (cs = !0, ns.d.prototype._sphericalPolynomialTargetSize = 0, ns.d.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(ns.d.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = us.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = ss, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
- ... (13992 more removed lines; see GitHub link above)
+     var mr = or(8783),
+       xr = or(5211),
+       Vr = or(1343),
+       Zr = or(8823),
+       dr = or(5205),
+       Rr = or(5199),
+       gr = or(8866),
+       Xr = or(8858);
+     async function nr(rr) {
+       const Wr = await (0, Zr.loadPageShaderPackCompiler)();
+       if (null === Wr) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14017-L14167` → after: `L23-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L23-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L23-L34) · [Before (L14017-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14017-L14167)

```diff
-       "undefined" === typeof fflate && await ns.Tools.LoadScriptAsync(cs.fflateUrl);
-       const Es = {};
-       Es[cs.modelFileName] = null;
-       let Ks = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
-       Ks += function(ss) {
-         return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    s … [truncated]
-       }(cs);
-       const bs = {};
-       for (const us of ss.meshes) {
-         if (0 === us.getTotalVertices()) continue;
-         const ss = us,
-           ws = ss.geometry,
-           os = ss.material;
-         if (!os || !ws || Gs && !Gs(ss)) continue;
-         if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(os.getClassName())) {
-           const Gs = "geometries/Geometry_" + ws.uniqueId + ".usda",
- ... (135 more removed lines; see GitHub link above)
+       const or = await Sr(rr, Wr);
+       return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
+         kind: "failed",
+         reason: "save"
+       }
+     }
+     async function Sr(rr, Wr) {
+       const or = await async function(rr) {
+         let {
+           packId: Wr,
+           sourceHash: or
+         } = rr;
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14169-L14170` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L36-L43) · [Before (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14169-L14170)

```diff
-           if (!ss.getParent()) return ss.getRestMatrix().getTranslation();
-           return ss.getLocalMatrix().getTranslation()
+           const rr = await fetch(`${Vr.clientSideServerUrls.s3Url}/${(0,mr.N)(Wr,or)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!rr.ok) return console.error(`Failed to download shader pack ${Wr} (${rr.status})`), null;
+           const xr = await rr.json();
+           return "object" !== typeof xr || null === xr ? (console.error(`Shader pack ${Wr}'s source isn't an object`), null) : xr
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14172-L14179` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L45) · [Before (L14172-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14172-L14179)

```diff
-           return us.AP.Zero()
-         }
-       }
-       static _ExportMotionData(ss, ws, Gs, us) {
-         let ns = "";
-         for (let cs = 0; cs < ws; cs++) {
-           const ws = [];
-           this._CollectFrameValues(ss, cs + Gs, ws, us), ns += ws.map((ss => ss.toFixed(6))).join(" ") + "\n"
+           return console.error(`Failed to download shader pack ${Wr}`, xr), null
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14181-L14279` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L47-L58) · [Before (L14181-L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14181-L14279)

```diff
-         return ns
-       }
-       static _CollectFrameValues(ss, ws, Gs, us) {
-         for (const ns of ss)
-           if (!this._IsEndSite(ns)) {
-             if (ns.hasPositionChannels) {
-               const ss = this._GetPositionAtFrameIndex(ns.positionKeys, ws);
-               Gs.push(ss.x, ss.y, ss.z)
-             }
-             if (ns.hasRotationChannels) {
-               const ss = this._GetRotationAtFrameIndex(ns.rotationKeys, ws),
-                 us = this._QuaternionToEuler(ss);
-               Gs.push(us.z, us.x, us.y)
-             }
-             ns.children.length > 0 && this._CollectFrameValues(ns.children, ws, Gs, us)
-           }
- ... (83 more removed lines; see GitHub link above)
+       }(rr);
+       if (null === or) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: Zr,
+         keepCircleShadows: Rr
+       } = or;
+       if (!(0, dr.j)(Zr)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14281-L14283` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L60-L63) · [Before (L14281-L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14281-L14283)

```diff
-       const Gs = ws.indexOf(":");
-       if (-1 === Gs) return {
-         name: ws
+       const nr = (0, xr.p)(or.files);
+       if ("string" === typeof nr) return console.error(`A listed shader pack breaks the pack rules: ${nr}`), {
+         kind: "failed",
+         reason: "invalid"
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14285-L14286` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L65-L75) · [Before (L14285-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14285-L14286)

```diff
-       if (-1 !== ws.indexOf(":", Gs + 1)) return {
-         name: ws
+       const Sr = await (0, Xr.g)(Wr, nr, !1);
+       if (!1 === (null === Sr || void 0 === Sr ? void 0 : Sr.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const Er = {
+         manifest: (0, mr.p)(rr, {
+           apiVersion: Zr,
+           keepCircleShadows: Rr
+         }),
+         files: nr
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L14328-L16098` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/303.js#L78-L81) · [Before (L14328-L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/303.js#L14328-L16098)

```diff
-         number: NE(ss?.number)
-       }
-     }
-     class AE {
-       constructor(ss) {
-         if (this.o = ss, this._o = ss.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(ss) {
-         if (!Number.isFinite(ss)) throw new Error(`Cannot format non-finite number: ${ss}`);
-         const ws = this._o,
-           Gs = this._clampInt(ws.maxDecimalsCap ?? 15, 0, 20),
-           us = ws.trimTrailingZeros ?? !0,
-           ns = ws.snapNearZero ?? !0,
-           cs = ws.zeroThreshold ?? ws.eps,
-           Es = 1 / ws.eps;
-         let Ks, bs = Math.round(ss * Es) / Es;
- ... (1755 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, gr.toStoredShaderPack)(Er, Sr, {
+           packId: rr.packId,
+           sourceHash: rr.sourceHash
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/304.js#L5-L24) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   41116: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns
+   41873: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       FirebaseError: () => mr.d,
+       SDK_VERSION: () => mr.g,
+       _DEFAULT_ENTRY_NAME: () => mr.i,
+       ZY: () => mr.j,
+       _addOrOverwriteComponent: () => mr.l,
+       _apps: () => mr.m,
+       _clearComponents: () => mr.q,
+       _components: () => mr.u,
+       _getProvider: () => mr.y,
+       _registerComponent: () => mr.z,
+       _removeServiceInstance: () => mr.A,
+       deleteApp: () => mr.C,
+       getApp: () => mr.I,
+       getApps: () => mr.F,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L2917` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/304.js#L26-L27) · [Before (L8-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/304.js#L8-L2917)

```diff
-     var us = Gs(41119);
-     class ns {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     ns.Instances = [], ns.OnEnginesDisposedObservable = new us.b, ns._LastCreatedScene = null, ns.UseFallbackTexture = !0, ns.FallbackTexture = ""
-   },
-   41109: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us
-     });
-     class us {
- ... (2894 more removed lines; see GitHub link above)
+     var mr = or(41880);
+     (0, mr.S)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41193: (ss, ws, Gs) => {
+   41886: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L7-L9` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L22-L30) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L7-L9)

```diff
-       e: () => Ps,
-       i: () => ks,
-       m: () => xs
+       f: () => Qr,
+       j: () => lr,
+       l: () => Lr,
+       n: () => dr,
+       p: () => Zr,
+       r: () => Ir,
+       s: () => kr,
+       v: () => Cr,
+       y: () => Or
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L11-L14` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L32-L196) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L11-L14)

```diff
-     var us = Gs(41101),
-       ns = Gs(41096),
-       cs = Gs(41124),
-       Es = Gs(41135);
+     const mr = function(rr) {
+         const Wr = [];
+         let or = 0;
+         for (let mr = 0; mr < rr.length; mr++) {
+           let xr = rr.charCodeAt(mr);
+           xr < 128 ? Wr[or++] = xr : xr < 2048 ? (Wr[or++] = xr >> 6 | 192, Wr[or++] = 63 & xr | 128) : 55296 === (64512 & xr) && mr + 1 < rr.length && 56320 === (64512 & rr.charCodeAt(mr + 1)) ? (xr = 65536 + ((1023 & xr) << 10) + (1023 & rr.charCodeAt(++mr)), Wr[or++] = xr >> 1 … [truncated]
+         }
+         return Wr
+       },
+       xr = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L198-L199) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L16-L17)

```diff
-     function Ks(ss) {
-       return Math.pow(ss, ns.j)
+     function Br() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L20-L21` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L202-L203) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L20-L21)

```diff
-     function bs(ss) {
-       return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
+     function Nr() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Br())
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L24-L25` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L206-L208) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L24-L25)

```diff
-     function os(ss) {
-       return Math.pow(ss, ns.g)
+     function Ur() {
+       const rr = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof rr && void 0 !== rr.id
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L28-L29` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L211-L212) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L28-L29)

```diff
-     function Zs(ss) {
-       return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
+     function zr() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L31-L325` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L214-L217) · [Before (L31-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L31-L325)

```diff
-     class Us {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = ss, this.g = ws, this.b = Gs
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let ss = 255 * this.r | 0;
-         return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss
- ... (279 more removed lines; see GitHub link above)
+ 
+     function Dr() {
+       const rr = Br();
+       return rr.indexOf("MSIE ") >= 0 || rr.indexOf("Trident/") >= 0
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L327-L467` → after: `L219-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L219-L224) · [Before (L327-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L327-L467)

```diff
-     Us._V8PerformanceHack = new Us(.5, .5, .5), Us._BlackReadOnly = Us.Black();
-     class Ps {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = ss, this.g = ws, this.b = Gs, this.a = us
-       }
-       MJs() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return ss[ws] = this.r, ss[ws + 1] = this.g, ss[ws + 2] = this.b, ss[ws + 3] = this.a, this
-       }
- ... (125 more removed lines; see GitHub link above)
+ 
+     function pr() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (rr) {
+         return !1
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L469-L560` → after: `L226-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L226-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L226-L240) · [Before (L469-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L469-L560)

```diff
-       iW(ss) {
-         return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
-       }
-       Hus(ss, ws, Gs, us) {
-         return this.r = ss, this.g = ws, this.b = Gs, this.a = us, this
-       }
-       set(ss, ws, Gs, us) {
-         return this.Hus(ss, ws, Gs, us)
-       }
-       wus(ss) {
-         return this.r = this.g = this.b = this.a = ss, this
-       }
-       toHexString() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ws = Math.round(255 * this.r),
-           Gs = Math.round(255 * this.g),
- ... (76 more removed lines; see GitHub link above)
+     }
+ 
+     function Kr() {
+       return new Promise(((rr, Wr) => {
+         try {
+           let or = !0;
+           const mr = "validate-browser-context-for-indexeddb-analytics-module",
+             xr = self.indexedDB.open(mr);
+           xr.onsuccess = () => {
+             xr.result.close(), or || self.indexedDB.deleteDatabase(mr), rr(!0)
+           }, xr.onupgradeneeded = () => {
+             or = !1
+           }, xr.onerror = () => {
+             var rr;
+             Wr((null === (rr = xr.error) || void 0 === rr ? void 0 : rr.message) || "")
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L562` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L242-L243) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L562)

```diff
-           return ws
+         } catch (or) {
+           Wr(or)
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L564-L565` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L245) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L564-L565)

```diff
-         return ss
-       }
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L573-L587` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L249) · [Before (L573-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L573-L587)

```diff
-       qs || (qs = !0, Object.defineProperties(Us.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(Ps.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
-         }
-       }), (0, Es.c)("BABYLON.Color3", Us), (0, Es.c)("BABYLON.Color4", Ps))
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L589-L601` → after: `L251-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L251-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L251-L275) · [Before (L589-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L589-L601)

```diff
-   },
-   41096: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs,
-       g: () => us,
-       j: () => ns
-     });
-     const us = 1 / 2.2,
-       ns = 2.2;
-     Math.sqrt(5);
-     let cs = .001
-   },
-   41124: (ss, ws, Gs) => {
+     class lr extends Error {
+       constructor(rr, Wr, or) {
+         super(Wr), this.code = rr, this.customData = or, this.name = "FirebaseError", Object.setPrototypeOf(this, lr.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Qr.prototype.create)
+       }
+     }
+     class Qr {
+       constructor(rr, Wr, or) {
+         this.service = rr, this.serviceName = Wr, this.errors = or
+       }
+       create(rr) {
+         const Wr = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           or = `${this.service}/${rr}`,
+           mr = this.errors[rr],
+           xr = mr ? function(rr, Wr) {
+             return rr.replace(Fr, ((rr, or) => {
+               const mr = Wr[or];
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L603` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L277-L279) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L603)

```diff
-       return parseInt(ss.toString().replace(/\W/g, ""))
+       for (const Wr in rr)
+         if (Object.prototype.hasOwnProperty.call(rr, Wr)) return !1;
+       return !0
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L607-L608` → after: `L283-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L283-L296) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L607-L608)

```diff
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ss - ws) <= Gs
+       if (rr === Wr) return !0;
+       const or = Object.keys(rr),
+         mr = Object.keys(Wr);
+       for (const xr of or) {
+         if (!mr.includes(xr)) return !1;
+         const or = rr[xr],
+           Vr = Wr[xr];
+         if (Ar(or) && Ar(Vr)) {
+           if (!Cr(or, Vr)) return !1
+         } else if (or !== Vr) return !1
+       }
+       for (const xr of mr)
+         if (!or.includes(xr)) return !1;
+       return !0
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L611-L613` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L299-L300) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L611-L613)

```diff
-     function cs(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return ss < ws - us || ss > Gs + us
+     function Ar(rr) {
+       return null !== rr && "object" === typeof rr
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L616-L617` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L303-L308) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L616-L617)

```diff
-     function Es(ss, ws) {
-       return ss === ws ? ss : Math.random() * (ws - ss) + ss
+     function fr(rr) {
+       const Wr = [];
+       for (const [or, mr] of Object.entries(rr)) Array.isArray(mr) ? mr.forEach((rr => {
+         Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(rr))
+       })) : Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(mr));
+       return Wr.length ? "&" + Wr.join("&") : ""
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L620-L621` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L311-L318) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L620-L621)

```diff
-     function Ks(ss, ws, Gs) {
-       return ss + (ws - ss) * Gs
+     function wr(rr) {
+       const Wr = {};
+       return rr.replace(/^\?/, "").split("&").forEach((rr => {
+         if (rr) {
+           const [or, mr] = rr.split("=");
+           Wr[decodeURIComponent(or)] = decodeURIComponent(mr)
+         }
+       })), Wr
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L624-L626` → after: `L321-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L321-L325) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L624-L626)

```diff
-     function bs(ss, ws, Gs) {
-       let us = Qs(ws - ss, 360);
-       return us > 180 && (us -= 360), ss + us * Ps(Gs)
+     function Or(rr) {
+       const Wr = rr.indexOf("?");
+       if (!Wr) return "";
+       const or = rr.indexOf("#", Wr);
+       return rr.substring(Wr, or > 0 ? or : void 0)
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L629-L631` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L328-L330) · [Before (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L629-L631)

```diff
-     function os(ss, ws, Gs) {
-       let us;
-       return us = ss != ws ? Ps((Gs - ss) / (ws - ss)) : 0, us
+     function kr(rr, Wr) {
+       const or = new hr(rr, Wr);
+       return or.subscribe.bind(or)
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L633-L637` → after: `L332-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L332-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L332-L395) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L633-L637)

```diff
- 
-     function Zs(ss, ws, Gs, us, ns) {
-       const cs = ns * ns,
-         Es = ns * cs;
-       return ss * (2 * Es - 3 * cs + 1) + Gs * (-2 * Es + 3 * cs) + ws * (Es - 2 * cs + ns) + us * (Es - cs)
+     class hr {
+       constructor(rr, Wr) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Wr, this.task.then((() => {
+           rr(this)
+         })).catch((rr => {
+           this.error(rr)
+         }))
+       }
+       next(rr) {
+         this.forEachObserver((Wr => {
+           Wr.next(rr)
+         }))
+       }
+       error(rr) {
+         this.forEachObserver((Wr => {
+           Wr.error(rr)
+ ... (48 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L640-L642` → after: `L398-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L398-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L398-L408) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L640-L642)

```diff
-     function Us(ss, ws, Gs, us, ns) {
-       const cs = ns * ns;
-       return 6 * (cs - ns) * ss + (3 * cs - 4 * ns + 1) * ws + 6 * (-cs + ns) * Gs + (3 * cs - 2 * ns) * us
+     function cr() {}
+     const br = 1e3,
+       Gr = 2,
+       tr = 144e5,
+       er = .5;
+ 
+     function Ir(rr) {
+       let Wr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gr;
+       const or = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br) * Math.pow(Wr, rr),
+         mr = Math.round(er * or * (Math.random() - .5) * 2);
+       return Math.min(tr, or + mr)
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L646-L648` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L412) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L646-L648)

```diff
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(Gs, Math.max(ws, ss))
+       return rr && rr._delegate ? rr._delegate : rr
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L652` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L459-L469) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L652)

```diff
-       return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
+       return rr !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (dr || (dr = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(rr) ? function() {
+         for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
+         return rr.apply(zr(this), or), Ur(Rr.get(this))
+       } : function() {
+         for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
+         return Ur(rr.apply(zr(this), or))
+       } : function(Wr) {
+         for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
+         const Vr = rr.call(zr(this), Wr, ...mr);
+         return Xr.set(Vr, Wr.sort ? Wr.sort() : [Wr]), Ur(Vr)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L656-L657` → after: `L473-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L473-L489) · [Before (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L656-L657)

```diff
-       const ws = ss.toString(16);
-       return ss <= 15 ? ("0" + ws).toUpperCase() : ws.toUpperCase()
+       return "function" === typeof rr ? Br(rr) : (rr instanceof IDBTransaction && function(rr) {
+         if (gr.has(rr)) return;
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
+             },
+             xr = () => {
+               Wr(), mr()
+             },
+             Vr = () => {
+               or(rr.error || new DOMException("AbortError", "AbortError")), mr()
+             };
+           rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
+         }));
+         gr.set(rr, Wr)
+       }(rr), Wr = rr, (Zr || (Zr = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((rr => Wr instanceof rr)) ? new Proxy(rr, Er) : rr);
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L661-L670` → after: `L493-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L493-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L493-L532) · [Before (L661-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L661-L670)

```diff
-       if (Math.log2) return Math.floor(Math.log2(ss));
-       if (ss < 0) return NaN;
-       if (0 === ss) return -1 / 0;
-       let ws = 0;
-       if (ss < 1) {
-         for (; ss < 1;) ws++, ss *= 2;
-         ws = -ws
-       } else if (ss > 1)
-         for (; ss > 1;) ws++, ss = Math.floor(ss / 2);
-       return ws
+       if (rr instanceof IDBRequest) return function(rr) {
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("success", xr), rr.removeEventListener("error", Vr)
+             },
+             xr = () => {
+               Wr(Ur(rr.result)), mr()
+             },
+             Vr = () => {
+               or(rr.error), mr()
+             };
+           rr.addEventListener("success", xr), rr.addEventListener("error", Vr)
+         }));
+         return Wr.then((Wr => {
+           Wr instanceof IDBCursor && Rr.set(Wr, rr)
+         })).catch((() => {})), Sr.set(Wr, rr), Wr
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L674` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L616-L620) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L674)

```diff
-       return ss - Math.floor(ss / ws) * ws
+       try {
+         rr.container.A_(Wr)
+       } catch (or) {
+         ar.debug(`Component ${Wr.name} failed to register with FirebaseApp ${rr.name}`, or)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L623-L624) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L677-L678)

```diff
-     function Ms(ss, ws, Gs) {
-       return (ss - ws) / (Gs - ws)
+     function mW(rr, Wr) {
+       rr.container.addOrOverwriteComponent(Wr)
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L681-L682` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L627-L632) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L681-L682)

```diff
-     function ls(ss, ws, Gs) {
-       return ss * (Gs - ws) + ws
+     function xW(rr) {
+       const Wr = rr.name;
+       if (WW.has(Wr)) return ar.debug(`There were multiple attempts to register component ${Wr}.`), !1;
+       WW.set(Wr, rr);
+       for (const or of rW.values()) oW(or, rr);
+       return !0
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L686-L687` → after: `L636-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L636-L639) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L686-L687)

```diff
-       let Gs = Qs(ws - ss, 360);
-       return Gs > 180 && (Gs -= 360), Gs
+       const or = rr.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return or && or.triggerHeartbeat(), rr.container.getProvider(Wr)
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L691-L692` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L643-L644) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L691-L692)

```diff
-       const Gs = Qs(ss, 2 * ws);
-       return ws - Math.abs(Gs - ws)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pr;
+       VW(rr, Wr).clearInstance(or)
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L695-L697` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L647-L648) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L695-L697)

```diff
-     function gs(ss, ws, Gs) {
-       let us = Ps(Gs);
-       return us = -2 * us * us * us + 3 * us * us, ws * us + ss * (1 - us)
+     function dW() {
+       WW.clear()
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L700-L702` → after: `L700-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L700-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L700-L727) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L700-L702)

```diff
-     function rs(ss, ws, Gs) {
-       let us;
-       return us = Math.abs(ws - ss) <= Gs ? ws : ss + Math.sign(ws - ss) * Gs, us
+     function SW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         or = rr;
+       if ("object" !== typeof Wr) {
+         Wr = {
+           name: Wr
+         }
+       }
+       const xr = Object.assign({
+           name: Pr,
+           automaticDataCollectionEnabled: !1
+         }, Wr),
+         Zr = xr.name;
+       if ("string" !== typeof Zr || !Zr) throw gW.create("bad-app-name", {
+         appName: String(Zr)
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L705-L708` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L730-L737) · [Before (L705-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L705-L708)

```diff
-     function Ds(ss, ws, Gs) {
-       const us = Cs(ss, ws);
-       let ns;
-       return ns = -Gs < us && us < Gs ? ws : rs(ss, ws = ss + us, Gs), ns
+     function EW() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pr;
+       const Wr = rW.get(rr);
+       if (!Wr && rr === Pr && (0, Vr.C)()) return SW();
+       if (!Wr) throw gW.create("no-app", {
+         appName: rr
+       });
+       return Wr
```

#### 36. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L711-L712` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L740-L745) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L711-L712)

```diff
-     function ys(ss, ws, Gs) {
-       return (ss - ws) / (Gs - ws)
+     function BW() {
+       return Array.from(rW.values())
+     }
+     async function NW(rr) {
+       const Wr = rr.name;
+       rW.has(Wr) && (rW.delete(Wr), await Promise.all(rr.container.getProviders().map((rr => rr.delete()))), rr.isDeleted = !0)
```

#### 37. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L716` → after: `L749-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L749-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L749-L761) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L716)

```diff
-       return (Gs - ws) * ss + ws
+       var xr;
+       let Vr = null !== (xr = jr[rr]) && void 0 !== xr ? xr : rr;
+       or && (Vr += `-${or}`);
+       const Zr = Vr.match(/\s|\//),
+         dr = Wr.match(/\s|\//);
+       if (Zr || dr) {
+         const rr = [`Unable to register library "${Vr}" with version "${Wr}":`];
+         return Zr && rr.push(`library name "${Vr}" contains illegal characters (whitespace or "/")`), Zr && dr && rr.push("and"), dr && rr.push(`version name "${Wr}" contains illegal characters (whitespace or "/")`), void ar.warn(rr.join(" "))
+       }
+       xW(new mr.f(`${Vr}-version`, (() => ({
+         library: Vr,
+         version: Wr
+       })), "VERSION"))
```

#### 38. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L720-L754` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L765-L766) · [Before (L720-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L720-L754)

```diff
-       const Gs = ss % ws;
-       return 0 === Gs ? ws : zs(ws, Gs)
-     }
-     Gs.r(ws), Gs.d(ws, {
-       Clamp: () => Ps,
-       DeltaAngle: () => Cs,
-       Denormalize: () => ls,
-       ExtractAsInt: () => us,
-       Hermite: () => Zs,
-       Hermite1stDerivative: () => Us,
-       HighestCommonFactor: () => zs,
-       ILog2: () => ks,
-       InverseLerp: () => os,
-       Lerp: () => Ks,
-       LerpAngle: () => bs,
-       MoveTowards: () => rs,
- ... (19 more removed lines; see GitHub link above)
+       if (null !== rr && "function" !== typeof rr) throw gW.create("invalid-log-argument");
+       (0, xr.l)(rr, Wr)
```

#### 39. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L757-L758` → after: `L769-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L769-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L769-L872) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L757-L758)

```diff
-     function ns(ss, ws) {
-       return us(ss, ws)
+     function DW(rr) {
+       (0, xr.i)(rr)
+     }
+     const pW = "firebase-heartbeat-store";
+     let KW = null;
+ 
+     function LW() {
+       return KW || (KW = function(rr, Wr) {
+         let {
+           blocked: or,
+           upgrade: mr,
+           blocking: xr,
+           terminated: Vr
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Zr = indexedDB.open(rr, Wr),
+           dr = Ur(Zr);
+ ... (88 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L762-L763` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L942) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L762-L763)

```diff
-       f: () => ns,
-       h: () => Es
+       f: () => xr
```

#### 41. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L765-L780` → after: `L944-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L944-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L944-L994) · [Before (L765-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L765-L780)

```diff
-     const cs = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function Es(ss, ws) {
-       const Gs = cs.map((Gs => function(ss, ws, Gs) {
-         const us = ss[ws];
-         if ("function" !== typeof us) return null;
-         const ns = function() {
-           const us = ss.length,
-             cs = ns.previous.apply(ss, arguments);
-           return Gs(ws, us), cs
-         };
-         return us.next = ns, ns.previous = us, ss[ws] = ns, () => {
-           const Gs = ns.previous;
-           if (!Gs) return;
-           const us = ns.next;
-           us ? (Gs.next = us, us.previous = Gs) : (Gs.next = void 0, ss[ws] = Gs), ns.next = void 0, ns.previous = void 0
+     var mr = or(41886);
+     class xr {
+       constructor(rr, Wr, or) {
+         this.name = rr, this.instanceFactory = Wr, this.type = or, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(rr) {
+         return this.instantiationMode = rr, this
+       }
+       setMultipleInstances(rr) {
+         return this.multipleInstances = rr, this
+       }
+       setServiceProps(rr) {
+         return this.serviceProps = rr, this
+       }
+       setInstanceCreatedCallback(rr) {
+         return this.onInstanceCreated = rr, this
+ ... (35 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L782-L784` → after: `L996-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L996-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L996-L1114) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L782-L784)

```diff
-       }(ss, Gs, ws)));
-       return () => {
-         for (const ss of Gs) ss?.()
+       }
+       getComponent() {
+         return this.component
+       }
+       setComponent(rr) {
+         if (rr.name !== this.name) throw Error(`Mismatching Component ${rr.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = rr, this.shouldAutoInitialize()) {
+           if (function(rr) {
+               return "EAGER" === rr.instantiationMode
+             }(rr)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: Vr
+             })
+           } catch (Wr) {}
+           for (const [rr, or] of this.instancesDeferred.entries()) {
+ ... (103 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L788` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L1118) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L788)

```diff
-   41135: (ss, ws, Gs) => {
+   41894: (rr, Wr, or) => {
```

#### 44. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L790-L791` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L1120-L1123) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L790-L791)

```diff
-       b: () => cs,
-       c: () => ns
+       d: () => xr,
+       h: () => gr,
+       i: () => Xr,
+       l: () => nr
```

#### 45. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L793-L796` → after: `L1125-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1125-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L1125-L1200) · [Before (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L793-L796)

```diff
-     const us = {};
- 
-     function ns(ss, ws) {
-       us[ss] = ws
+     const mr = [];
+     var xr;
+     ! function(rr) {
+       rr[rr.DEBUG = 0] = "DEBUG", rr[rr.VERBOSE = 1] = "VERBOSE", rr[rr.INFO = 2] = "INFO", rr[rr.WARN = 3] = "WARN", rr[rr.ERROR = 4] = "ERROR", rr[rr.SILENT = 5] = "SILENT"
+     }(xr || (xr = {}));
+     const Vr = {
+         debug: xr.DEBUG,
+         verbose: xr.VERBOSE,
+         info: xr.INFO,
+         warn: xr.WARN,
+         error: xr.ERROR,
+         silent: xr.SILENT
+       },
+       Zr = xr.INFO,
+       dr = {
+         [xr.DEBUG]: "log",
+ ... (60 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L800` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/305.js#L1204-L1232) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/305.js#L800)

```diff
-       return us[ss]
+       mr.forEach((Wr => {
+         Wr.setLogLevel(rr)
+       }))
+     }
+ 
+     function nr(rr, Wr) {
+       for (const or of mr) {
+         let mr = null;
+         Wr && Wr.level && (mr = Vr[Wr.level]), or.userLogHandler = null === rr ? null : function(Wr, or) {
+           for (var Vr = arguments.length, Zr = new Array(Vr > 2 ? Vr - 2 : 0), dr = 2; dr < Vr; dr++) Zr[dr - 2] = arguments[dr];
+           const Rr = Zr.map((rr => {
+             if (null == rr) return null;
+             if ("string" === typeof rr) return rr;
+             if ("number" === typeof rr || "boolean" === typeof rr) return rr.toString();
+             if (rr instanceof Error) return rr.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   41116: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns
+   41896: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       getAnalytics: () => TW,
+       getGoogleAnalyticsClientId: () => iW,
+       initializeAnalytics: () => YW,
+       isSupported: () => sW,
+       logEvent: () => oo,
+       setAnalyticsCollectionEnabled: () => ro,
+       setConsent: () => mo,
+       setCurrentScreen: () => yW,
+       setDefaultEventParameters: () => Wo,
+       setUserId: () => PW,
+       setUserProperties: () => jW,
+       settings: () => HW
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L14` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L20-L53) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L8-L14)

```diff
-     var us = Gs(41119);
-     class ns {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     var mr = or(41880),
+       xr = or(41894),
+       Vr = or(41886),
+       Zr = or(41884);
+     let dr, Rr;
+     const gr = new WeakMap,
+       Xr = new WeakMap,
+       nr = new WeakMap,
+       Sr = new WeakMap,
+       Er = new WeakMap;
+     let Br = {
+       get(rr, Wr, or) {
+         if (rr instanceof IDBTransaction) {
+           if ("done" === Wr) return Xr.get(rr);
+           if ("objectStoreNames" === Wr) return rr.objectStoreNames || nr.get(rr);
+           if ("store" === Wr) return or.objectStoreNames[1] ? void 0 : or.objectStore(or.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L29` → after: `L56-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L56-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L56-L205) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L17-L29)

```diff
-     ns.Instances = [], ns.OnEnginesDisposedObservable = new us.b, ns._LastCreatedScene = null, ns.UseFallbackTexture = !0, ns.FallbackTexture = ""
-   },
-   42718: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs
-     });
-     var us = Gs(42727);
-     const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(ws) : null;
-     class cs {
-       static DeepCopy(ss, ws, Gs, cs) {
-         let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+ 
+     function Ur(rr) {
+       return "function" === typeof rr ? Nr(rr) : (rr instanceof IDBTransaction && function(rr) {
+         if (Xr.has(rr)) return;
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
+             },
+             xr = () => {
+               Wr(), mr()
+             },
+             Vr = () => {
+               or(rr.error || new DOMException("AbortError", "AbortError")), mr()
+             };
+           rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
+         }));
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L31-L36` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L207-L209) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L31-L36)

```diff
-           const ws = [];
-           do {
-             const Gs = Object.getOwnPropertyNames(ss);
-             for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
-           } while (ss = Object.getPrototypeOf(ss));
-           return ws
+           const Wr = (or = rr, btoa(String.fromCharCode(...or)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var or;
+           return Wr.substr(0, 22)
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L38-L58` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L211-L213) · [Before (L38-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L38-L58)

```diff
-         for (const os of Ks) {
-           if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
-           if (os.endsWith("Observable")) continue;
-           if (Gs && -1 !== Gs.indexOf(os)) continue;
-           const Ks = ss[os],
-             Zs = typeof Ks;
-           if ("function" !== Zs) try {
-             if ("object" === Zs)
-               if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
-               else if (Ks instanceof Array) {
-               if (ws[os] = [], Ks.length > 0)
-                 if ("object" == typeof Ks[0])
-                   for (let ss = 0; ss < Ks.length; ss++) {
-                     const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
-                   } else ws[os] = Ks.slice(0)
-             } else ws[os] = ns(Ks, ws, Es);
- ... (5 more removed lines; see GitHub link above)
+         return vr.test(Wr) ? Wr : ""
+       } catch (rr) {
+         return ""
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L62` → after: `L216-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L216-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L216-L241) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L61-L62)

```diff
-   },
-   41901: (ss, ws, Gs) => {
+ 
+     function Jr(rr) {
+       return `${rr.appName}!${rr.appId}`
+     }
+     const qr = new Map;
+ 
+     function Hr(rr, Wr) {
+       const or = Jr(rr);
+       ur(or, Wr),
+         function(rr, Wr) {
+           const or = Yr();
+           or && or.postMessage({
+             key: rr,
+             fid: Wr
+           });
+           sr()
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L64-L67` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L243-L245) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L64-L67)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const ws = 16 * Math.random() | 0;
-         return ("x" === ss ? ws : 3 & ws | 8).toString(16)
-       }))
+       return !Tr && "BroadcastChannel" in self && (Tr = new BroadcastChannel("[Firebase] FID Change"), Tr.onmessage = rr => {
+         ur(rr.data.key, rr.data.fid)
+       }), Tr
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L69-L112` → after: `L247-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L247-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L247-L385) · [Before (L69-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L69-L112)

```diff
-     Gs.d(ws, {
-       e: () => us
-     })
-   },
-   42727: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us
-     });
-     class us {
-       static _CheckLimit(ss, ws) {
-         let Gs = us._LogLimitOutputs[ss];
-         return Gs ? Gs.current++ : (Gs = {
-           limit: ws,
-           current: 1
-         }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
-       }
- ... (28 more removed lines; see GitHub link above)
+ 
+     function sr() {
+       0 === qr.size && Tr && (Tr.close(), Tr = null)
+     }
+     const yr = "firebase-installations-store";
+     let ir = null;
+ 
+     function Pr() {
+       return ir || (ir = function(rr, Wr) {
+         let {
+           blocked: or,
+           upgrade: mr,
+           blocking: xr,
+           terminated: Vr
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Zr = indexedDB.open(rr, Wr),
+ ... (123 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L114-L115` → after: `L387-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L387-L396) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L114-L115)

```diff
-       static get LogCache() {
-         return us._LogCache
+     }
+     async function mW(rr) {
+       let Wr = await xW(rr.appConfig);
+       for (; 1 === Wr.registrationStatus;) await Ir(100), Wr = await xW(rr.appConfig);
+       if (0 === Wr.registrationStatus) {
+         const {
+           installationEntry: Wr,
+           registrationPromise: or
+         } = await oW(rr);
+         return or || Wr
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L117-L118` → after: `L398-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L398-L432) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L117-L118)

```diff
-       static ClearLogCache() {
-         us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
+       return Wr
+     }
+ 
+     function xW(rr) {
+       return WW(rr, (rr => {
+         if (!rr) throw Or.create("installation-not-found");
+         return VW(rr)
+       }))
+     }
+ 
+     function VW(rr) {
+       return 1 === (Wr = rr).registrationStatus && Wr.registrationTime + ar < Date.now() ? {
+         fid: rr.fid,
+         registrationStatus: 0
+       } : rr;
+       var Wr
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L120-L126` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L434-L437) · [Before (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L120-L126)

```diff
-       static set LogLevels(ss) {
-         us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
-         const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
-         for (const Gs of ws)
-           if ((ss & Gs) === Gs) {
-             const ss = this._Levels[Gs];
-             us[ss.name] = us._LogEnabled.bind(us, Gs)
+       const dr = {
+           installation: {
+             sdkVersion: Cr,
+             appId: or.appId
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L130-L161` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L451-L500) · [Before (L130-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L130-L161)

```diff
-     us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
-   },
-   41119: (ss, ws, Gs) => {
-     Gs.d(ws, {
- ... (16 more removed lines; see GitHub link above)
+     async function dW(rr) {
+       let Wr, or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const mr = await WW(rr.appConfig, (mr => {
+         if (!gW(mr)) throw Or.create("not-registered");
+         const xr = mr.authToken;
+         if (!or && function(rr) {
+             return 2 === rr.requestStatus && ! function(rr) {
+               const Wr = Date.now();
+               return Wr < rr.creationTime || rr.creationTime + rr.expiresIn < Wr + fr
+             }(rr)
+           }(xr)) return mr;
+         if (1 === xr.requestStatus) return Wr = async function(rr, Wr) {
+           let or = await RW(rr.appConfig);
+           for (; 1 === or.authToken.requestStatus;) await Ir(100), or = await RW(rr.appConfig);
+           const mr = or.authToken;
+           return 0 === mr.requestStatus ? dW(rr, Wr) : mr
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L163-L166` → after: `L502-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L502-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L502-L599) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L163-L166)

```diff
-     class cs {
-       constructor(ss, ws) {
-         let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = ss, this.mask = ws, this.scope = Gs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+ 
+     function RW(rr) {
+       return WW(rr, (rr => {
+         if (!gW(rr)) throw Or.create("not-registered");
+         const Wr = rr.authToken;
+         return 1 === (or = Wr).requestStatus && or.requestTime + ar < Date.now() ? Object.assign(Object.assign({}, rr), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : rr;
+         var or
+       }))
+     }
+ 
+     function gW(rr) {
+       return void 0 !== rr && 2 === rr.registrationStatus
+ ... (82 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L168-L170` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L601-L675) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L168-L170)

```diff
-       remove() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(ss)
+       return rr
+     }
+ 
+     function LW(rr) {
+       return Promise.all(rr.map((rr => rr.catch((rr => rr)))))
+     }
+ 
+     function lW(rr, Wr) {
+       const or = function(rr, Wr) {
+           let or;
+           return window.trustedTypes && (or = window.trustedTypes.createPolicy(rr, Wr)), or
+         }("firebase-js-sdk-policy", {
+           createScriptURL: KW
+         }),
+         mr = document.createElement("script"),
+         xr = `${UW}?l=${rr}&id=${Wr}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L173-L181` → after: `L678-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L678-L682) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L173-L181)

```diff
-     class Es {
-       static FromPromise(ss, ws) {
-         const Gs = new Es;
-         return ss.then((ss => {
-           Gs.notifyObservers(ss)
-         })).catch((ss => {
-           if (!ws) throw ss;
-           ws.notifyObservers(ss)
-         })), Gs
+     const FW = new class {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = rr, this.intervalMillis = Wr
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L183-L184` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L684-L685) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L183-L184)

```diff
-       get observers() {
-         return this._observers
+       getThrottleMetadata(rr) {
+         return this.throttleMetadata[rr]
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L186-L188` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L687-L688) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L186-L188)

```diff
-       constructor(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = ws, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ns(0), ss && (this._onObserverAdded = ss)
+       setThrottleMetadata(rr, Wr) {
+         this.throttleMetadata[rr] = Wr
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L190-L203` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L690-L691) · [Before (L190-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L190-L203)

```diff
-       add(ss) {
-         let ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (!ss) return null;
-         const ns = new cs(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
-         ns.unregisterOnNextCall = Gs, ws ? this._observers.unshift(ns) : this._observers.push(ns), this._onObserverAdded && this._onObserverAdded(ns), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ns, this._lastNotifiedValue);
-         const Es = us ? new WeakRef(this) : {
-           deref: () => this
-         };
-         return ns._remove = function() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const ws = Es.deref();
-           ws && (ss ? ws.remove(ns) : ws._remove(ns))
-         }, ns
+       deleteThrottleMetadata(rr) {
+         delete this.throttleMetadata[rr]
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L205-L206` → after: `L693-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L693-L715) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L205-L206)

```diff
-       addOnce(ss) {
-         return this.add(ss, void 0, void 0, void 0, !0)
+     };
+ 
+     function aW(rr) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": rr
+       })
+     }
+     async function CW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FW,
+         or = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: mr,
+         apiKey: xr,
+         measurementId: Vr
+       } = rr.options;
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L208-L211` → after: `L717-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L717-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L717-L758) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L208-L211)

```diff
-       remove(ss) {
-         if (!ss) return !1;
-         ss._remove = null;
-         return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
+       const Zr = Wr.getThrottleMetadata(mr) || {
+           backoffCount: 0,
+           throttleEndTimeMillis: Date.now()
+         },
+         dr = new fW;
+       return setTimeout((async () => {
+         dr.abort()
+       }), void 0 !== or ? or : 6e4), AW({
+         appId: mr,
+         apiKey: xr,
+         measurementId: Vr
+       }, Zr, dr, Wr)
+     }
+     async function AW(rr, Wr, or) {
+       let {
+         throttleEndTimeMillis: mr,
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L213-L216` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L760-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L760-L795) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L213-L216)

```diff
-       removeCallback(ss, ws) {
-         for (let Gs = 0; Gs < this._observers.length; Gs++) {
-           const us = this._observers[Gs];
-           if (!us._willBeUnregistered && (us.callback === ss && (!ws || ws === us.scope))) return this._deferUnregister(us), !0
+       try {
+         const Wr = await async function(rr) {
+           var Wr;
+           const {
+             appId: or,
+             apiKey: mr
+           } = rr, xr = {
+             method: "GET",
+             headers: aW(mr)
+           }, Vr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", or), Zr = await fetch(Vr, xr);
+           if (200 !== Zr.status && 304 !== Zr.status) {
+             let rr = "";
+             try {
+               const or = await Zr.json();
+               (null === (Wr = or.error) || void 0 === Wr ? void 0 : Wr.message) && (rr = or.error.message)
+             } catch (dr) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L218-L223` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L797-L802) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L218-L223)

```diff
-         return !1
-       }
-       _deferUnregister(ss) {
-         ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(ss)
-         }), 0))
+         const mr = 503 === Number(null === (dr = null === Wr || void 0 === Wr ? void 0 : Wr.customData) || void 0 === dr ? void 0 : dr.httpStatus) ? (0, Vr.r)(xr, Zr.intervalMillis, 30) : (0, Vr.r)(xr, Zr.intervalMillis),
+           nr = {
+             throttleEndTimeMillis: Date.now() + mr,
+             backoffCount: xr + 1
+           };
+         return Zr.setThrottleMetadata(Rr, nr), zW.debug(`Calling attemptFetch again in ${mr} millis`), AW(rr, nr, or, Zr)
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L225-L229` → after: `L804-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L804-L807) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L225-L229)

```diff
-       _remove(ss) {
-         let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!ss) return !1;
-         const Gs = this._observers.indexOf(ss);
-         return -1 !== Gs && (ws && this._numObserversMarkedAsDeleted--, this._observers.splice(Gs, 1), !0)
+     }
+     class fW {
+       constructor() {
+         this.listeners = []
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L231-L232` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L809-L810) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L231-L232)

```diff
-       makeObserverTopPriority(ss) {
-         this._remove(ss, !1), this._observers.unshift(ss)
+       addEventListener(rr) {
+         this.listeners.push(rr)
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L234-L235` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L812-L813) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L234-L235)

```diff
-       makeObserverBottomPriority(ss) {
-         this._remove(ss, !1), this._observers.push(ss)
+       abort() {
+         this.listeners.forEach((rr => rr()))
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L237-L246` → after: `L815-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L815-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L815-L841) · [Before (L237-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L237-L246)

```diff
-       notifyObservers(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           Gs = arguments.length > 2 ? arguments[2] : void 0,
-           us = arguments.length > 3 ? arguments[3] : void 0,
-           ns = arguments.length > 4 ? arguments[4] : void 0;
-         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
-         const cs = this._eventState;
-         cs.mask = ws, cs.target = Gs, cs.currentTarget = us, cs.skipNextObservers = !1, cs.lastReturnValue = ss, cs.userInfo = ns;
-         for (const Es of this._observers)
-           if (!Es._willBeUnregistered && (Es.mask & ws && (Es.unregisterOnNextCall && this._deferUnregister(Es), Es.scope ? cs.lastReturnValue = Es.callback.apply(Es.scope, [ss, cs]) : cs.lastReturnValue = Es.callback(ss, cs)), cs.skipNextObservers)) return !1;
+     }
+     let wW, OW;
+ 
+     function kW(rr) {
+       OW = rr
+     }
+ 
+     function hW(rr) {
+       wW = rr
+     }
+     async function cW(rr, Wr, or, mr, xr, Zr, dr) {
+       var Rr;
+       const gr = CW(rr);
+       gr.then((Wr => {
+         or[Wr.measurementId] = Wr.appId, rr.options.measurementId && Wr.measurementId !== rr.options.measurementId && zW.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Wr.measurement … [truncated]
+       })).catch((rr => zW.error(rr))), Wr.push(gr);
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L249-L256` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L857-L858) · [Before (L249-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L249-L256)

```diff
-       notifyObserver(ss, ws) {
-         let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ws), ss._willBeUnregistered) return;
-         const us = this._eventState;
-         us.mask = Gs, us.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(ws, us)
-       }
-       hasObservers() {
-         return this._observers.length - this._numObserversMarkedAsDeleted > 0
+       _delete() {
+         return delete GW[this.app.options.appId], Promise.resolve()
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L258-L261` → after: `L860-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L860-L881) · [Before (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L258-L261)

```diff
-       clear() {
-         for (; this._observers.length;) {
-           const ss = this._observers.pop();
-           ss && (ss._remove = null)
+     }
+     let GW = {},
+       tW = [];
+     const eW = {};
+     let IW, vW, MW = "dataLayer",
+       JW = "gtag",
+       qW = !1;
+ 
+     function HW(rr) {
+       if (qW) throw pW.create("already-initialized");
+       rr.dataLayerName && (MW = rr.dataLayerName), rr.gtagName && (JW = rr.gtagName)
+     }
+ 
+     function uW(rr, Wr, or) {
+       ! function() {
+         const rr = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L263` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L883-L888) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L263)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }();
+       const mr = rr.options.appId;
+       if (!mr) throw pW.create("no-app-id");
+       if (!rr.options.apiKey) {
+         if (!rr.options.measurementId) throw pW.create("no-api-key");
+         zW.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${rr.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L265-L266` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L890-L911) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L265-L266)

```diff
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
+       if (null != GW[mr]) throw pW.create("already-exists", {
+         id: mr
+       });
+       if (!qW) {
+         ! function(rr) {
+           let Wr = [];
+           Array.isArray(window[rr]) ? Wr = window[rr] : window[rr] = Wr
+         }(MW);
+         const {
+           wrappedGtag: rr,
+           gtagCore: Wr
+         } = function(rr, Wr, or, mr, xr) {
+           let Vr = function() {
+             for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+             window[mr].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L268-L270` → after: `L913-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L913-L930) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L268-L270)

```diff
-       clone() {
-         const ss = new Es;
-         return ss._observers = this._observers.slice(0), ss
+       GW[mr] = cW(rr, tW, eW, Wr, IW, MW, or);
+       return new bW(rr)
+     }
+ 
+     function TW() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.I)();
+       rr = (0, Vr.J)(rr);
+       const Wr = (0, mr.y)(rr, NW);
+       return Wr.isInitialized() ? Wr.getImmediate() : YW(rr)
+     }
+ 
+     function YW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const or = (0, mr.y)(rr, NW);
+       if (or.isInitialized()) {
+         const rr = or.getImmediate();
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L272-L275` → after: `L932-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L932-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L932-L942) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L272-L275)

```diff
-       hasSpecificMask() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const ws of this._observers)
-           if (ws.mask & ss || ws.mask === ss) return !0;
+       return or.initialize({
+         options: Wr
+       })
+     }
+     async function sW() {
+       if ((0, Vr.Q)()) return !1;
+       if (!(0, Vr.l)()) return !1;
+       if (!(0, Vr.U)()) return !1;
+       try {
+         return await (0, Vr.cb)()
+       } catch (rr) {
```

#### 33. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L279-L295` → after: `L946-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L946-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L946-L993) · [Before (L279-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L279-L295)

```diff
-   },
-   68203: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       AsyncLoop: () => us.c,
-       RegisterTools: () => us.g,
-       Tools: () => us.h,
-       className: () => us.i
-     });
-     var us = Gs(44603);
-     (0, us.g)()
-   },
-   41135: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       c: () => ns
-     });
- ... (1 more removed lines; see GitHub link above)
+ 
+     function yW(rr, Wr, or) {
+       rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
+         if (mr && mr.global) return rr("set", {
+           screen_name: or
+         }), Promise.resolve();
+         rr("config", await Wr, {
+           update: !0,
+           screen_name: or
+         })
+       }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
+     }
+     async function iW(rr) {
+       return rr = (0, Vr.J)(rr), async function(rr, Wr) {
+         const or = await Wr;
+         return new Promise(((Wr, mr) => {
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L298` → after: `L996-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L996-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L996-L1015) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L298)

```diff
-       us[ss] = ws
+       rr = (0, Vr.J)(rr), async function(rr, Wr) {
+         const or = await rr;
+         window[`ga-disable-${or}`] = !Wr
+       }(GW[rr.app.options.appId], Wr).catch((rr => zW.error(rr)))
+     }
+ 
+     function Wo(rr) {
+       vW ? vW("set", rr) : hW(rr)
+     }
+ 
+     function oo(rr, Wr, or, mr) {
+       rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr, xr) {
+         if (xr && xr.global) rr("event", or, mr);
+         else {
+           const xr = await Wr;
+           rr("event", or, Object.assign(Object.assign({}, mr), {
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L302` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/306.js#L1019) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/306.js#L302)

```diff
-       return us[ss]
+       vW ? vW("consent", "update", rr) : kW(rr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L14` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/307.js#L5-L4026) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/307.js#L4-L14)

```diff
-   41189: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       Color3: () => us.d,
-       d: () => us.e
-     });
-     var us = Gs(41193);
-     (0, us.i)()
-   }
- };
- Object.freeze(modules);
- for (const ss in modules) Object.freeze(modules[ss]);
+     41900: (rr, Wr, or) => {
+         or.r(Wr), or.d(Wr, {
+           ActionCodeOperation: () => Sr,
+           ActionCodeURL: () => iW,
+           AuthCredential: () => eW,
+           AuthErrorCodes: () => zr,
+           EmailAuthCredential: () => uW,
+           EmailAuthProvider: () => jW,
+           FacebookAuthProvider: () => mo,
+           FactorId: () => Rr,
+           GithubAuthProvider: () => Vo,
+           GoogleAuthProvider: () => xo,
+           OAuthCredential: () => YW,
+           OAuthProvider: () => oo,
+           OperationType: () => nr,
+           PhoneAuthCredential: () => yW,
+ ... (4006 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L40` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L4-L40)

```diff
-   68229: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       DEVTOOLS_SHADERS: () => cs,
-       registerDevtoolsShader: () => Es
-     });
-     var us = Gs(44377),
-       ns = Gs(41203);
-     const cs = {
-       devtoolsNormal: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,ns.g)(ss,"position","vec3")}\n\t\t\t${(0,ns.g)(ss,"normal","vec3")}\n\t\t\t${(0,ns.Eb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,ns.Eb)(ss,"world","mat4")}\n\t\t\t${(0,ns.Kb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ns.Ob)(ss,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,ns.Kb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,ns.V)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,ns.I)(ss,"vec3","normalColor",`abs(${(0,ns.W)(ss,"vNormal")})`)}\n\t\t\t\t${(0,ns.S)(ss)} = ${(0,ns.p)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(ss) {
-         return {
- ... (21 more removed lines; see GitHub link above)
+   41910: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L6-L12) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L42)

```diff
-       Ab: () => os,
+       $: () => jW,
+       $b: () => Or,
+       $e: () => Mo,
+       Ac: () => gr,
+       Ad: () => Br,
+       Ae: () => Qo,
+       Af: () => wo,
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L48` → after: `L25-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L25-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L25-L43) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L45-L48)

```diff
-       F: () => Us,
-       Gb: () => es,
-       I: () => Zs,
-       Kb: () => Qs,
+       Ec: () => HW,
+       Ed: () => lr,
+       Fd: () => cr,
+       Fe: () => yo,
+       Gd: () => hr,
+       Ge: () => Yo,
+       Gg: () => No,
+       H: () => Ar,
+       Hc: () => Mr,
+       Hf: () => om,
+       Ib: () => EW,
+       If: () => xm,
+       Jc: () => ur,
+       Jd: () => Gr,
+       K: () => wr,
+       Ke: () => bo,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L50` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L45-L49) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L50)

```diff
-       N: () => Hs,
+       Mb: () => dW,
+       Mc: () => YW,
+       Md: () => BW,
+       Nb: () => xr,
+       Nd: () => Rr,
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L51-L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L52)

```diff
-       Ob: () => Cs,
+       Oe: () => to,
+       Of: () => Vm,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L55-L61` → after: `L58-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L58-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L58-L82) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L55-L61)

```diff
-       Sb: () => Os,
-       U: () => hs,
-       V: () => ms,
-       W: () => Is,
-       Z: () => Bs,
-       _: () => Ws,
-       cb: () => ns,
+       Se: () => Go,
+       Sf: () => io,
+       T: () => qr,
+       Tc: () => nW,
+       Td: () => UW,
+       Vb: () => yr,
+       Vd: () => uW,
+       We: () => jo,
+       Wf: () => Fo,
+       X: () => gm,
+       Xc: () => Cr,
+       Yf: () => zo,
+       Zb: () => ro,
+       Zc: () => gW,
+       Zd: () => vr,
+       Ze: () => co,
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L64-L68` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L88-L101) · [Before (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L64-L68)

```diff
-       g: () => ks,
-       gb: () => Ls,
-       hb: () => vs,
-       j: () => Fs,
-       jb: () => Ds,
+       ed: () => oW,
+       eg: () => vo,
+       fe: () => rW,
+       gc: () => ir,
+       gf: () => qo,
+       hd: () => ar,
+       i: () => tr,
+       ib: () => PW,
+       id: () => Kr,
+       ie: () => jr,
+       ig: () => Ko,
+       jc: () => WW,
+       jf: () => Jo,
+       k: () => Xo,
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L71` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L112-L113) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L71)

```diff
-       p: () => bs,
+       nf: () => Co,
+       od: () => Fr,
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L74-L78` → after: `L122-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L122-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L122-L143) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L74-L78)

```diff
-       sb: () => Vs,
-       t: () => ts,
-       w: () => Rs,
-       wb: () => gs,
-       z: () => Ps
+       re: () => go,
+       rf: () => Oo,
+       sc: () => VW,
+       sg: () => ao,
+       tb: () => xo,
+       td: () => Ur,
+       u: () => qW,
+       uc: () => Dr,
+       ue: () => Zm,
+       vf: () => Ao,
+       vg: () => Lo,
+       wc: () => pr,
+       we: () => rm,
+       wg: () => so,
+       x: () => Hr,
+       xb: () => Ir,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L81-L82` → after: `L861-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L861-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L861-L912) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L81-L82)

```diff
-       GLSL: 0,
-       WGSL: 1
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+       ParticleBurst: 320,
+ ... (36 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L86` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L917) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L86)

```diff
-       return ss === us.WGSL
+       return no.buffer !== rr.buffer && (no = new Uint8Array(rr.buffer)), no
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L90-L101` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L921-L924) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L90-L101)

```diff
-       return ns(ss) ? Gs : ws
-     }
-     const Es = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
+       const mr = rr.vn(66, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L103-L107` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L926-L929) · [Before (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L103-L107)

```diff
-     function Ks(ss, ws) {
-       if (!ns(ss)) return ws;
-       const Gs = Es.get(ws);
-       if (!Gs) throw new Error(`No WGSL name for shader type "${ws}"`);
-       return Gs
+     function Bo(rr, Wr, or) {
+       const mr = rr.vn(67, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L110-L112` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L932-L935) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L110-L112)

```diff
-     function bs(ss, ws) {
-       for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
-       return `${Ks(ss,ws)}(${us.join(", ")})`
+     function No(rr, Wr, or) {
+       const mr = rr.vn(68, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L115-L116` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L938-L942) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L115-L116)

```diff
-     function os(ss, ws) {
-       return bs(ss, "int", ws)
+     function Uo(rr, Wr, or, mr) {
+       const xr = rr.vn(69, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L120` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L946-L949) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L120)

```diff
-       return ns(ss) ? `var ${Gs}: ${Ks(ss,ws)} = ${us};` : `${qs(ss,cs)}${ws} ${Gs} = ${us};`
+       const Vr = rr.vn(128, Wr, 4 + xr.length);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint8(Vr + 0, or), Zr.setUint16(Vr + 2, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 4), !0
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L124` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L953-L955) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L124)

```diff
-       return ns(ss) ? `var ${Gs}: ${Ks(ss,ws)};` : `${ws} ${Gs};`
+       const mr = rr.vn(131, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setInt32(mr + 0, or, !0), !0
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L127-L128` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L958-L961) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L127-L128)

```diff
-     function Ps(ss, ws, Gs, us) {
-       return ns(ss) ? `const ${Gs}: ${Ks(ss,ws)} = ${us};` : `const ${ws} ${Gs} = ${us};`
+     function po(rr, Wr, or) {
+       const mr = rr.vn(132, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L135` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L964-L967) · [Before (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L131-L135)

```diff
-     function xs(ss, ws, Gs, us, cs) {
-       if (ns(ss)) {
-         return `fn ${Gs}(${us.map((ws=>`${ws.name}: ${Ks(ss,ws.type)}`)).join(", ")}) -> ${Ks(ss,ws)} {${cs}}`
-       }
-       return `${ws} ${Gs}(${us.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${cs}}`
+     function Ko(rr, Wr, or) {
+       const mr = rr.vn(133, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L138-L139` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L970-L973) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L138-L139)

```diff
-     function qs(ss, ws) {
-       return !ws || ns(ss) ? "" : `${ws} `
+     function Lo(rr, Wr, or) {
+       const mr = rr.vn(144, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L142-L143` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L976-L980) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L142-L143)

```diff
-     function ks(ss, ws, Gs, us) {
-       return ns(ss) ? `attribute ${ws}: ${Ks(ss,Gs)};` : `attribute ${qs(ss,us)}${Gs} ${ws};`
+     function Qo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(145, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), Zr.setInt32(Vr + 8, xr, !0), !0
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L147` → after: `L984-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L984-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L984-L987) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L147)

```diff
-       return ns(ss) ? `varying ${ws}: ${Ks(ss,Gs)};` : `varying ${qs(ss,us)}${Gs} ${ws};`
+       const xr = rr.vn(256, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint16(xr + 0, or, !0), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L151` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L991-L993) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L151)

```diff
-       return ns(ss) ? `uniform ${ws}: ${Ks(ss,Gs)};` : `uniform ${Gs} ${ws};`
+       const mr = rr.vn(258, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L154-L155` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L996-L1003) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L154-L155)

```diff
-     function ls(ss) {
-       return ns(ss) ? "vertexOutputs.position" : "gl_Position"
+     function Co(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+       const gr = rr.vn(320, Wr, 48 + Rr.length);
+       if (gr < 0) return !1;
+       const Xr = rr.view;
+       Xr.setUint32(gr + 0, or, !0), Xr.setUint16(gr + 4, mr, !0), Xr.setUint16(gr + 6, xr, !0), Xr.setUint32(gr + 8, Vr, !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
+       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L158-L159` → after: `L1006-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1006-L1013) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L158-L159)

```diff
-     function Cs(ss, ws) {
-       return ns(ss) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${ws}}` : `void main() {${ws}}`
+     function Ao(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+       const gr = rr.vn(321, Wr, 48 + Rr.length);
+       if (gr < 0) return !1;
+       const Xr = rr.view;
+       Xr.setUint32(gr + 0, or, !0), Xr.setInt32(gr + 4, mr, !0), Xr.setUint16(gr + 8, xr, !0), Xr.setUint16(gr + 10, Vr, !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
+       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L162-L163` → after: `L1016-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1016-L1023) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L162-L163)

```diff
-     function ms(ss, ws) {
-       return ns(ss) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${ws}}` : `void main() {${ws}}`
+     function fo(rr, Wr, or, mr, xr, Vr, Zr) {
+       const dr = rr.vn(322, Wr, 44 + Zr.length);
+       if (dr < 0) return !1;
+       const Rr = rr.view;
+       Rr.setUint32(dr + 0, or, !0), Rr.setUint32(dr + 4, mr, !0);
+       for (let gr = 0; gr < 3; gr++) Rr.setFloat64(dr + 8 + 8 * gr, xr[gr], !0);
+       for (let gr = 0; gr < 3; gr++) Rr.setFloat32(dr + 32 + 4 * gr, Vr[gr], !0);
+       return So(Rr).set(Zr, Rr.byteOffset + dr + 44), !0
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L167-L170` → after: `L1027-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1027-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1027-L1080) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L167-L170)

```diff
-       if (ns(ss)) {
-         return [`var ${ws}Sampler: sampler;`, `var ${ws}: ${"2dArray"===Gs?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
-       }
-       return `uniform highp ${"2dArray"===Gs?"sampler2DArray":"sampler2D"} ${ws};`
+       const mr = rr.vn(323, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
+     }
+ 
+     function Oo(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(324, Wr, 32 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       dr.setUint32(Zr + 0, or, !0), dr.setUint32(Zr + 4, mr, !0);
+       for (let Rr = 0; Rr < 3; Rr++) dr.setFloat64(Zr + 8 + 8 * Rr, xr[Rr], !0);
+       return So(dr).set(Vr, dr.byteOffset + Zr + 32), !0
+     }
+ 
+     function ko(rr, Wr) {
+       return !(rr.vn(325, Wr, 0) < 0)
+ ... (38 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L174` → after: `L1084-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1084-L1086) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L174)

```diff
-       return ns(ss) ? `textureSample(${ws}, ${ws}Sampler, ${Gs})` : `texture2D(${ws}, ${Gs})`
+       const mr = rr.vn(388, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L177-L182` → after: `L1089-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1089-L1093) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L177-L182)

```diff
-     function Ds(ss, ws, Gs, us, cs) {
-       if (ns(ss)) {
-         return `${cs?"textureSampleLevel":"textureSample"}(${ws}, ${ws}Sampler, ${Gs}, ${os(ss,`round(${us})`)}${cs?`, ${cs}`:""})`
-       }
-       const Es = bs(ss, "vec3", Gs, us);
-       return cs ? `textureLod(${ws}, ${Es}, ${cs})` : `texture(${ws}, ${Es})`
+     function eo(rr, Wr, or, mr) {
+       const xr = rr.vn(389, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L186` → after: `L1096-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1096-L1100) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L185-L186)

```diff
-     function ys(ss) {
-       return ns(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+     function Io(rr, Wr, or, mr) {
+       const xr = rr.vn(390, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L189-L194` → after: `L1103-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1103-L1107) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L189-L194)

```diff
-     function Fs(ss) {
-       return ns(ss) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
-       }
+     function vo(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(391, Wr, 12);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint8(Zr + 8, xr), dr.setUint8(Zr + 9, Vr), !0
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L198` → after: `L1110-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1110-L1113) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L197-L198)

```diff
-     function zs(ss, ws) {
-       return ns(ss) ? `vertexInputs.${ws}` : ws
+     function Mo(rr, Wr, or) {
+       const mr = rr.vn(392, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L201-L202` → after: `L1116-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1116-L1120) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L201-L202)

```diff
-     function Os(ss, ws) {
-       return ns(ss) ? `vertexOutputs.${ws}` : ws
+     function Jo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(393, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint16(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L205-L206` → after: `L1123-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1123-L1131) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L205-L206)

```diff
-     function Is(ss, ws) {
-       return ns(ss) ? `fragmentInputs.${ws}` : ws
+     function qo(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
+       const Sr = rr.vn(394, Wr, 56 + nr.length);
+       if (Sr < 0) return !1;
+       const Er = rr.view;
+       Er.setUint32(Sr + 0, or, !0), Er.setUint16(Sr + 4, mr, !0), Er.setUint8(Sr + 6, xr), Er.setUint8(Sr + 7, Vr);
+       for (let Br = 0; Br < 3; Br++) Er.setFloat64(Sr + 8 + 8 * Br, Zr[Br], !0);
+       Er.setFloat32(Sr + 32, dr, !0), Er.setInt32(Sr + 36, Rr, !0);
+       for (let Br = 0; Br < 3; Br++) Er.setFloat32(Sr + 40 + 4 * Br, gr[Br], !0);
+       return Er.setFloat32(Sr + 52, Xr, !0), So(Er).set(nr, Er.byteOffset + Sr + 56), !0
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L209-L210` → after: `L1134-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1134-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1134-L1144) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L209-L210)

```diff
-     function es(ss, ws) {
-       return ns(ss) ? `uniforms.${ws}` : ws
+     function Ho(rr, Wr, or) {
+       const mr = rr.vn(398, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
+     }
+ 
+     function uo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(399, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint32(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L214` → after: `L1148-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1148-L1150) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L214)

```diff
-       return ns(ss) ? `frame.${ws}` : Gs
+       const mr = rr.vn(448, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setFloat32(mr + 0, or, !0), !0
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L217-L218` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1153-L1158) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L217-L218)

```diff
-     function Hs(ss) {
-       return ns(ss) ? "scene.vEyePosition" : "vEyePosition"
+     function Yo(rr, Wr, or, mr) {
+       const xr = rr.vn(450, Wr, 12);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 2; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setUint8(xr + 8, mr), !0
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L221-L222` → after: `L1161-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1161-L1165) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L221-L222)

```diff
-     function Ts(ss) {
-       return ns(ss) ? "mesh.visibility" : "visibility"
+     function so(rr, Wr, or, mr) {
+       const xr = rr.vn(452, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L225-L226` → after: `L1168-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1168-L1172) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L225-L226)

```diff
-     function hs(ss) {
-       return ns(ss) ? "fragmentInputs.position" : "gl_FragCoord"
+     function yo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(454, Wr, 4);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint8(Vr + 0, or), Zr.setUint8(Vr + 1, mr), Zr.setUint8(Vr + 2, xr), !0
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L230` → after: `L1175-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1175-L1180) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L229-L230)

```diff
-     function Ss(ss) {
-       return ns(ss) ? "fragmentOutputs.color" : "gl_FragColor"
+     function io(rr, Wr, or, mr) {
+       const xr = rr.vn(455, Wr, 40);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 9; Zr++) Vr.setInt32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setUint32(xr + 36, mr, !0), !0
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L233-L234` → after: `L1183-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1183-L1187) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L233-L234)

```diff
-     function ts(ss, ws) {
-       return ns(ss) ? `dpdx(${ws})` : `dFdx(${ws})`
+     function Po(rr, Wr, or, mr) {
+       const xr = rr.vn(456, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L238` → after: `L1190-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1190-L1196) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L237-L238)

```diff
-     function Rs(ss, ws) {
-       return ns(ss) ? `dpdy(${ws})` : `dFdy(${ws})`
+     function jo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(457, Wr, 16);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       for (let dr = 0; dr < 3; dr++) Zr.setInt32(Vr + 0 + 4 * dr, or[dr], !0);
+       for (let dr = 0; dr < 3; dr++) Zr.setInt8(Vr + 12 + 1 * dr, mr[dr]);
+       return Zr.setUint8(Vr + 15, xr), !0
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L242` → after: `L1199-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1199-L1204) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L241-L242)

```diff
-     function Ws(ss, ws) {
-       return ns(ss) ? `inverseSqrt(${ws})` : `inversesqrt(${ws})`
+     function rm(rr, Wr, or, mr) {
+       const xr = rr.vn(458, Wr, 16);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 3; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setFloat32(xr + 12, mr, !0), !0
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L246` → after: `L1208-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1208-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1208-L1211) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L246)

```diff
-       return ns(ss) ? `select(${us}, ${Gs}, ${ws})` : `((${ws}) ? (${Gs}) : (${us}))`
+       const xr = rr.vn(530, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L249-L250` → after: `L1214-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1214-L1218) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L249-L250)

```diff
-     function Ls(ss, ws, Gs) {
-       return ns(ss) ? `((${ws}) - (${Gs}) * floor((${ws}) / (${Gs})))` : `mod(${ws}, ${Gs})`
+     function om(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(531, Wr, 12 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L253-L254` → after: `L1221-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1221-L1225) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L253-L254)

```diff
-     function ps(ss, ws, Gs) {
-       return ns(ss) ? `${ws} = vec4f(${Gs}, ${ws}.a);` : `${ws}.rgb = ${Gs};`
+     function mm(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(532, Wr, 12 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setInt32(Zr + 0, or, !0), dr.setInt32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L258` → after: `L1228-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1228-L1232) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L257-L258)

```diff
-     function vs(ss, ws, Gs) {
-       return ns(ss) ? `${ws} = vec4f(${ws}.rgb * (${Gs}), ${ws}.a);` : `${ws}.rgb *= ${Gs};`
+     function xm(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(533, Wr, 8 + xr.length);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 8), !0
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L261-L262` → after: `L1235-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1235-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1235-L1260) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L261-L262)

```diff
-     function Ys(ss, ws, Gs) {
-       return ns(ss) ? `${ws} = vec4f(${Gs}, ${ws}.w);` : `${ws}.xyz = ${Gs};`
+     function Vm(rr, Wr) {
+       return !(rr.vn(576, Wr, 0) < 0)
+     }
+ 
+     function Zm(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(577, Wr, 36 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       dr.setUint8(Zr + 0, or);
+       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 4 + 1 * Rr, mr[Rr]);
+       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 20 + 1 * Rr, xr[Rr]);
+       return So(dr).set(Vr, dr.byteOffset + Zr + 36), !0
+     }
+ 
+     function dm(rr, Wr, or, mr) {
+       const xr = rr.vn(578, Wr, 4 + mr.length);
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L270-L271` → after: `L1263-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1263-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1263-L1400) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersRepository : us.ShadersRepositoryWGSL
+       constructor(rr, Wr) {
+         this.core = rr, this.afterCall = Wr
+       }
+       canModify(rr, Wr, or) {
+         const mr = this.core.orr(rr, Wr, or);
+         return this.afterCall(), mr
+       }
+       terrainBlocked(rr, Wr, or, mr, xr) {
+         const Vr = this.core.aWr(rr, Wr, or, mr, xr);
+         return this.afterCall(), Vr
+       }
+       LS(rr, Wr, or, mr) {
+         const xr = this.core.EN(rr, Wr, or, mr);
+         return this.afterCall(), xr
+       }
+       blockData(rr, Wr, or) {
+ ... (122 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L273-L274` → after: `L1402-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1402-L1404) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersStore : us.ShadersStoreWGSL
+       passTimings(rr) {
+         const Wr = this.core.Irr(rr);
+         return this.afterCall(), Wr
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L276-L277` → after: `L1406-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/308.js#L1406-L1408) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/308.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.IncludesShadersStore : us.IncludesShadersStoreWGSL
+       drawCensus() {
+         const rr = this.core.Srr();
+         return this.afterCall(), rr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   45495: (ss, ws, Gs) => {
+   41956: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       noaDevTools: () => Us
+       b: () => Rr,
+       d: () => dr,
+       h: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L37` → after: `L10-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L10-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L10-L79) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L8-L37)

```diff
-     var us = Gs(41435),
-       ns = Gs(41416),
-       cs = Gs(2998),
-       Es = Gs(2090),
-       Ks = Gs(45275);
- 
-     function bs(ss) {
-       const {
-         Vo: ws
-       } = ss, Gs = ws.engine, us = {
-         width: Gs.getRenderWidth(),
-         height: Gs.getRenderHeight()
-       };
-       return {
-         canvas: Gs.getRenderingCanvas(),
-         maxTextureSize: Gs.getCaps().maxTextureSize,
- ... (14 more removed lines; see GitHub link above)
+     var mr = or(41960),
+       xr = or(6995),
+       Vr = or(41963);
+ 
+     function Zr(rr) {
+       return rr.payloadKind === xr.Ac.Msgpack ? (0, mr.d)(rr.payload) : void 0
+     }
+ 
+     function dr(rr, Wr) {
+       if (Wr.payloadKind === xr.Ac.Bytes || Wr.payloadKind === xr.Ac.MsgpackBin) return (0, Vr.c)(rr, Wr.payload)
+     }
+ 
+     function Rr(rr) {
+       return null !== rr && "object" === typeof rr
+     }
+   },
+ ... (54 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L41` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L93-L99) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L41)

```diff
-     var os = Gs(37145);
+   },
+   41960: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       e: () => Xr
+     });
+     const mr = new TextDecoder;
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L43-L79` → after: `L101-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L101-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L101-L251) · [Before (L43-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L43-L79)

```diff
-     function Zs(ss, ws) {
-       let {
-         width: os,
-         height: Zs,
-         colouring: Us
-       } = ws;
-       const Ps = "normals" === Us,
-         xs = "depth" === Us;
-       return new Promise((ws => {
-         try {
-           const qs = (0, cs.i)();
-           if (qs.Vo.Mx) return "screenshot" !== ss || null !== Us ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void ws()) : void(0, Ks.g)(bs(qs), os, Zs).finally(ws);
-           const ks = qs.Vo.engine,
-             Qs = qs.Vo.RY(),
-             Ms = os,
-             ls = Zs;
- ... (21 more removed lines; see GitHub link above)
+     function xr(rr) {
+       const Wr = new Vr(rr),
+         or = Wr.value();
+       if (Wr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Wr.at} bytes after the value`);
+       return or
+     }
+     class Vr {
+       constructor(rr) {
+         this.bytes = rr, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(rr.buffer, rr.byteOffset, rr.byteLength)
+       }
+       value() {
+         const rr = this.u8();
+         if (rr <= 127) return rr;
+         if (rr >= 224) return rr - 256;
+         if (rr >= 128 && rr <= 143) return this.map(15 & rr);
+         if (rr >= 144 && rr <= 159) return this.array(15 & rr);
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L81-L128` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L253-L256) · [Before (L81-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L81-L128)

```diff
-             if (Ps) {
-               const ss = [],
-                 ws = [];
-               ms.forEach((Gs => {
-                 const us = Gs.name.toLowerCase(),
-                   ns = Gs.P_().boundingBox.center,
-                   cs = Qs.activeCamera.position.subtract(ns).length();
-                 us.includes("sky") || us.includes("background") || us.includes("environment") || cs > 1e3 ? ws.push(Gs) : ss.push(Gs)
-               })), Us("devtoolsNormal", qs);
-               const Gs = new bs("normalMaterial", Qs, "devtoolsNormal", {
-                 attributes: ["position", "normal"],
-                 uniforms: ["worldViewProjection", "world"],
-                 shaderLanguage: qs
-               });
-               Us("devtoolsWhite", qs);
-               const us = new bs("whiteMaterial", Qs, "devtoolsWhite", {
- ... (32 more removed lines; see GitHub link above)
+             if (12 === rr) {
+               const rr = this.view.getUint32(or, !1),
+                 Wr = 4294967296 * this.view.getInt32(or + 4, !1) + this.view.getUint32(or + 8, !1);
+               return new Date(1e3 * Wr + rr / 1e6)
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L130-L145` → after: `L258-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L258-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L258-L297) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L130-L145)

```diff
-             if ((0, us.f)(Qs.meshes, !0), gs = !0, "glb" === ss && (rs = (0, ns.b)(Qs.meshes)), "screenshot" === ss) {
-               let ss = `bloxd-screenshot-${Ms}x${ls}-${Date.now()}.png`;
-               Ps ? ss = `bloxd-screenshot-normals-${Ms}x${ls}-${Date.now()}.png` : xs && (ss = `bloxd-screenshot-depth-${Ms}x${ls}-${Date.now()}.png`), Ks(ks, Qs.activeCamera, {
-                 width: Ms,
-                 height: ls
-               }, (function(Gs) {
-                 Ds(), fetch(Gs).then((function(ss) {
-                   return ss.blob()
-                 })).then((function(Gs) {
-                   (0, Es.downloadBlob)(Gs, ss), ws()
-                 })).catch((function(ss) {
-                   console.error("Error processing screenshot:", ss), ws()
-                 }))
-               }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
-                 console.error("Screenshot timed out"), Ds(), ws()
-               }))
+           }
+           throw new Error(`msgpack: ext type ${Wr} of ${rr} bytes`)
+         }
+       }
+     }
+     const Zr = new TextEncoder,
+       dr = -(2n ** 63n),
+       Rr = 2n ** 63n - 1n,
+       gr = 2n ** 64n - 1n;
+ 
+     function Xr(rr) {
+       const Wr = new nr;
+       return Wr.value(rr, 0), Wr.bytes()
+     }
+     class nr {
+       constructor() {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L147-L221` → after: `L299-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L299-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L299-L305) · [Before (L147-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L147-L221)

```diff
-               let ss = "Zq";
-               Ps ? ss = "scene-normals" : xs && (ss = "scene-depth"), Ps || xs ? setTimeout((() => {
-                 (async function() {
-                   const {
-                     StandardMaterial: ss
-                   } = await Promise.all([Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(326), Gs.e(336), Gs.e(335), Gs.e(311)]).then((() => Gs(44775))), {
-                     Color3: ws
-                   } = await Promise.all([Gs.e(305), Gs.e(307)]).then((() => Gs(41189))), us = [], ns = [];
-                   if (ms.forEach((ss => {
-                       const ws = ss.name.toLowerCase(),
-                         Gs = ss.P_().boundingBox.center,
-                         cs = Qs.activeCamera.position.subtract(Gs).length();
-                       ws.includes("sky") || ws.includes("background") || ws.includes("environment") || cs > 1e3 ? ns.push(ss) : us.push(ss)
-                     })), Ps) us.forEach(((Gs, us) => {
-                     const ns = Gs.getVerticesData("normal");
-                     if (ns) {
- ... (59 more removed lines; see GitHub link above)
+               var or, mr;
+               if (Object.getPrototypeOf(rr) !== Object.prototype && null !== Object.getPrototypeOf(rr)) throw new Error(`msgpack: can't encode a ${null!==(or=null===(mr=rr.constructor)||void 0===mr?void 0:mr.name)&&void 0!==or?or:"object"}`);
+               {
+                 const or = Object.keys(rr);
+                 this.head(or.length, 222, 128, 222, 223);
+                 for (const mr of or) this.string(mr), this.value(rr[mr], Wr + 1)
+               }
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L223-L227` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L307-L309) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L223-L227)

```diff
-           })).catch((ss => {
-             console.error("Error downloading the scene:", ss), ws()
-           }))
-         } catch (qs) {
-           console.error("Error taking screenshot:", qs), ws()
+             return;
+           default:
+             throw new Error("msgpack: can't encode a " + typeof rr)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L229` → after: `L311-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L311-L342) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L229)

```diff
-       }))
+       }
+       number(rr) {
+         Number.isInteger(rr) && rr >= -2147483648 && rr <= 4294967295 ? rr >= 0 ? rr < 128 ? this.u8(rr) : rr < 256 ? (this.u8(204), this.u8(rr)) : rr < 65536 ? (this.u8(205), this.u16(rr)) : (this.u8(206), this.u32(rr)) : rr >= -32 ? this.u8(rr + 256) : rr >= -128 ? (this.u8(208 … [truncated]
+       }
+       bigint(rr) {
+         const Wr = rr >= dr && rr <= Rr;
+         if (!Wr && (rr < 0n || rr > gr)) throw new Error("msgpack: a BigInt past 64 bits");
+         this.u8(Wr ? 211 : 207), this.room(8), Wr ? this.view.setBigInt64(this.at, rr, !1) : this.view.setBigUint64(this.at, rr, !1), this.at += 8
+       }
+       string(rr) {
+         const Wr = Zr.encode(rr);
+         this.head(Wr.length, 217, 160, 218, 219), this.room(Wr.length), this.buf.set(Wr, this.at), this.at += Wr.length
+       }
+       head(rr, Wr, or, mr, xr) {
+         or >= 0 && rr < (160 === or ? 32 : 16) ? this.u8(or | rr) : Wr !== mr && rr < 256 ? (this.u8(Wr), this.u8(rr)) : rr < 65536 ? (this.u8(mr), this.u16(rr)) : (this.u8(xr), this.u32(rr))
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L231-L233` → after: `L344-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L344-L355) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L231-L233)

```diff
-     const Us = new class {
-       constructor() {
-         this.tools = os.ALL_DEV_TOOLS
+   },
+   41963: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr
+     });
+     var mr = or(41947);
+     const xr = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class Vr {
+       constructor(rr) {
+         this.buf = rr, this.at = 0, this.view = null
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L235-L236` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L357-L358) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L235-L236)

```diff
-       downloadScene(ss, ws) {
-         return Zs(ss, ws)
+       bool() {
+         return 0 !== this.u8()
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L238-L242` → after: `L360-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L360-L368) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L238-L242)

```diff
-       async setAmbientLightIntensity(ss) {
-         const {
-           Color3: ws
-         } = await Promise.all([Gs.e(305), Gs.e(307)]).then((() => Gs(41189)));
-         (0, cs.i)().Vo.RY().ambientColor = ws.FromArray([ss, ss, ss])
+       long() {
+         let rr = this.u8(),
+           Wr = 127 & rr,
+           or = 128;
+         for (; 128 & rr;) {
+           if (or > 2 ** 63) throw new RangeError("avro: varint too long");
+           rr = this.u8(), Wr += (127 & rr) * or, or *= 128
+         }
+         return Wr % 2 === 1 ? -(Wr + 1) / 2 : Wr / 2
```

#### 14. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L244-L247` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L370-L372) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L244-L247)

```diff
-       capturePhoto(ss, ws, Gs) {
-         return function(ss, ws, Gs, us) {
-           return (0, Ks.e)(bs(ss), ws, Gs, us)
-         }((0, cs.i)(), ss, ws, Gs)
+       float() {
+         const rr = this.take(4);
+         return this.floats().getFloat32(rr, !0)
```

#### 15. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L249-L250` → after: `L374-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L374-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L374-L447) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, Ks.k)(bs((0, cs.i)()))
+       double() {
+         const rr = this.take(8);
+         return this.floats().getFloat64(rr, !0)
+       }
+       str() {
+         const rr = this.size(),
+           Wr = this.take(rr),
+           or = Wr + rr;
+         if (rr <= 32) {
+           let rr = "";
+           for (let mr = Wr; mr < or; mr++) {
+             const Vr = this.buf[mr];
+             if (Vr >= 128) return xr.decode(this.buf.subarray(Wr, or));
+             rr += String.fromCharCode(Vr)
+           }
+           return rr
+ ... (58 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L254` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L457) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L254)

```diff
-   45275: (ss, ws, Gs) => {
+   41947: (rr, Wr, or) => {
```

#### 17. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L257-L258` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L472-L484) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L257-L258)

```diff
-       g: () => os,
-       k: () => bs
+       gb: () => Cr,
+       i: () => zr,
+       ib: () => Br,
+       jb: () => pr,
+       l: () => Dr,
+       n: () => Qr,
+       nb: () => Nr,
+       o: () => mr,
+       q: () => Vr,
+       rb: () => Rr,
+       u: () => Kr,
+       ub: () => fr,
+       y: () => Sr
```

#### 18. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L260-L291` → after: `L486-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L486-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L486-L671) · [Before (L260-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L260-L291)

```diff
-     var us = Gs(2110);
-     const ns = 33177600,
-       cs = 3e4;
-     let Es = !1;
- 
-     function Ks(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: Ks = 1,
-         type: bs = "image/png",
-         quality: os
-       } = us;
-       return ss.Ho() ? Es ? Promise.reject(new Error("A screenshot is already being taken")) : (Es = !0, new Promise(((us, Zs) => {
-         let Us, Ps = 2,
-           xs = null;
-         const qs = () => {
- ... (16 more removed lines; see GitHub link above)
+     const mr = 2,
+       xr = 12,
+       Vr = 27,
+       Zr = 40,
+       dr = 52,
+       Rr = 59,
+       gr = 63,
+       Xr = 83,
+       nr = 84,
+       Sr = 89,
+       Er = 91,
+       Br = 93,
+       Nr = 94,
+       Ur = 95,
+       zr = 97,
+       Dr = 101,
+ ... (170 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L293-L294` → after: `L673-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L673-L676) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L293-L294)

```diff
-               width: Math.max(1, Math.floor(us * Es)),
-               height: Math.max(1, Math.floor(cs * Es))
+               Yo: rr.bool(),
+               yo: cr(rr),
+               Po: LW(rr),
+               rm: tW(rr)
```

#### 20. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L296-L299` → after: `L678-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L678-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L678-L717) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L296-L299)

```diff
-           }(ws, Gs, ss.maxTextureSize);
-           ss.resize(us.width, us.height, Ks * us.width / Math.max(1, ws))
-         } catch (ks) {
-           return qs(), void Zs(ks)
+           }(Wr);
+         default:
+           throw new Error(`no reader for to-client message ${rr}`)
+       }
+     }
+ 
+     function wr(rr) {
+       return {
+         entityName: rr.str()
+       }
+     }
+ 
+     function Or(rr) {
+       const Wr = rr.index(4);
+       return 0 === Wr ? rr.str() : 1 === Wr ? rr.long() : 2 === Wr ? rr.bool() : wr(rr)
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L301-L330` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L719) · [Before (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L301-L330)

```diff
-         xs = ss.onFrameDrawn((() => {
-           if (Ps--, Ps > 0) return;
-           const {
-             canvas: ws
-           } = ss, Gs = {
-             width: ws.width,
-             height: ws.height
-           };
-           try {
-             "toBlob" in ws ? ws.toBlob((ss => {
-               ss ? us({
-                 blob: ss,
-                 ...Gs
-               }) : Zs(new Error("The canvas gave no image"))
-             }), bs, os) : ws.convertToBlob({
-               type: bs,
- ... (14 more removed lines; see GitHub link above)
+       }(rr)
```

#### 22. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L334-L342` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L723-L726) · [Before (L334-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L334-L342)

```diff
-       return ss.Ho() ? new Promise(((ws, Gs) => {
-         let us;
-         const ns = ss.onFrameDrawn((() => {
-           ns(), clearTimeout(us), createImageBitmap(ss.canvas).then(ws, Gs)
-         }));
-         us = setTimeout((() => {
-           ns(), Gs(new Error("No frame was drawn to take"))
-         }), cs)
-       })) : Promise.reject(new Error("No game is drawing"))
+       return {
+         icon: rr.str(),
+         style: br(rr)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L344-L349` → after: `L728-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L728-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L728-L736) · [Before (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L344-L349)

```diff
-     async function os(ss, ws, Gs) {
-       try {
-         const ns = await Ks(ss, ws, Gs);
-         (0, us.b)(ns.blob, `bloxd-screenshot-${ns.width}x${ns.height}-${Date.now()}.png`)
-       } catch (ns) {
-         console.error("Error taking screenshot:", ns)
+ 
+     function tr(rr) {
+       const Wr = rr.index(3);
+       return 0 === Wr ? {
+         string: rr.str()
+       } : 1 === Wr ? {
+         styledEntityName: wr(rr)
+       } : {
+         styledTranslatedText: hr(rr)
```

#### 24. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L363-L367` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L740-L742) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L363-L367)

```diff
-     function Es(ss, ws) {
-       const Gs = ss;
-       Gs._noaFaceGroups = null !== ws && void 0 !== ws ? ws : null, Gs._noaFaceEpoch = -1, Gs._noaFaceMask = -1, Gs._noaFaceCount = -1, Gs._noaFaceMaterial = null;
-       const us = ss.JI;
-       us && 1 === us.length && (us[0].indexStart = 0, us[0].indexCount = ss.getTotalIndices())
+     function er(rr) {
+       const Wr = rr.index(3);
+       return 0 === Wr ? null : 1 === Wr ? rr.str() : rr.long()
```

#### 25. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L370-L375` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L745-L757) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L370-L375)

```diff
-     function Ks(ss, ws) {
-       if (ws) {
-         cs++;
-         for (const ws of ss) {
-           const ss = ws._noaFaceGroups;
-           ss && Es(ws, ss)
+     function Ir(rr) {
+       return 0 === rr.index(2) ? null : rr.float()
+     }
+ 
+     function vr(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return {
+           color: cr(rr),
+           colour: cr(rr),
+           fontWeight: er(rr),
+           fontStyle: cr(rr),
+           fontSize: cr(rr),
+           opacity: Ir(rr)
```

#### 26. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L377` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L759) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L377)

```diff
-       } else cs = Math.max(0, cs - 1)
+       }(rr)
```

#### 27. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L380-L386` → after: `L762-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L762-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L762-L766) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L380-L386)

```diff
-     function bs(ss, ws, Gs) {
-       let ns = -1,
-         cs = 0;
-       for (let Es = 0; Es < us.h; Es++) {
-         const Gs = ss[Es],
-           Ks = ss[Es + 1];
-         Ks > Gs && ws & 1 << us.d[Es] && (ns < 0 && (ns = Gs), cs = Ks)
+     function Mr(rr) {
+       return {
+         str: tr(rr),
+         style: vr(rr),
+         clickableUrl: cr(rr)
```

#### 28. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L390-L434` → after: `L769-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L769-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L769-L909) · [Before (L390-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L390-L434)

```diff
-     class os {
-       constructor(ss, ws) {
-         this.zo = ss, this.engine = ws, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(ss, ws) {
-         if (!ws) return;
-         const Gs = ws.getProjectionMatrix().m,
-           Es = 0 === cs && 0 === Gs[15],
-           Ks = ws.globalPosition,
-           {
-             engine: os
-           } = this,
-           Zs = Es ? (0, ns.b)(Gs, os.getRenderWidth(), os.getRenderHeight()) : 0;
-         Ks.x === this.eyeX && Ks.y === this.eyeY && Ks.z === this.eyeZ && Zs === this.focalPx && Es === this.culling || (this.epoch++, this.eyeX = Ks.x, this.eyeY = Ks.y, this.eyeZ = Ks.z, this.focalPx = Zs, this.culling = Es);
-         const {
-           epoch: Us,
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Jr(rr) {
+       return rr.str()
+     }
+ 
+     function qr(rr) {
+       return rr.Qn(Jr)
+     }
+ 
+     function Hr(rr) {
+       return 0 === rr.index(2) ? null : qr(rr)
+     }
+ 
+     function ur(rr) {
+       return {
+         type: rr.str(),
+ ... (125 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L436` → after: `L911-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L911-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L911-L921) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L436)

```diff
-         ss.length = Ms
+       }(rr)
+     }
+ 
+     function ZW(rr) {
+       return {
+         type: ir(rr),
+         progressBar: jr(rr),
+         timedClick: WW(rr),
+         gravityBar: oW(rr),
+         precisionBar: mW(rr),
+         rhythmClick: VW(rr)
```

#### 30. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L439-L447` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L924) · [Before (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L439-L447)

```diff
-   },
-   41416: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => bs,
-       c: () => Ks
-     });
-     const us = new WeakSet;
-     let ns = 0;
-     const cs = new Set;
+     const dW = ["playerGone", "rateLimited"];
```

#### 31. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L449-L450` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L926-L929) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L449-L450)

```diff
-     function Es(ss, ws) {
-       ss._data = ws
+     function RW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return dW[rr.index(2)]
+       }(rr)
```

#### 32. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L454-L455` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L933) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L454-L455)

```diff
-       var ws, Gs;
-       (null !== (ws = null === (Gs = ss.getBuffer()) || void 0 === Gs ? void 0 : Gs.capacity) && void 0 !== ws ? ws : 0) > 0 && (us.add(ss), 0 === ns ? Es(ss, null) : cs.add(ss))
+       return rr.float()
```

#### 33. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L459-L476` → after: `L937-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L937-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L937-L962) · [Before (L459-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L459-L476)

```diff
-       ns++;
-       for (const Gs of function(ss) {
-           const ws = new Set;
-           for (const ns of ss) {
-             const ss = ns.geometry;
-             for (const ns of Object.values(null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== Gs ? Gs : {})) {
-               var Gs;
-               const ss = ns.getWrapperBuffer();
-               us.has(ss) && ws.add(ss)
-             }
-           }
-           return ws
-         }(ss)) Gs.getData() || os(Gs), cs.add(Gs);
-       let ws = !0;
-       return () => {
-         if (ws && (ws = !1, ns--, 0 === ns)) {
- ... (2 more removed lines; see GitHub link above)
+       return rr.Qn(gW)
+     }
+ 
+     function nW(rr) {
+       return 0 === rr.index(2) ? null : XW(rr)
+     }
+ 
+     function SW(rr) {
+       return 0 === rr.index(2) ? null : sr(rr)
+     }
+ 
+     function EW(rr) {
+       return rr.long()
+     }
+ 
+     function BW(rr) {
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L482-L486` → after: `L981-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L981-L986) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L482-L486)

```diff
-       const ws = ss.getBuffer();
-       if (!ws || !(ws.capacity > 0)) return;
-       const Gs = ss._engine,
-         us = new Uint8Array(ws.capacity);
-       Gs.bindArrayBuffer(ws), Gs._gl.getBufferSubData(Gs._gl.ARRAY_BUFFER, 0, us), Gs._resetVertexBufferBinding(), Es(ss, us)
+       return {
+         yV: rr.str(),
+         iV: cr(rr),
+         PV: cr(rr),
+         jV: qr(rr)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L513` → after: `L990-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L990-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L990-L999) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L513)

```diff
-       return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
+       return rr.Qn(DW)
+     }
+ 
+     function KW(rr) {
+       return {
+         jo: rr.str(),
+         x: rr.long(),
+         y: rr.long(),
+         z: rr.long()
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L530-L531` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1002-L1003) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L530-L531)

```diff
-     function Ks(ss, ws, Gs) {
-       return Math.min(Math.abs(ss[0] * ws), Math.abs(ss[5] * Gs)) / 2
+     function LW(rr) {
+       return rr.Qn(KW)
```

#### 37. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L534-L535` → after: `L1006-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1006-L1013) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L534-L535)

```diff
-     function bs(ss, ws) {
-       return ns + cs * ss * ss / ws
+     function lW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return {
+           Lm: rr.float(),
+           lm: rr.long(),
+           Qm: rr.long()
+         }
+       }(rr)
```

#### 38. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L538-L540` → after: `L1016-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1016-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1016-L1026) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L538-L540)

```diff
-     function os(ss, ws, Gs, ns, cs) {
-       const Es = us.p;
-       return Zs(ss[Es], ss[Es + 1], ss[Es + 2], ss[Es + 3], ss[Es + 4], ss[Es + 5], ws, Gs, ns, cs)
+     function QW(rr) {
+       return {
+         blockName: rr.str(),
+         Em: rr.bool(),
+         Bm: rr.bool(),
+         Nm: rr.bool(),
+         Um: rr.float(),
+         zm: rr.float(),
+         Dm: rr.long(),
+         pm: lW(rr)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L543-L544` → after: `L1029-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1029-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1029-L1032) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L543-L544)

```diff
-     function Zs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
-       return (Es <= ss - os ? 0 : 1) | (Es >= ws + os ? 0 : 2) | (Ks <= Gs - os ? 0 : 4) | (Ks >= us + os ? 0 : 8) | (bs <= ns - os ? 0 : 16) | (bs >= cs + os ? 0 : 32)
+     function FW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return rr.Qn(QW)
+       }(rr)
```

#### 40. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L546-L558` → after: `L1034-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1034-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1034-L1101) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L546-L558)

```diff
-     const Us = (() => {
-         const ss = [];
-         for (let ws = 0; ws < us.t.length; ws++) {
-           let Gs = 0;
-           for (let ns = ws + 1; ns <= us.t.length; ns++) {
-             const cs = 1 << us.t[ns - 1];
-             if (Gs & cs) break;
-             Gs |= cs, ss.push({
-               start: ws,
-               end: ns,
-               rG: Gs
-             })
-           }
+ 
+     function aW(rr) {
+       return {
+         Xm: rr.str(),
+         nm: FW(rr)
+       }
+     }
+ 
+     function CW(rr) {
+       return {
+         blockName: rr.str(),
+         frequency: rr.float()
+       }
+     }
+ 
+     function AW(rr) {
+ ... (52 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L560-L562` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1103-L1104) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L560-L562)

```diff
-         return ss
-       })(),
-       Ps = [];
+       }(rr)
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L564-L603` → after: `L1106-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1106-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/309.js#L1106-L1121) · [Before (L564-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/309.js#L564-L603)

```diff
-     function xs(ss, ws) {
-       const Gs = us.l[ws];
-       return ss[Gs + 1] - ss[Gs]
-     }
- 
-     function qs(ss, ws, Gs) {
-       let ns = 0;
-       for (let Es = 0; Es < us.o; Es++) xs(ss, Es) > 0 && (ns |= 1 << Es);
-       if (0 === (ws &= ns)) return 0;
-       if (ws === ns) return Gs[0] = 0, Gs[1] = ss[us.h], 1;
-       let cs = null,
-         Ks = 1 / 0;
-       for (const os of function(ss) {
-           let ws = Ps[ss];
-           if (ws) return ws;
-           const Gs = new Map,
- ... (24 more removed lines; see GitHub link above)
+     function GW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return {
+           terrain: bW(rr),
+           Jm: kW(rr)
+         }
+       }(rr)
+     }
+ 
+     function tW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return {
+           layers: cW(rr),
+           Gm: GW(rr)
+         }
+       }(rr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L2)

```diff
- export const ids = [310, 311];
+ export const ids = [310];
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L4)

```diff
-   44767: (ss, ws, Gs) => {
+   42124: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L9-L92` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L9) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L9-L92)

```diff
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
-       Es = Gs(41193),
-       Ks = Gs(44772),
-       bs = Gs(44736),
-       os = Gs(41135);
-     let Zs = (() => {
-         var ss;
-         let ws, Gs, bs = Ks.e,
-           os = [],
-           Zs = [],
-           Us = [],
-           Ps = [];
-         return ss = class extends bs {
-           constructor(ss, ws, Gs, ns) {
- ... (68 more removed lines; see GitHub link above)
+     let mr = Number.NEGATIVE_INFINITY;
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L95` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L12) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L95)

```diff
-       Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
+       mr = performance.now()
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L97-L140` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L14-L16) · [Before (L97-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L97-L140)

```diff
-   },
-   41738: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ns
-     });
-     var us = Gs(41747);
-     class ns {
-       static GetPlanes(ss) {
-         const ws = [];
-         for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
-         return ns.GetPlanesToRef(ss, ws), ws
-       }
-       static GetNearPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
-       }
- ... (28 more removed lines; see GitHub link above)
+ 
+     function Vr(rr, Wr) {
+       return Wr - mr <= rr
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L143` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L19) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L143)

```diff
-   41747: (ss, ws, Gs) => {
+   42097: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L145` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L21) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L145)

```diff
-       e: () => ns
+       c: () => mr
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L147-L224` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L23-L32) · [Before (L147-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L147-L224)

```diff
-     var us = Gs(41092);
-     class ns {
-       constructor(ss, ws, Gs, ns) {
-         this.normal = new us.o(ss, ws, Gs), this.d = ns
-       }
-       MJs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let ss = this.normal.getHashCode();
- ... (62 more removed lines; see GitHub link above)
+     const mr = {
+       stop: () => mr,
+       fade: () => mr,
+       rate: () => mr,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => mr,
+       setPannerAttr: () => mr,
+       setPosition: () => mr,
+       setMuffle: () => mr
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L228` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L35) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L228)

```diff
-   42067: (ss, ws, Gs) => {
+   42130: (rr, Wr, or) => {
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L230` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L37-L39) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L230)

```diff
-       d: () => us
+       d: () => Xr,
+       g: () => gr,
+       k: () => Rr
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L232-L243` → after: `L41-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L41-L52) · [Before (L232-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L232-L243)

```diff
-     class us {
-       constructor(ss, ws, Gs, us) {
-         this.x = ss, this.y = ws, this.width = Gs, this.height = us
-       }
-       toGlobal(ss, ws) {
-         return new us(this.x * ss, this.y * ws, this.width * ss, this.height * ws)
-       }
-       toGlobalToRef(ss, ws, Gs) {
-         return Gs.x = this.x * ss, Gs.y = this.y * ws, Gs.width = this.width * ss, Gs.height = this.height * ws, this
-       }
-       clone() {
-         return new us(this.x, this.y, this.width, this.height)
+     var mr = or(7003),
+       xr = or(3903),
+       Vr = or(7020);
+     let Zr = !1,
+       dr = !1;
+ 
+     function Rr(rr) {
+       Zr = !0;
+       try {
+         rr()
+       } finally {
+         Zr = !1
```
