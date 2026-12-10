# Changed — Bundle Modifications Report (Part 015 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `15 / 73` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L14-L37` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L160) · [Before (L14-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L14-L37)

```diff
-     ws.size = ns, ws.encode = function(ss, ws) {
-       ws || (ws = new Uint8Array(ns(ss)));
-       for (var Gs, us, cs = 0, Es = ws.length, Ks = 0; Ks < ss.length;) {
-         for (Gs = ss[Ks], us = 0; Ks < ss.length && ss[Ks] === Gs;) ++Ks, ++us;
-         for (; cs < Es && us >= 128;) ws[cs++] = 128 + (127 & us), us >>>= 7;
-         if (cs >= Es) throw new Error("RLE buffer overflow");
-         for (ws[cs++] = us, Gs >>>= 0; cs < Es && Gs >= 128;) ws[cs++] = 128 + (127 & Gs), Gs >>>= 7;
-         if (cs >= Es) throw new Error("RLE buffer overflow");
-         ws[cs++] = Gs
-       }
-       return ws
-     }, ws.decode = function(ss, ws) {
-       for (var Gs, us, ns, cs, Es = ws.length, Ks = ss.length, bs = 0, os = 0; os < Ks;) {
-         for (Gs = 0, us = 0; os < Ks && ss[os] >= 128;) Gs += (127 & ss[os++]) << us, us += 7;
-         if (Gs += ss[os++] << us, os >= Ks) throw new Error("RLE buffer underrun");
-         if (bs + Gs > Es) throw new Error("Chunk buffer overflow");
- ... (8 more removed lines; see GitHub link above)
+ 
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L39-L121` → after: `L162-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L162-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L162-L169) · [Before (L39-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L39-L121)

```diff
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
-       return !(ss & ss - 1) && !!ss
-     }, ws.log2 = function(ss) {
-       var ws, Gs;
- ... (67 more removed lines; see GitHub link above)
+       const Wr = function(rr, Wr, or) {
+         return null !== Wr || rr.onlyWhereSold && !or() ? void 0 !== rr.limitLine && Wr !== rr.benefit ? {
+           kind: "line",
+           line: rr.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L123-L127` → after: `L171-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L171-L190) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L123-L127)

```diff
-       }, {
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: Zs
+       }(rr, br, Fr.b);
+       if ("open" !== Wr.kind) return void("line" === Wr.kind && function(rr) {
+         var Wr;
+         kr.b.addMessage({
+           content: [rr]
+         });
+         const or = null !== (Wr = Or.c.get("middleTextLower")) && void 0 !== Wr ? Wr : "";
+         let mr = or;
+         null !== hr && (clearTimeout(hr.timer), or === hr.line && (mr = hr.replaced)), Or.c.apply({
+           middleTextLower: rr
+         });
+         const xr = setTimeout((() => {
+           hr = null, Or.c.get("middleTextLower") === rr && Or.c.apply({
+             middleTextLower: mr
+           })
+         }), wr.d);
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L129-L314` → after: `L192-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L192-L204) · [Before (L129-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L129-L314)

```diff
-       }, {
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...Zs, {
-               name: "rle",
-               type: "bytes"
-             }]
-           }
-         }
-       }],
-       Ps = ns().Type.forSchema({
-         type: "record",
-         fields: Us
- ... (170 more removed lines; see GitHub link above)
+       }(Wr.line));
+       br = rr.benefit, (0, Xr.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: rr.benefit
+       });
+       Nr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, cr.jsx)(Ir, {
+           popup: rr,
+           closePopup: Wr
+         }),
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         br = null
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L318` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L208) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L318)

```diff
-   43644: (ss, ws, Gs) => {
+   11835: (rr, Wr, or) => {
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L320` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L210-L212) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L320)

```diff
-       e: () => ns
+       c: () => Rr,
+       d: () => Zr,
+       f: () => mr
```

#### 11. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L322-L323` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L214-L221) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L322-L323)

```diff
-     var us = Gs(43646);
-     async function ns() {
+     const mr = "Plugin|RankBenefits|Popup",
+       xr = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       Vr = 32,
+       Zr = 4e3,
+       dr = 200;
+ 
+     function Rr(rr) {
+       if ("object" !== typeof rr || null === rr) return null;
```

#### 12. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L325-L367` → after: `L223-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L223-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/231.js#L223-L260) · [Before (L325-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/231.js#L325-L367)

```diff
-         averageColors: ss
-       } = await Gs.e(268).then((() => Gs(37562)));
-       return new us.b(ss)
-     }
-   },
-   43646: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Ks,
-       e: () => Es
-     });
-     var us = Gs(11861);
-     const ns = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       cs = [150, 150, 150],
- ... (27 more removed lines; see GitHub link above)
+         benefit: Wr,
+         titleKey: or,
+         textKey: mr,
+         params: Zr,
+         lapsed: Rr,
+         textKeyNoPurchase: gr,
+         details: Xr,
+         noteKey: nr,
+         onlyWhereSold: Sr,
+         limitLine: Er
+       } = rr;
+       if (Br = Wr, !xr.includes(Br) || "string" !== typeof or || "string" !== typeof mr || "boolean" !== typeof Rr) return null;
+       var Br;
+       const Nr = {};
+       if ("object" === typeof Zr && null !== Zr)
+         for (const [xr, Vr] of Object.entries(Zr)) "string" !== typeof Vr && "number" !== typeof Vr || (Nr[xr] = Vr);
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L4-L7)

```diff
-   45326: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs,
-       g: () => Es
+   11827: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       openRankBenefitPopup: () => vr
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L9` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L8-L41) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L9)

```diff
-     var us = Gs(2319);
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(68),
+       Zr = or(3863),
+       dr = or(4355),
+       Rr = or(675),
+       gr = or(1862),
+       Xr = or(1776),
+       nr = or(2406),
+       Sr = or(4471),
+       Er = or(1432),
+       Br = or(1329),
+       Nr = or(1604),
+       Ur = or(4276),
+       zr = or(1613),
+       Dr = or(4358),
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L12-L14` → after: `L44-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L44-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L44-L56) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L12-L14)

```diff
-     function cs() {
-       ns = !0
-     }
+     function Ir(rr) {
+       var Wr, or;
+       let {
+         popup: mr,
+         closePopup: wr
+       } = rr;
+       const {
+         t: Or
+       } = (0, Br.v)(), {
+         userContext: kr
+       } = (0, Lr.d)(), hr = (0, Fr.d)(), br = kr.getPlayerRanks().includes(Rr.f.rank), Ir = (0, Vr.useRef)(br), [vr, Mr] = (0, Vr.useState)(nr.subscriptionsSold), Jr = hr && (0, nr.subscriptionsSold)() && vr, qr = null !== (Wr = mr.noteKey) && void 0 !== Wr ? Wr : hr ? function(r … [truncated]
+         return "homes" !== rr.benefit ? null : "rankBenefit:homeLockedTitle" === rr.titleKey ? "rankBenefit:homeLockedHint" : rr.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(mr) : null, Hr = hr && (0, gr.h)(Rr.f.id, Date.now()), ur = `rankBenefitPopup:${mr.benefit}`, Tr = hr ? Jr || !Hr ? "cancel" : "content" : "confirm";
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L16-L77` → after: `L58-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L58-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L58-L158) · [Before (L16-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L16-L77)

```diff
-     function Es() {
-       ns && (ns = !1, (0, us.e)())
-     }
-   },
-   45193: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       B: () => Ss,
-       D: () => hs,
-       F: () => ds,
-       J: () => Rs,
-       L: () => Bs,
-       M: () => ts,
-       N: () => es,
-       P: () => as,
-       T: () => Ys,
-       V: () => Ts,
- ... (46 more removed lines; see GitHub link above)
+       function Yr() {
+         er ? wr() : ((0, Er.u)(tr), wr(), async function(rr, Wr) {
+           er = !0;
+           try {
+             const or = Zr.k.id,
+               mr = await (0, Dr.f)(or, null, rr, Wr);
+             if (!mr) return;
+             const xr = await Ur.premiumCurrencyWalletStore.purchase(or, null, mr, Wr);
+             if (null !== xr) return xr === dr.c.rankTierNotSold && (0, Ar.d)(or), void Nr.NotificationProvider.showAlertPopup({
+               title: xr,
+               confirmText: "general:ok",
+               unlockPointerKey: "rankBenefitBuyFailed"
+             });
+             (0, Xr.reportAnalyticsClick)({
+               id: "store.purchase_done",
+               value: "self:superRank"
+ ... (85 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L81-L298` → after: `L162-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L162-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L162-L187) · [Before (L81-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L81-L298)

```diff
-       let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ss !== Ds) {
-         Ds = ss;
-         for (const ss of [...Fs]) ss(Ds);
-         ws && Ys()
-       }
-     }
- 
-     function Hs(ss) {
-       return Fs.add(ss), () => {
-         Fs.delete(ss)
-       }
-     }
- 
-     function Ts() {
-       (0, Ks.f)(Es.D.Menu, (0, cs.y)() ? 0 : Es.D.Menu)
- ... (202 more removed lines; see GitHub link above)
+       const Wr = function(rr, Wr, or) {
+         return null !== Wr || rr.onlyWhereSold && !or() ? void 0 !== rr.limitLine && Wr !== rr.benefit ? {
+           kind: "line",
+           line: rr.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(rr, br, Fr.b);
+       if ("open" !== Wr.kind) return void("line" === Wr.kind && function(rr) {
+         var Wr;
+         kr.b.addMessage({
+           content: [rr]
+         });
+         const or = null !== (Wr = Or.c.get("middleTextLower")) && void 0 !== Wr ? Wr : "";
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L300-L369` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/232.js#L189-L204) · [Before (L300-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/232.js#L300-L369)

```diff
-           text: Ps,
-           particles: xs
-         } = ws;
-         return [{
-           label: "Drawn",
-           value: `${Es(ws)}`
-         }, {
-           label: "Terrain",
-           value: `${Gs} opaque / ${us} transparent (${ns} shader pack)`
-         }, {
-           label: "Meshes / Thin bases",
-           value: `${os} / ${Zs}`
-         }, {
-           label: "Text / Lines",
-           value: `${Ps} / ${Us}`
-         }, {
- ... (54 more removed lines; see GitHub link above)
+           replaced: mr,
+           timer: xr
+         }
+       }(Wr.line));
+       br = rr.benefit, (0, Xr.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: rr.benefit
+       });
+       Nr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, cr.jsx)(Ir, {
+           popup: rr,
+           closePopup: Wr
+         }),
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         br = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4-L1027` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/233.js#L4-L1027)

```diff
-   40138: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       default: () => xw
-     });
-     var us = Gs(67),
-       ns = Gs(1826),
-       cs = Gs(418),
-       Es = Gs(734),
-       Ks = Gs(1914),
-       bs = Gs(1454),
-       os = Gs(1842),
-       Zs = Gs(1798),
-       Us = Gs(4914);
-     const Ps = {
-       retries: 2,
-       minTimeout: 2e3
- ... (1008 more removed lines; see GitHub link above)
+   11969: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L1030` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/233.js#L7) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/233.js#L1030)

```diff
-       i: () => cs
+       g: () => Vr
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L1032-L1066` → after: `L9-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L9-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/233.js#L9-L1514) · [Before (L1032-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/233.js#L1032-L1066)

```diff
-     var us = Gs(67);
-     class ns {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(ss) {
-         if (ss !== this.value) {
-           this.value = ss;
-           for (const ss of this.listeners) ss()
-         }
-       }
-       claim(ss) {
-         return this.set(ss), () => {
-           this.value === ss && this.set(null)
-         }
-       }
- ... (19 more removed lines; see GitHub link above)
+     var mr = or(11896);
+     const xr = "Air",
+       Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   29721: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   36094: rr => {
+     rr.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
+   },
+   36102: rr => {
+     rr.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
+   },
+   29726: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+ ... (1490 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   37003: (ss, ws, Gs) => {
+   37147: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L6)

```diff
-       CreateCustomLobby: () => es
+       FORMER_BLOCK_IMAGE_NAMES: () => mr,
+       textureAnimationData: () => xr.q,
+       textureNameToIndex: () => xr.t
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L8-L487` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L10-L11) · [Before (L8-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L8-L487)

```diff
-     Gs(37007);
-     var us = Gs(6450),
-       ns = Gs(67),
-       cs = Gs(2034),
-       Es = Gs(1294),
-       Ks = Gs.n(Es),
-       bs = Gs(5450),
-       os = Gs(1315),
-       Zs = Gs(1396),
-       Us = Gs(2710),
-       Ps = Gs(1733),
-       xs = Gs(37011),
-       qs = Gs(1389),
-       ks = Gs(119),
-       Qs = Gs(1817),
-       Ms = Gs(22),
- ... (464 more removed lines; see GitHub link above)
+     const mr = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((rr => [rr, `${rr}_block`])));
+     var xr = or(11845)
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L489-L627` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L13) · [Before (L489-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L489-L627)

```diff
-   37029: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => bs
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(67),
-       Es = Gs(6407),
-       Ks = Gs(1481);
- 
-     function bs(ss) {
-       let {
-         locked: ws,
-         children: Gs
-       } = ss;
-       const us = (0, cs.useRef)(null),
- ... (123 more removed lines; see GitHub link above)
+   11969: (rr, Wr, or) => {
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L630` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L16) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L630)

```diff
-       i: () => Zs
+       g: () => Vr
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L632-L716` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/234.js#L18-L21) · [Before (L632-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/234.js#L632-L716)

```diff
-     Gs(67);
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(6450),
-       Es = Gs(405),
-       Ks = Gs(1389),
-       bs = Gs(1481);
- 
-     function os(ss) {
-       let {
-         value: ws,
-         onChange: Gs,
-         showAll: us,
-         disabled: os = !1
-       } = ss;
-       const {
- ... (69 more removed lines; see GitHub link above)
+     var mr = or(11896);
+     const xr = "Air",
+       Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/235.js#L4-L330) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/235.js#L4)

```diff
-   37011: (ss, ws, Gs) => {
+   41164: (rr, Wr, or) => {
+     var mr = or(41173);
+ 
+     function xr(rr) {
+       for (var Wr, or, xr = 0, Vr = rr.length, Zr = 0; Zr < rr.length;) {
+         for (Wr = rr[Zr], or = 0; Zr < Vr && rr[Zr] === Wr;) ++Zr, ++or;
+         xr += mr.log2(or) / 7 | 0, xr += mr.log2(Wr >>> 0) / 7 | 0, xr += 2
+       }
+       return xr
+     }
+     Wr.size = xr, Wr.encode = function(rr, Wr) {
+       Wr || (Wr = new Uint8Array(xr(rr)));
+       for (var or, mr, Vr = 0, Zr = Wr.length, dr = 0; dr < rr.length;) {
+         for (or = rr[dr], mr = 0; dr < rr.length && rr[dr] === or;) ++dr, ++mr;
+         for (; Vr < Zr && mr >= 128;) Wr[Vr++] = 128 + (127 & mr), mr >>>= 7;
+         if (Vr >= Zr) throw new Error("RLE buffer overflow");
+ ... (311 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L116` → after: `L335-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L335-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/235.js#L335-L374) · [Before (L9-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/235.js#L9-L116)

```diff
-     var us = Gs(67),
-       ns = Gs(1618),
-       cs = Gs(1389),
-       Es = Gs(1749),
-       Ks = Gs(5850),
-       bs = Gs(7207),
-       os = Gs(1481);
- 
-     function Zs(ss) {
-       let {
-         loading: ws,
-         schematics: Gs,
-         onSchematicPicked: us,
-         selectedSchematicIdList: ns = [],
-         disableAutoExport: bs
-       } = ss;
- ... (92 more removed lines; see GitHub link above)
+     var mr = or(11845);
+     const xr = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       Vr = [150, 150, 150],
+       Zr = -2147483648;
+     class dr {
+       constructor(rr) {
+         this.averages = rr, this.byId = new Map
+       }
+       get(rr) {
+         var Wr, or, Zr, dr, Rr;
+         const gr = this.byId.get(rr);
+         if (void 0 !== gr) return gr;
+         const Xr = null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : "",
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L118-L544` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/235.js#L376-L378) · [Before (L118-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/235.js#L118-L544)

```diff
-     var us = Gs(3068),
-       ns = Gs(3099),
-       cs = Gs(1593),
-       Es = Gs(37011),
-       Ks = Gs(7242),
-       bs = Gs(1294),
-       os = Gs.n(bs),
-       Zs = Gs(67),
-       Us = Gs(1618),
-       Ps = Gs(1733),
-       xs = Gs(418),
-       qs = Gs(1389),
-       ks = Gs(1656),
-       Qs = Gs(1481);
- 
-     function Ms(ss) {
- ... (411 more removed lines; see GitHub link above)
+     var mr = or(11896);
+     const xr = "Air",
+       Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L4)

```diff
-   37041: (ss, ws, Gs) => {
+   40052: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => Ks,
-       updateLogsData: () => Es
+       default: () => SW
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L774` → after: `L8-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L8-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L8-L404) · [Before (L9-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L9-L774)

```diff
-     var us = Gs(180),
-       ns = Gs(405);
-     const cs = "\xa0\xa0\xa0\xa0",
-       Es = [{
-         author: ["AnxietreeDev", "Harry", "Oliver"],
-         date: new Date("2026-12-04T17:00:00Z"),
-         title: "\u27289 new characters in the Store!\u2728",
-         description: "Nine new characters have just landed in the Store!\n\n\ud83d\ude08 Infernal: a Mythic character with animated bat wings, glowing eyes and the Rising Embers aura\n\ud83e\udd95 Bubbles: a two-tone dino suit\n\u2744\ufe0f Yeti and C Snorkleson\n\u2b50 Edgar, Sa … [truncated]
-         image: "new_characters_december.jpg",
-         onClickImage: {
-           type: "openMenu",
-           menu: ns.u.COSMETIC_SHOP
-         },
-         callToAction: {
-           color: "rainbow",
-           label: "Go to Store!",
- ... (750 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1820),
+       Vr = or(423),
+       Zr = or(721),
+       dr = or(1904),
+       Rr = or(1398),
+       gr = or(1842),
+       Xr = or(1793),
+       nr = or(4988);
+     const Sr = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var Er = or(1259),
+       Br = or(1902),
+       Nr = or(1267),
+ ... (381 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L776-L2127` → after: `L406-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L406-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L406-L633) · [Before (L776-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L776-L2127)

```diff
-         mobileNotification: {
-           title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
-           body: "You can now go to the moon in Build a Factory \ud83c\udfed"
-         }
-       }, {
-         date: new Date("2026-06-11T14:00:00Z"),
-         title: "Chunklock Protectors!\ud83d\udd10",
-         description: "Chunklock now has Protectors! Place a Protector block to protect your chunk from attackers\ud83d\udee1\ufe0f\nBut you need to fuel your Protectors to keep them protected from attackers\ud83d\udd25\nAttackers can raid your Protectors if they are willing to do … [truncated]
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"]
-       }, {
-         date: new Date("2026-06-10T13:00:00Z"),
-         title: "Chunklock is here!\ud83d\udd13",
-         description: "In Chunklock, you have to unlock every chunk first!\nMine, gather, and pay to crack open each chunk and claim the next.",
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"],
- ... (1336 more removed lines; see GitHub link above)
+         children: [(0, kr.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, kr.jsx)(Or.e, {
+             name: "lock"
+           })
+         }), (0, kr.jsxs)("span", {
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, kr.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: xr("homePage:profilePrivacy")
+           }), (0, kr.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: xr("homePage:profilePrivacyRowSubtitle")
+           })]
+         }), (0, kr.jsx)(Or.e, {
+           name: "caret-right",
+ ... (212 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2129-L2193` → after: `L635-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L635-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L635-L976) · [Before (L2129-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L2129-L2193)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on the Apple App Store",
-           action: {
-             type: "openUrl",
-             url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
-           }
-         }
-       }, {
-         date: new Date("2025-07-03T13:00:00Z"),
-         title: "Jungle Update!",
-         description: "Jungle biomes can now be found in Bloxd! Explore the dense foliage to find jungle ruins, mango trees, wildcats and gorillas! You can tame wildcats with meat, and they'll get the zoomies if you feed them a very special plant... The gorillas may look friendly, … [truncated]
-         image: "jungle.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (49 more removed lines; see GitHub link above)
+         NW = "loaded" === BW.status ? BW.profile : null,
+         UW = "loading" === BW.status ? null : function(rr) {
+           if ("loaded" === rr.status) {
+             const {
+               profile: Wr
+             } = rr;
+             return (0, gr.Q)({
+               urlId: Wr.urlId,
+               name: Wr.player.name,
+               ranks: Wr.player.ranks,
+               socialLinks: Wr.socialLinks
+             })
+           }
+           return "notFound" === rr.status ? (0, gr.$)() : null
+         }(BW),
+         zW = null !== NW && void 0 !== NW && NW.urlId ? (0, Zr.f)({
+ ... (326 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2195-L2241` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L978-L980) · [Before (L2195-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L2195-L2241)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-30T12:00:00Z"),
-         title: "Knight Sword, Golem Pickaxe and Fur Armour!",
-         description: "A bunch of new items have dropped in Bloxd! Draugr Knights now carry a new sword - it's more powerful than a Diamond Sword, and it has knockback too! Golems now drop Golem Eyes, which can be used to craft a Golem Pickaxe. This special pickaxe has a chance to … [truncated]
-         image: "unique_tools_and_armour.jpg",
-         author: "Dirty Flea Sack"
-       }, {
- ... (31 more removed lines; see GitHub link above)
+         ...(0, Rr.lb)(),
+         onClick: () => {
+           zr()
```

#### 7. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2243-L2869` → after: `L982-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L982-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L982-L1000) · [Before (L2243-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L2243-L2869)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-02T12:00:00Z"),
-         title: "Frozen Badlands!",
-         description: "Hostile mobs have made their way to the surface... and they've brought a new biome with them - the Frozen Badlands! Explore this new biome to find a new tree type, new blocks, and new mobs. Pay special attention for the Draugr Knight, which will now spawn de … [truncated]
-         image: "frozen_badlands.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (611 more removed lines; see GitHub link above)
+         children: [(0, Sr.jsx)(Br, {
+           platform: Wr
+         }), (0, Sr.jsxs)("span", {
+           className: "PlayerProfileSocialLinkText",
+           children: [(0, Sr.jsx)("span", {
+             className: "PlayerProfileSocialLinkName SmallTextBold",
+             children: Ur.name
+           }), (0, Sr.jsx)("span", {
+             className: "PlayerProfileSocialLinkCount SmallTextLight",
+             children: Nr("homePage:profileSocialLinkAdd")
+           })]
+         }), (0, Sr.jsx)("span", {
+           className: "PlayerProfileSocialLinkEditButton",
+           children: (0, Sr.jsx)(dr.e, {
+             name: "pen-to-square"
+           })
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2872-L2875` → after: `L1003-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L1003-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/236.js#L1003-L1062) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/236.js#L2872-L2875)

```diff
-       const ws = Date.now();
-       let Gs = null;
-       for (const us of Es) us.date.getTime() > ws || ss && !ss(us) || (!Gs || us.date.getTime() > Gs.date.getTime()) && (Gs = us);
-       return Gs
+       let {
+         socialLinks: Wr,
+         editable: or = !1,
+         userContext: mr,
+         onLinksUpdated: xr
+       } = rr;
+       if (!or && 0 === Wr.length) return null;
+       const Zr = new Map(Wr.map((rr => [rr.platform, rr]))),
+         dr = or ? Vr.r : Wr.map((rr => rr.platform));
+       return (0, Sr.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Sr.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: dr.map((rr => (0, Sr.jsx)(Nr, {
+             platform: rr,
+             link: Zr.get(rr),
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4-L10436` → after: `L4-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/237.js#L4-L341) · [Before (L4-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/237.js#L4-L10436)

```diff
-   37043: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(ss, ws, Gs) {
-               ss.exports = Gs(7588)
-             },
-             5036: function(ss, ws, Gs) {
-               Gs(1719), Gs(5677), Gs(6394), Gs(5334), Gs(6969), Gs(2021), Gs(8328), Gs(2129);
-               var us = Gs(1287);
-               ss.exports = us.Promise
-             },
-             2582: function(ss, ws, Gs) {
-               Gs(1646), Gs(6394), Gs(2004), Gs(462), Gs(8407), Gs(2429), Gs(1172), Gs(8288), Gs(1274), Gs(8201), Gs(6626), Gs(3211), Gs(9952), Gs(15), Gs(9831), Gs(7521), Gs(2972), Gs(6956), Gs(5222), Gs(2257);
-               var us = Gs(1287);
- ... (10417 more removed lines; see GitHub link above)
+   64331: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr
+     });
+     var mr = or(64334),
+       xr = or(1425);
+     const Vr = 1.5;
+ 
+     function Zr(rr) {
+       let {
+         zoom: Wr,
+         zoomInLabel: or,
+         zoomOutLabel: Zr
+       } = rr;
+       return (0, xr.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+ ... (322 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L10438` → after: `L343-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L343-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/237.js#L343-L353) · [Before (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/237.js#L10438)

```diff
-             var ns = us(ss),
+           },
+           Xr = new Map;
+         let nr = {
+             x: 0,
+             y: 0
+           },
+           Sr = !1,
+           Er = 0;
+         const Br = rr => {
+             rr.preventDefault();
+             const Wr = rr.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * rr.deltaY : rr.deltaY,
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L10440-L11892` → after: `L355-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L355-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/237.js#L355-L676) · [Before (L10440-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/237.js#L10440-L11892)

```diff
-             return {
-               c: function() {
-                 ws = (0, Es.fLW)("\xa0\n            "), cs.c(), Gs = (0, Es.cSb)()
-               },
-               m: function(ss, us) {
-                 (0, Es.$Tr)(ss, ws, us), cs.m(ss, us), (0, Es.$Tr)(ss, Gs, us)
-               },
-               p: function(ss, ws) {
-                 ns === (ns = us(ss)) && cs ? cs.p(ss, ws) : (cs.d(1), (cs = ns(ss)) && (cs.c(), cs.m(Gs.parentNode, Gs)))
-               },
-               d: function(ss) {
-                 ss && (0, Es.ogt)(ws), cs.d(ss), ss && (0, Es.ogt)(Gs)
-               }
-             }
-           }
- 
- ... (1437 more removed lines; see GitHub link above)
+             gr((rr => (0, xr.m)(rr, Math.exp(-Wr * Zr), or.x, or.y, mr())))
+           },
+           Nr = rr => {
+             "mouse" === rr.pointerType && 0 !== rr.button || (Xr.set(rr.pointerId, Rr(rr)), 1 === Xr.size && (nr = {
+               x: rr.clientX,
+               y: rr.clientY
+             }, Sr = !1), Er = 0)
+           },
+           Ur = rr => {
+             const Wr = Xr.get(rr.pointerId);
+             if (!Wr) return;
+             const Zr = Rr(rr);
+             if (Xr.set(rr.pointerId, Zr), 2 === Xr.size) {
+               const [rr, Wr] = [...Xr.values()], or = Math.hypot(rr.x - Wr.x, rr.y - Wr.y);
+               if (Er > 0) {
+                 const Vr = or / Er;
+ ... (306 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/238.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/238.js#L4-L6)

```diff
-   37047: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       encode: () => Ss
+   37097: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       getLatestPublishedUpdateLog: () => dr,
+       updateLogsData: () => Zr
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L8-L319` → after: `L9-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L9-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/238.js#L9-L2869) · [Before (L8-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/238.js#L8-L319)

```diff
-     var us = (ss => (ss[ss.Border = -1] = "Border", ss[ss.Data = 0] = "Data", ss[ss.Function = 1] = "Function", ss[ss.Position = 2] = "Position", ss[ss.Timing = 3] = "Timing", ss[ss.Alignment = 4] = "Alignment", ss))(us || {});
-     const ns = [1, 0],
-       cs = [2, 3],
-       Es = [3, 2],
-       Ks = {
-         L: [0, 1],
-         M: ns,
-         Q: cs,
-         H: Es
-       },
-       bs = /^\d*$/,
-       os = /^[A-Z0-9 $%*+./:-]*$/,
-       Zs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       Us = 1,
-       Ps = 40,
-       xs = [
- ... (296 more removed lines; see GitHub link above)
+     var mr = or(195),
+       xr = or(412);
+     const Vr = "\xa0\xa0\xa0\xa0",
+       Zr = [{
+         author: ["AnxietreeDev", "Harry", "Oliver"],
+         date: new Date("2026-12-04T17:00:00Z"),
+         title: "\u27289 new characters in the Store!\u2728",
+         description: "Nine new characters have just landed in the Store!\n\n\ud83d\ude08 Infernal: a Mythic character with animated bat wings, glowing eyes and the Rising Embers aura\n\ud83e\udd95 Bubbles: a two-tone dino suit\n\u2744\ufe0f Yeti and C Snorkleson\n\u2b50 Edgar, Sa … [truncated]
+         image: "new_characters_december.jpg",
+         onClickImage: {
+           type: "openMenu",
+           menu: xr.o.COSMETIC_SHOP
+         },
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+ ... (2845 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L322-L340` → after: `L2872-L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L2872-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/238.js#L2872-L2874) · [Before (L322-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/238.js#L322-L340)

```diff
-       if (ss < Us || ss > Ps) throw new RangeError("Version number out of range");
-       let ws = (16 * ss + 128) * ss + 64;
-       if (ss >= 2) {
-         const Gs = Math.floor(ss / 7) + 2;
-         ws -= (25 * Gs - 10) * Gs - 55, ss >= 7 && (ws -= 36)
-       }
-       return ws
-     }
- 
-     function Hs(ss, ws) {
-       return Math.floor(Bs(ss) / 8) - xs[ws[0]][ss] * qs[ws[0]][ss]
-     }
- 
-     function Ts(ss, ws) {
-       const Gs = ws.map((ss => 0));
-       for (const us of ss) {
- ... (3 more removed lines; see GitHub link above)
+       const Wr = Date.now();
+       let or = null;
+       for (const mr of Zr) mr.date.getTime() > Wr || rr && !rr(mr) || (!or || mr.date.getTime() > or.date.getTime()) && (or = mr);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [238, 239];
+ export const ids = [239];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4-L37` → after: `L4-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L4-L5384) · [Before (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L4-L37)

```diff
-   37174: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => bs
-     });
-     var us = Gs(4814),
-       ns = Gs(1389),
-       cs = Gs(4865),
-       Es = Gs(1733),
-       Ks = Gs(1481);
- 
-     function bs(ss) {
-       let {
-         text: ws,
-         shareLabel: Gs
-       } = ss;
-       const {
- ... (18 more removed lines; see GitHub link above)
+   37106: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(rr, Wr, or) {
+               rr.exports = or(7588)
+             },
+             5036: function(rr, Wr, or) {
+               or(1719), or(5677), or(6394), or(5334), or(6969), or(2021), or(8328), or(2129);
+               var mr = or(1287);
+               rr.exports = mr.Promise
+             },
+             2582: function(rr, Wr, or) {
+               or(1646), or(6394), or(2004), or(462), or(8407), or(2429), or(1172), or(8288), or(1274), or(8201), or(6626), or(3211), or(9952), or(15), or(9831), or(7521), or(2972), or(6956), or(5222), or(2257);
+               var mr = or(1287);
+ ... (5365 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L39-L67` → after: `L5386-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5386-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L5386-L5412) · [Before (L39-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L39-L67)

```diff
-           disabled: os,
-           children: os ? bs("general:copied") : Us ? Gs : bs("general:copy")
-         })]
-       })
-     }
-   },
-   37530: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       DevPhoneTestOverlay: () => Qs
-     });
-     var us = Gs(67),
-       ns = Gs(37047),
-       cs = Gs(795),
-       Es = Gs(367),
-       Ks = Gs(37174),
-       bs = Gs(5465),
- ... (13 more removed lines; see GitHub link above)
+           __webpack_module_cache__ = {};
+ 
+         function __nested_webpack_require_223763__(rr) {
+           var Wr = __webpack_module_cache__[rr];
+           if (void 0 !== Wr) return Wr.exports;
+           var or = __webpack_module_cache__[rr] = {
+             id: rr,
+             exports: {}
+           };
+           return __webpack_modules__[rr](or, or.exports, __nested_webpack_require_223763__), or.exports
+         }
+         __nested_webpack_require_223763__.n = function(rr) {
+           var Wr = rr && rr.__esModule ? function() {
+             return rr.default
+           } : function() {
+             return rr
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L69-L75` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L5414) · [Before (L69-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L69-L75)

```diff
-             const ss = await fetch(cs.e, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: ws
-               } = await ss.json();
-             return Array.isArray(ws) && "string" === typeof ws[0] ? ws[0] : null
+             return this || new Function("return this")()
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L77` → after: `L5416-L9444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5416-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L5416-L9444) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L77)

```diff
-             return console.warn("The dev server gave no LAN address for the phone link", ss), null
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(rr, Wr) {
+           return Object.prototype.hasOwnProperty.call(rr, Wr)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return TV
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var rr = __nested_webpack_require_223763__(4296),
+             Wr = __nested_webpack_require_223763__(5103),
+             or = {
+               one: function(rr, Wr) {
+ ... (4013 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L79-L207` → after: `L9446-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L9446-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L9446-L9450) · [Before (L79-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L79-L207)

```diff
-         }().then((ss => {
-           Gs && ws((0, Us.n)(window.location.href, ss, (0, Zs.l)()))
-         })), () => {
-           Gs = !1
-         }
-       }), [ss]), ss
-     }
- 
-     function ks(ss) {
-       let {
-         text: ws
-       } = ss;
-       const {
-         data: Gs,
-         size: cs
-       } = (0, us.useMemo)((() => (0, ns.encode)(ws, {
- ... (113 more removed lines; see GitHub link above)
+ 
+           function im(rr, Wr) {
+             (null == Wr || Wr > rr.length) && (Wr = rr.length);
+             for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
+             return mr
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L209-L287` → after: `L9452-L10943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L9452-L10943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L9452-L10943) · [Before (L209-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L209-L287)

```diff
-         }
-         this.mask = us, this.applyMask(us), this.drawFormatBits(us)
-       }
-       size;
-       mask;
-       modules = [];
-       types = [];
-       getModule(ss, ws) {
-         return ss >= 0 && ss < this.size && ws >= 0 && ws < this.size && this.modules[ws][ss]
-       }
-       drawFunctionPatterns() {
-         for (let Gs = 0; Gs < this.size; Gs++) this.setFunctionModule(6, Gs, Gs % 2 === 0, us.Timing), this.setFunctionModule(Gs, 6, Gs % 2 === 0, us.Timing);
-         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
-         const ss = this.getAlignmentPatternPositions(),
-           ws = ss.length;
-         for (let Gs = 0; Gs < ws; Gs++)
- ... (63 more removed lines; see GitHub link above)
+           sm.origXMLHttpRequest = XMLHttpRequest;
+           var Pm = function() {
+               function rr(rr, Wr, or) {
+                 this.resp = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.resp = rr, this.item = Wr, this.onUpdateCallback = or, this.mockReader()
+               }
+               var or = rr.prototype;
+               return or.set = function(rr, Wr, or) {
+                 return Reflect.set(rr, Wr, or)
+               }, or.get = function(rr, Wr) {
+                 var or = this,
+                   mr = Reflect.get(rr, Wr);
+                 switch (Wr) {
+                   case "arrayBuffer":
+                   case "blob":
+                   case "formData":
+                   case "json":
+ ... (1476 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L290-L312` → after: `L10946-L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR10946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L10946-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L10946-L10955) · [Before (L290-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L290-L312)

```diff
-           }(ns);
-         for (let Us = 0, Ps = 0; Us < us; Us++) {
-           const ws = ss.slice(Ps, Ps + Ks - ns + (Us < Es ? 0 : 1));
-           Ps += ws.length;
-           const Gs = Ts(ws, os);
-           Us < Es && ws.push(0), bs.push(ws.concat(Gs))
-         }
-         const Zs = [];
-         for (let Us = 0; Us < bs[0].length; Us++) bs.forEach(((ss, ws) => {
-           (Us !== Ks - ns || ws >= Es) && Zs.push(ss[Us])
-         }));
-         return Zs
-       }
-       drawCodewords(ss) {
-         if (ss.length !== Math.floor(Bs(this.version) / 8)) throw new RangeError("Invalid argument");
-         let ws = 0;
- ... (7 more removed lines; see GitHub link above)
+           }
+ 
+           function FV(rr) {
+             for (var Wr = 1; Wr < arguments.length; Wr++) {
+               var or = null != arguments[Wr] ? arguments[Wr] : {};
+               Wr % 2 ? QV(Object(or), !0).forEach((function(Wr) {
+                 (0, lV.Z)(rr, Wr, or[Wr])
+               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : QV(Object(or)).forEach((function(Wr) {
+                 Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
+               }))
```

#### 9. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L314-L579` → after: `L10957-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR10957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L10957-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/239.js#L10957-L11892) · [Before (L314-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/239.js#L314-L579)

```diff
-         }
-       }
-       applyMask(ss) {
-         if (ss < 0 || ss > 7) throw new RangeError("Mask value out of range");
-         for (let ws = 0; ws < this.size; ws++)
-           for (let Gs = 0; Gs < this.size; Gs++) {
-             let us;
-             switch (ss) {
-               case 0:
-                 us = (Gs + ws) % 2 === 0;
-                 break;
-               case 1:
-                 us = ws % 2 === 0;
-                 break;
-               case 2:
-                 us = Gs % 3 === 0;
- ... (250 more removed lines; see GitHub link above)
+             return rr
+           }
+           var aV = function(rr) {
+               if (!rr || 0 === rr.length) return {};
+               for (var Wr = {}, or = rr.split(";"), mr = 0; mr < or.length; mr++) {
+                 var xr = or[mr].indexOf("=");
+                 if (!(xr < 0)) {
+                   var Vr = or[mr].substring(0, xr).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
+                     Zr = or[mr].substring(xr + 1, or[mr].length);
+                   try {
+                     Vr = decodeURIComponent(Vr)
+                   } catch (rr) {}
+                   try {
+                     Zr = decodeURIComponent(Zr)
+                   } catch (rr) {}
+                   Wr[Vr] = Zr
+ ... (920 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4-L182` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L4-L51) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L4-L182)

```diff
-   37049: function(ss) {
-     var ws;
-     "undefined" !== typeof self && self, ws = function() {
-       return function(ss) {
-         var ws = {};
- 
-         function Gs(us) {
-           if (ws[us]) return ws[us].exports;
-           var ns = ws[us] = {
-             i: us,
-             l: !1,
-             exports: {}
-           };
-           return ss[us].call(ns.exports, ns, ns.exports, Gs), ns.l = !0, ns.exports
-         }
-         return Gs.m = ss, Gs.c = ws, Gs.d = function(ss, ws, us) {
- ... (163 more removed lines; see GitHub link above)
+   37111: (rr, Wr, or) => {
+     or.d(Wr, {
+       encode: () => br
+     });
+     var mr = (rr => (rr[rr.Border = -1] = "Border", rr[rr.Data = 0] = "Data", rr[rr.Function = 1] = "Function", rr[rr.Position = 2] = "Position", rr[rr.Timing = 3] = "Timing", rr[rr.Alignment = 4] = "Alignment", rr))(mr || {});
+     const xr = [1, 0],
+       Vr = [2, 3],
+       Zr = [3, 2],
+       dr = {
+         L: [0, 1],
+         M: xr,
+         Q: Vr,
+         H: Zr
+       },
+       Rr = /^\d*$/,
+       gr = /^[A-Z0-9 $%*+./:-]*$/,
+ ... (32 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L186-L212` → after: `L54-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L54-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L54-L93) · [Before (L186-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L186-L212)

```diff
-         var bs = {
-           inversionAttempts: "attemptBoth"
-         };
- 
-         function os(ss, ws, Gs, ns) {
-           void 0 === ns && (ns = {});
-           var cs = bs;
-           Object.keys(cs || {}).forEach((function(ss) {
-             cs[ss] = ns[ss] || cs[ss]
-           }));
-           var Es = "attemptBoth" === cs.inversionAttempts || "invertFirst" === cs.inversionAttempts,
-             os = "onlyInvert" === cs.inversionAttempts || "invertFirst" === cs.inversionAttempts,
-             Zs = us.binarize(ss, ws, Gs, Es),
-             Us = Zs.binarized,
-             Ps = Zs.inverted,
-             xs = Ks(os ? Ps : Us);
- ... (11 more removed lines; see GitHub link above)
+         this.mask = mr, this.applyMask(mr), this.drawFormatBits(mr)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(rr, Wr) {
+         return rr >= 0 && rr < this.size && Wr >= 0 && Wr < this.size && this.modules[Wr][rr]
+       }
+       drawFunctionPatterns() {
+         for (let or = 0; or < this.size; or++) this.setFunctionModule(6, or, or % 2 === 0, mr.Timing), this.setFunctionModule(or, 6, or % 2 === 0, mr.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const rr = this.getAlignmentPatternPositions(),
+           Wr = rr.length;
+         for (let or = 0; or < Wr; or++)
+           for (let mr = 0; mr < Wr; mr++) 0 === or && 0 === mr || 0 === or && mr === Wr - 1 || or === Wr - 1 && 0 === mr || this.drawAlignmentPattern(rr[or], rr[mr]);
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L214-L216` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L95-L102) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L214-L216)

```diff
-         var cs = function() {
-           function ss(ss, ws) {
-             this.width = ss, this.data = new Uint8ClampedArray(ss * ws)
+       }
+       drawFinderPattern(rr, Wr) {
+         for (let or = -4; or <= 4; or++)
+           for (let xr = -4; xr <= 4; xr++) {
+             const Vr = Math.max(Math.abs(xr), Math.abs(or)),
+               Zr = rr + xr,
+               dr = Wr + or;
+             Zr >= 0 && Zr < this.size && dr >= 0 && dr < this.size && this.setFunctionModule(Zr, dr, 2 !== Vr && 4 !== Vr, mr.Position)
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L218-L231` → after: `L104-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L104-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L104-L131) · [Before (L218-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L218-L231)

```diff
-           return ss.prototype.get = function(ss, ws) {
-             return this.data[ws * this.width + ss]
-           }, ss.prototype.set = function(ss, ws, Gs) {
-             this.data[ws * this.width + ss] = Gs
-           }, ss
-         }();
-         ws.binarize = function(ss, ws, Gs, Es) {
-           if (ss.length !== ws * Gs * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var Ks = new cs(ws, Gs), bs = 0; bs < ws; bs++)
-             for (var os = 0; os < Gs; os++) {
-               var Zs = ss[4 * (os * ws + bs) + 0],
-                 Us = ss[4 * (os * ws + bs) + 1],
-                 Ps = ss[4 * (os * ws + bs) + 2];
-               Ks.set(bs, os, .2126 * Zs + .7152 * Us + .0722 * Ps)
+       }
+       drawAlignmentPattern(rr, Wr) {
+         for (let or = -2; or <= 2; or++)
+           for (let xr = -2; xr <= 2; xr++) this.setFunctionModule(rr + xr, Wr + or, 1 !== Math.max(Math.abs(xr), Math.abs(or)), mr.Alignment)
+       }
+       setFunctionModule(rr, Wr, or) {
+         let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mr.Function;
+         this.modules[Wr][rr] = or, this.types[Wr][rr] = xr
+       }
+       addEccAndInterleave(rr) {
+         const Wr = this.version,
+           or = this.ecc;
+         if (rr.length !== kr(Wr, or)) throw new RangeError("Invalid argument");
+         const mr = Br[or[0]][Wr],
+           xr = Er[or[0]][Wr],
+           Vr = Math.floor(Or(Wr) / 8),
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L233-L262` → after: `L133-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L133-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L133-L156) · [Before (L233-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L233-L262)

```diff
-           for (var xs = Math.ceil(ws / 8), qs = Math.ceil(Gs / 8), ks = new cs(xs, qs), Qs = 0; Qs < qs; Qs++)
-             for (var Ms = 0; Ms < xs; Ms++) {
-               var ls = 0,
-                 Cs = 1 / 0,
-                 ms = 0;
-               for (os = 0; os < 8; os++)
-                 for (bs = 0; bs < 8; bs++) {
-                   var gs = Ks.get(8 * Ms + bs, 8 * Qs + os);
-                   ls += gs, Cs = Math.min(Cs, gs), ms = Math.max(ms, gs)
-                 }
-               var rs = ls / Math.pow(8, 2);
-               if (ms - Cs <= 24 && (rs = Cs / 2, Qs > 0 && Ms > 0)) {
-                 var Ds = (ks.get(Ms, Qs - 1) + 2 * ks.get(Ms - 1, Qs) + ks.get(Ms - 1, Qs - 1)) / 4;
-                 Cs < Ds && (rs = Ds)
-               }
-               ks.set(Ms, Qs, rs)
- ... (14 more removed lines; see GitHub link above)
+             return Wr
+           }(xr);
+         for (let nr = 0, Sr = 0; nr < mr; nr++) {
+           const Wr = rr.slice(Sr, Sr + dr - xr + (nr < Zr ? 0 : 1));
+           Sr += Wr.length;
+           const or = hr(Wr, gr);
+           nr < Zr && Wr.push(0), Rr.push(Wr.concat(or))
+         }
+         const Xr = [];
+         for (let nr = 0; nr < Rr[0].length; nr++) Rr.forEach(((rr, Wr) => {
+           (nr !== dr - xr || Wr >= Zr) && Xr.push(rr[nr])
+         }));
+         return Xr
+       }
+       drawCodewords(rr) {
+         if (rr.length !== Math.floor(Or(this.version) / 8)) throw new RangeError("Invalid argument");
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L271-L282` → after: `L159-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L159-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L159-L202) · [Before (L271-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L271-L282)

```diff
-       }, function(ss, ws, Gs) {
-         Object.defineProperty(ws, "__esModule", {
-           value: !0
-         });
-         var us = Gs(0),
-           ns = Gs(6),
-           cs = Gs(9),
-           Es = Gs(10);
- 
-         function Ks(ss, ws) {
-           for (var Gs = ss ^ ws, us = 0; Gs;) us++, Gs &= Gs - 1;
-           return us
+       }
+       applyMask(rr) {
+         if (rr < 0 || rr > 7) throw new RangeError("Mask value out of range");
+         for (let Wr = 0; Wr < this.size; Wr++)
+           for (let or = 0; or < this.size; or++) {
+             let mr;
+             switch (rr) {
+               case 0:
+                 mr = (or + Wr) % 2 === 0;
+                 break;
+               case 1:
+                 mr = Wr % 2 === 0;
+                 break;
+               case 2:
+                 mr = or % 3 === 0;
+                 break;
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L284-L286` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L204-L209) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L284-L286)

```diff
- 
-         function bs(ss, ws) {
-           return ws << 1 | ss
+         for (let mr = 0; mr < this.size; mr++) {
+           let Wr = !1,
+             or = 0;
+           const xr = [0, 0, 0, 0, 0, 0, 0];
+           for (let Vr = 0; Vr < this.size; Vr++) this.modules[Vr][mr] === Wr ? (or++, 5 === or ? rr += 3 : or > 5 && rr++) : (this.finderPenaltyAddHistory(or, xr), Wr || (rr += 40 * this.finderPenaltyCountPatterns(xr)), Wr = this.modules[Vr][mr], or = 1);
+           rr += 40 * this.finderPenaltyTerminateAndCount(Wr, or, xr)
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L288-L524` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L211-L214) · [Before (L288-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L288-L524)

```diff
-         var os = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
-             bits: 24188,
-             formatInfo: {
-               errorCorrectionLevel: 1,
- ... (221 more removed lines; see GitHub link above)
+         for (let mr = 0; mr < this.size - 1; mr++)
+           for (let Wr = 0; Wr < this.size - 1; Wr++) {
+             const or = this.modules[mr][Wr];
+             or === this.modules[mr][Wr + 1] && or === this.modules[mr + 1][Wr] && or === this.modules[mr + 1][Wr + 1] && (rr += 3)
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L529-L616` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L244-L247) · [Before (L529-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L529-L616)

```diff
-         function Ps(ss) {
-           var ws = function(ss) {
-             var ws = ss.height,
-               Gs = Math.floor((ws - 17) / 4);
-             if (Gs <= 6) return Es.VERSIONS[Gs - 1];
-             for (var us = 0, ns = 5; ns >= 0; ns--)
-               for (var cs = ws - 9; cs >= ws - 11; cs--) us = bs(ss.get(cs, ns), us);
-             var os = 0;
-             for (cs = 5; cs >= 0; cs--)
-               for (ns = ws - 9; ns >= ws - 11; ns--) os = bs(ss.get(cs, ns), os);
-             for (var Zs, Us = 1 / 0, Ps = 0, xs = Es.VERSIONS; Ps < xs.length; Ps++) {
-               var qs = xs[Ps];
-               if (qs.infoBits === us || qs.infoBits === os) return qs;
-               var ks = Ks(us, qs.infoBits);
-               ks < Us && (Zs = qs, Us = ks), (ks = Ks(os, qs.infoBits)) < Us && (Zs = qs, Us = ks)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function Ur(rr, Wr, or) {
+       if (Wr < 0 || Wr > 31 || rr >>> Wr !== 0) throw new RangeError("Value out of range");
+       for (let mr = Wr - 1; mr >= 0; mr--) or.push(rr >>> mr & 1)
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L618-L644` → after: `L249-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L249-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L249-L263) · [Before (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L618-L644)

```diff
-         function Ks(ss, ws) {
-           for (var Gs = [], us = "", ns = [10, 12, 14][ws], cs = ss.readBits(ns); cs >= 3;) {
-             if ((os = ss.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var Es = Math.floor(os / 100),
-               Ks = Math.floor(os / 10) % 10,
-               bs = os % 10;
-             Gs.push(48 + Es, 48 + Ks, 48 + bs), us += Es.toString() + Ks.toString() + bs.toString(), cs -= 3
-           }
-           if (2 === cs) {
-             if ((os = ss.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             Es = Math.floor(os / 10), Ks = os % 10, Gs.push(48 + Es, 48 + Ks), us += Es.toString() + Ks.toString()
-           } else if (1 === cs) {
-             var os;
-             if ((os = ss.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Gs.push(48 + os), us += os.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function zr(rr, Wr) {
+       return 0 !== (rr >>> Wr & 1)
+     }
+     class Dr {
+       constructor(rr, Wr, or) {
+         if (this.mode = rr, this.numChars = Wr, this.bitData = or, Wr < 0) throw new RangeError("Invalid argument");
+         this.bitData = or.slice()
+       }
+       getData() {
+         return this.bitData.slice()
+       }
+     }
+     const pr = [1, 10, 12, 14],
+       Kr = [2, 9, 11, 13],
+       Lr = [4, 8, 16, 16];
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L646-L657` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L265-L267) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L646-L657)

```diff
-         function os(ss, ws) {
-           for (var Gs = [], us = "", ns = [9, 11, 13][ws], cs = ss.readBits(ns); cs >= 2;) {
-             var Es = ss.readBits(11),
-               Ks = Math.floor(Es / 45),
-               os = Es % 45;
-             Gs.push(bs[Ks].charCodeAt(0), bs[os].charCodeAt(0)), us += bs[Ks] + bs[os], cs -= 2
-           }
-           return 1 === cs && (Ks = ss.readBits(6), Gs.push(bs[Ks].charCodeAt(0)), us += bs[Ks]), {
-             bytes: Gs,
-             text: us
-           }
-         }
+     function lr(rr, Wr) {
+       return rr[Math.floor((Wr + 7) / 17) + 1]
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L659-L673` → after: `L269-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L269-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L269-L273) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L659-L673)

```diff
-         function Zs(ss, ws) {
-           for (var Gs = [], us = "", ns = [8, 16, 16][ws], cs = ss.readBits(ns), Es = 0; Es < cs; Es++) {
-             var Ks = ss.readBits(8);
-             Gs.push(Ks)
-           }
-           try {
-             us += decodeURIComponent(Gs.map((function(ss) {
-               return "%" + ("0" + ss.toString(16)).substr(-2)
-             })).join(""))
-           } catch (bs) {}
-           return {
-             bytes: Gs,
-             text: us
-           }
-         }
+     function Qr(rr) {
+       const Wr = [];
+       for (const or of rr) Ur(or, 8, Wr);
+       return new Dr(Lr, rr.length, Wr)
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L675-L9416` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L275-L283) · [Before (L675-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L675-L9416)

```diff
-         function Us(ss, ws) {
-           for (var Gs = [], us = "", ns = [8, 10, 12][ws], cs = ss.readBits(ns), Ks = 0; Ks < cs; Ks++) {
-             var bs = ss.readBits(13),
-               os = Math.floor(bs / 192) << 8 | bs % 192;
-             os += os < 7936 ? 33088 : 49472, Gs.push(os >> 8, 255 & os), us += String.fromCharCode(Es.shiftJISTable[os])
-           }
-           return {
-             bytes: Gs,
-             text: us
-           }
-         }
-         ws.decode = function(ss, ws) {
-           for (var Gs, Es, bs, Ps, xs = new cs.BitStream(ss), qs = ws <= 9 ? 0 : ws <= 26 ? 1 : 2, ks = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8726 more removed lines; see GitHub link above)
+     function Fr(rr) {
+       if (!Cr(rr)) throw new RangeError("String contains non-numeric characters");
+       const Wr = [];
+       for (let or = 0; or < rr.length;) {
+         const mr = Math.min(rr.length - or, 3);
+         Ur(Number.parseInt(rr.substring(or, or + mr), 10), 3 * mr + 1, Wr), or += mr
+       }
+       return new Dr(pr, rr.length, Wr)
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9418-L9509` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L285-L294) · [Before (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9418-L9509)

```diff
-         function ns(ss, ws, Gs, us) {
-           var ns = ss.x - ws.x + Gs.x - us.x,
-             cs = ss.y - ws.y + Gs.y - us.y;
-           if (0 === ns && 0 === cs) return {
-             a11: ws.x - ss.x,
-             a12: ws.y - ss.y,
-             a13: 0,
-             a21: Gs.x - ws.x,
-             a22: Gs.y - ws.y,
-             a23: 0,
-             a31: ss.x,
-             a32: ss.y,
-             a33: 1
-           };
-           var Es = ws.x - Gs.x,
-             Ks = us.x - Gs.x,
- ... (76 more removed lines; see GitHub link above)
+     function ar(rr) {
+       if (!Ar(rr)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const Wr = [];
+       let or;
+       for (or = 0; or + 2 <= rr.length; or += 2) {
+         let mr = 45 * Xr.indexOf(rr.charAt(or));
+         mr += Xr.indexOf(rr.charAt(or + 1)), Ur(mr, 11, Wr)
+       }
+       return or < rr.length && Ur(Xr.indexOf(rr.charAt(or)), 6, Wr), new Dr(Kr, rr.length, Wr)
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9511-L9515` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L296-L298) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9511-L9515)

```diff
-         function ns(ss) {
-           return ss.reduce((function(ss, ws) {
-             return ss + ws
-           }))
-         }
+     function Cr(rr) {
+       return Rr.test(rr)
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9517-L9538` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L300-L302) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9517-L9538)

```diff
-         function cs(ss, ws, Gs, ns) {
-           var cs, Es, Ks, bs, os = [{
-               x: Math.floor(ss.x),
-               y: Math.floor(ss.y)
-             }],
-             Zs = Math.abs(ws.y - ss.y) > Math.abs(ws.x - ss.x);
-           Zs ? (cs = Math.floor(ss.y), Es = Math.floor(ss.x), Ks = Math.floor(ws.y), bs = Math.floor(ws.x)) : (cs = Math.floor(ss.x), Es = Math.floor(ss.y), Ks = Math.floor(ws.x), bs = Math.floor(ws.y));
-           for (var Us = Math.abs(Ks - cs), Ps = Math.abs(bs - Es), xs = Math.floor(-Us / 2), qs = cs < Ks ? 1 : -1, ks = Es < bs ? 1 : -1, Qs = !0, Ms = cs, ls = Es; Ms !== Ks + qs; Ms += qs) {
-             var Cs = Zs ? ls : Ms,
-               ms = Zs ? Ms : ls;
-             if (Gs.get(Cs, ms) !== Qs && (Qs = !Qs, os.push({
-                 x: Cs,
-                 y: ms
-               }), os.length === ns + 1)) break;
-             if ((xs += Ps) > 0) {
-               if (ls === bs) break;
- ... (6 more removed lines; see GitHub link above)
+     function Ar(rr) {
+       return gr.test(rr)
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9540-L9550` → after: `L304-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L304-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L304-L312) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9540-L9550)

```diff
-         function Es(ss, ws, Gs, us) {
-           var ns, Es = ws.y - ss.y,
-             Ks = ws.x - ss.x,
-             bs = cs(ss, ws, Gs, Math.ceil(us / 2)),
-             os = cs(ss, {
-               x: ss.x - Ks,
-               y: ss.y - Es
-             }, Gs, Math.ceil(us / 2)),
-             Zs = bs.shift() + os.shift() - 1;
-           return (ns = os.concat(Zs)).concat.apply(ns, bs)
-         }
+     function fr(rr, Wr) {
+       let or = 0;
+       for (const mr of rr) {
+         const rr = lr(mr.mode, Wr);
+         if (mr.numChars >= 1 << rr) return Number.POSITIVE_INFINITY;
+         or += 4 + rr + mr.bitData.length
+       }
+       return or
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9552-L9561` → after: `L314-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L314-L319) · [Before (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9552-L9561)

```diff
-         function Ks(ss, ws) {
-           var Gs = ns(ss) / ns(ws),
-             us = 0;
-           return ws.forEach((function(ws, ns) {
-             us += Math.pow(ss[ns] - ws * Gs, 2)
-           })), {
-             averageSize: Gs,
-             error: us
-           }
-         }
+     function wr(rr) {
+       rr = encodeURI(rr);
+       const Wr = [];
+       for (let or = 0; or < rr.length; or++) "%" !== rr.charAt(or) ? Wr.push(rr.charCodeAt(or)) : (Wr.push(Number.parseInt(rr.substring(or + 1, or + 3), 16)), or += 2);
+       return Wr
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9563-L9591` → after: `L321-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L321-L329) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9563-L9591)

```diff
-         function bs(ss, ws, Gs) {
-           try {
-             var us = Es(ss, {
-                 x: -1,
-                 y: ss.y
-               }, Gs, ws.length),
-               ns = Es(ss, {
-                 x: ss.x,
-                 y: -1
-               }, Gs, ws.length),
-               cs = Es(ss, {
-                 x: Math.max(0, ss.x - ss.y) - 1,
-                 y: Math.max(0, ss.y - ss.x) - 1
-               }, Gs, ws.length),
-               bs = Es(ss, {
-                 x: Math.min(Gs.width, ss.x + ss.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function Or(rr) {
+       if (rr < nr || rr > Sr) throw new RangeError("Version number out of range");
+       let Wr = (16 * rr + 128) * rr + 64;
+       if (rr >= 2) {
+         const or = Math.floor(rr / 7) + 2;
+         Wr -= (25 * or - 10) * or - 55, rr >= 7 && (Wr -= 36)
+       }
+       return Wr
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9593-L9602` → after: `L331-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L331-L333) · [Before (L9593-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9593-L9602)

```diff
-         function os(ss, ws) {
-           for (var Gs = Math.round(ws.x); ss.get(Gs, Math.round(ws.y));) Gs--;
-           for (var us = Math.round(ws.x); ss.get(us, Math.round(ws.y));) us++;
-           for (var ns = (Gs + us) / 2, cs = Math.round(ws.y); ss.get(Math.round(ns), cs);) cs--;
-           for (var Es = Math.round(ws.y); ss.get(Math.round(ns), Es);) Es++;
-           return {
-             x: ns,
-             y: (cs + Es) / 2
-           }
-         }
+     function kr(rr, Wr) {
+       return Math.floor(Or(rr) / 8) - Er[Wr[0]][rr] * Br[Wr[0]][rr]
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9604-L9626` → after: `L335-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L335-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L335-L375) · [Before (L9604-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9604-L9626)

```diff
-         function Zs(ss, ws, Gs, cs, Ks) {
-           var os, Zs, Us;
-           try {
-             os = function(ss, ws, Gs, cs) {
-               var Ks = (ns(Es(ss, Gs, cs, 5)) / 7 + ns(Es(ss, ws, cs, 5)) / 7 + ns(Es(Gs, ss, cs, 5)) / 7 + ns(Es(ws, ss, cs, 5)) / 7) / 4;
-               if (Ks < 1) throw new Error("Invalid module size");
-               var bs = Math.round(us(ss, ws) / Ks),
-                 os = Math.round(us(ss, Gs) / Ks),
-                 Zs = Math.floor((bs + os) / 2) + 7;
-               switch (Zs % 4) {
-                 case 0:
-                   Zs++;
-                   break;
-                 case 2:
-                   Zs--
-               }
- ... (7 more removed lines; see GitHub link above)
+     function hr(rr, Wr) {
+       const or = Wr.map((rr => 0));
+       for (const mr of rr) {
+         const rr = mr ^ or.shift();
+         or.push(0), Wr.forEach(((Wr, mr) => or[mr] ^= cr(Wr, rr)))
+       }
+       return or
+     }
+ 
+     function cr(rr, Wr) {
+       if (rr >>> 8 !== 0 || Wr >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let or = 0;
+       for (let mr = 7; mr >= 0; mr--) or = or << 1 ^ 285 * (or >>> 7), or ^= (Wr >>> mr & 1) * rr;
+       return or
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9628-L9660` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L377-L381) · [Before (L9628-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9628-L9660)

```diff
-           var Ps = Gs.x - cs.x + Ks.x,
-             xs = Gs.y - cs.y + Ks.y,
-             qs = (us(cs, Ks) + us(cs, Gs)) / 2 / Us,
-             ks = 1 - 3 / qs,
-             Qs = {
-               x: cs.x + ks * (Ps - cs.x),
-               y: cs.y + ks * (xs - cs.y)
-             },
-             Ms = ws.map((function(ws) {
-               var Gs = (ws.top.startX + ws.top.endX + ws.bottom.startX + ws.bottom.endX) / 4,
-                 cs = (ws.top.y + ws.bottom.y + 1) / 2;
-               if (ss.get(Math.floor(Gs), Math.floor(cs))) {
-                 var Es = [ws.top.endX - ws.top.startX, ws.bottom.endX - ws.bottom.startX, ws.bottom.y - ws.top.y + 1];
-                 return ns(Es), {
-                   x: Gs,
-                   y: cs,
- ... (17 more removed lines; see GitHub link above)
+           for (const nr of [xr, Vr, Zr]) Xr && mr <= 8 * kr(or, nr) && (Wr = nr);
+           const Er = [];
+           for (const xr of rr) {
+             Ur(xr.mode[0], 4, Er), Ur(xr.numChars, lr(xr.mode, or), Er);
+             for (const rr of xr.getData()) Er.push(rr)
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9662-L9763` → after: `L383-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L383-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L383-L398) · [Before (L9662-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9662-L9763)

```diff
-         }
-         ws.locate = function(ss) {
-           for (var ws = [], Gs = [], cs = [], Es = [], Ks = function(us) {
-               for (var Ks = 0, bs = !1, os = [0, 0, 0, 0, 0], Zs = function(ws) {
-                   var cs = ss.get(ws, us);
-                   if (cs === bs) Ks++;
-                   else {
-                     os = [os[1], os[2], os[3], os[4], Ks], Ks = 1, bs = cs;
-                     var Zs = ns(os) / 7,
-                       Us = Math.abs(os[0] - Zs) < Zs && Math.abs(os[1] - Zs) < Zs && Math.abs(os[2] - 3 * Zs) < 3 * Zs && Math.abs(os[3] - Zs) < Zs && Math.abs(os[4] - Zs) < Zs && !cs,
-                       Ps = ns(os.slice(-3)) / 3,
-                       xs = Math.abs(os[2] - Ps) < Ps && Math.abs(os[3] - Ps) < Ps && Math.abs(os[4] - Ps) < Ps && cs;
-                     if (Us) {
-                       var qs = ws - os[3] - os[4],
-                         ks = qs - os[2],
-                         Qs = {
- ... (86 more removed lines; see GitHub link above)
+           const Br = 8 * kr(or, Wr);
+           Ur(0, Math.min(4, Br - Er.length), Er), Ur(0, (8 - Er.length % 8) % 8, Er);
+           for (let xr = 236; Er.length < Br; xr ^= 253) Ur(xr, 8, Er);
+           const zr = Array.from({
+             length: Math.ceil(Er.length / 8)
+           }, (() => 0));
+           return Er.forEach(((rr, Wr) => zr[Wr >>> 3] |= rr << 7 - (7 & Wr))), new Nr(or, Wr, zr, gr)
+         }(zr, dr[or], gr, Xr, Er, Rr),
+         Kr = function(rr) {
+           let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+           if (!Wr) return rr;
+           const {
+             size: or
+           } = rr, xr = or + 2 * Wr;
+           rr.size = xr, rr.data.forEach((rr => {
+             for (let or = 0; or < Wr; or++) rr.unshift(!1), rr.push(!1)
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9765-L9825` → after: `L400-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L400-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/240.js#L400-L423) · [Before (L9765-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/240.js#L9765-L9825)

```diff
-           if (0 === Ps.length) return null;
-           var xs = function(ss, ws, Gs) {
-               var ns, cs, Es, Ks, bs, os, Zs, Us = us(ss, ws),
-                 Ps = us(ws, Gs),
-                 xs = us(ss, Gs);
-               return Ps >= Us && Ps >= xs ? (bs = (ns = [ws, ss, Gs])[0], os = ns[1], Zs = ns[2]) : xs >= Ps && xs >= Us ? (bs = (cs = [ss, ws, Gs])[0], os = cs[1], Zs = cs[2]) : (bs = (Es = [ss, Gs, ws])[0], os = Es[1], Zs = Es[2]), (Zs.x - os.x) * (bs.y - os.y) - (Zs.y - os.y)  … [truncated]
-                 bottomLeft: bs,
-                 topLeft: os,
-                 topRight: Zs
-               }
-             }(Ps[0].points[0], Ps[0].points[1], Ps[0].points[2]),
-             qs = xs.topRight,
-             ks = xs.topLeft,
-             Qs = xs.bottomLeft,
-             Ms = Zs(ss, cs, qs, ks, Qs),
-             ls = [];
- ... (45 more removed lines; see GitHub link above)
+           for (let mr = 0; mr < Wr; mr++) rr.data.unshift(Array.from({
+             length: xr
+           }, (rr => !1))), rr.data.push(Array.from({
+             length: xr
+           }, (rr => !1)));
+           const Vr = mr.Border;
+           rr.types.forEach((rr => {
+             for (let or = 0; or < Wr; or++) rr.unshift(Vr), rr.push(Vr)
+           }));
+           for (let mr = 0; mr < Wr; mr++) rr.types.unshift(Array.from({
+             length: xr
+           }, (rr => Vr))), rr.types.push(Array.from({
+             length: xr
+           }, (rr => Vr)));
+           return rr
+         }({
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L2)

```diff
- export const ids = [241];
+ export const ids = [240, 241];
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L4)

```diff
-   37052: (ss, ws, Gs) => {
+   37246: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Rr
+     });
+     var mr = or(4904),
+       xr = or(1329),
+       Vr = or(4936),
+       Zr = or(1733),
+       dr = or(1425);
+ 
+     function Rr(rr) {
+       let {
+         text: Wr,
+         shareLabel: or
+       } = rr;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6-L8` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L47) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L6-L8)

```diff
-       compilePagePack: () => Zs,
-       prefetchCompiler: () => bs,
-       reconcileHint: () => os
+       DevPhoneTestOverlay: () => Ur
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L10-L14` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L49-L59) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L10-L14)

```diff
-     var us = Gs(8875),
-       ns = Gs(8924),
-       cs = Gs(5187),
-       Es = Gs(8909),
-       Ks = Gs(8917);
+     var mr = or(68),
+       xr = or(37111),
+       Vr = or(815),
+       Zr = or(380),
+       dr = or(37246),
+       Rr = or(5468),
+       gr = or(1432),
+       Xr = or(5494),
+       nr = or(5499),
+       Sr = or(1425);
+     const Er = "DevPhoneTest";
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L17-L23` → after: `L62-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L62-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L62-L519) · [Before (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L17-L23)

```diff
-       (0, us.loadPageShaderPackCompiler)()
-     }
-     async function os() {
-       const ss = await (0, us.loadPageShaderPackCompiler)();
-       await (ss ? (0, ns.reconcileStoredShaderPackHint)(ss) : (0, ns.forgetShaderPackActiveHint)())
-     }
-     async function Zs(ss) {
+       const [rr, Wr] = (0, mr.useState)((() => {
+         if ((0, nr.g)(window.location.hostname, (0, Xr.j)())) return window.location.href;
+         const rr = (0, Xr.q)();
+         return null !== rr ? (0, nr.n)(window.location.href, rr) : void 0
+       }));
+       return (0, mr.useEffect)((() => {
+         if (void 0 !== rr) return;
+         let or = !0;
+         return async function() {
+           if ((0, Vr.o)(Zr.d.localDomain)) return Zr.d.localDomain;
+           try {
+             const rr = await fetch(Vr.e, {
+                 cache: "no-store"
+               }),
+               {
+                 addresses: Wr
+ ... (442 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L25-L61` → after: `L521-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L521-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/241.js#L521-L582) · [Before (L25-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/241.js#L25-L61)

```diff
-       const Gs = await (0, us.loadPageShaderPackCompiler)();
-       if (!Gs) return {
-         status: "none"
-       };
-       const bs = await (0, Ks.withCurrentPreset)(ss, Gs);
-       let os = null;
-       const Zs = () => os ??= Gs.Qp((0, ns.storedShaderPackFiles)(bs), (0, cs.shaderPackTextures)()),
-         Us = await (0, Es.e)(bs, Gs, Zs),
-         Ps = (0, ns.storedPackOutcome)(Us, Gs);
-       if ("none" === Ps.kind || void 0 !== (null === (ws = ss.validation) || void 0 === ws ? void 0 : ws.failedInGame)) return {
-         status: "none"
-       };
-       const xs = Zs();
-       if ("blocked" === Ps.kind) return {
-         status: "blocked",
-         messageKey: Ps.messageKey,
- ... (21 more removed lines; see GitHub link above)
+       if (!zr) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof rr);
+       const pr = function(rr, Wr) {
+           let or, mr, dr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             Rr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             gr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Xr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(nr <= dr && dr <= Rr && Rr <= Sr) || gr < -1 || gr > 7) throw new RangeError("Invalid value");
+           for (or = dr;; or++) {
+             const xr = 8 * kr(or, Wr),
+               Vr = fr(rr, or);
+             if (Vr <= xr) {
+               mr = Vr;
+               break
+             }
+             if (or >= Rr) throw new RangeError("Data too long")
+           }
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4-L39` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/242.js#L4-L9825) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/242.js#L4-L39)

```diff
-   37057: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       PRESET_SOURCES: () => us
-     });
-     const us = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
- ... (20 more removed lines; see GitHub link above)
+   37119: function(rr) {
+     var Wr;
+     "undefined" !== typeof self && self, Wr = function() {
+       return function(rr) {
+         var Wr = {};
+ 
+         function or(mr) {
+           if (Wr[mr]) return Wr[mr].exports;
+           var xr = Wr[mr] = {
+             i: mr,
+             l: !1,
+             exports: {}
+           };
+           return rr[mr].call(xr.exports, xr, xr.exports, or), xr.l = !0, xr.exports
+         }
+         return or.m = rr, or.c = Wr, or.d = function(rr, Wr, mr) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/243.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/243.js#L4-L6)

```diff
-   37065: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       parseShaderPack: () => us
+   37124: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       compilePagePack: () => Xr,
+       prefetchCompiler: () => Rr,
+       reconcileHint: () => gr
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L22` → after: `L16-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L16-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/243.js#L16-L49) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/243.js#L9-L22)

```diff
-     function us(ss) {
-       var ws, Gs;
-       const us = ss.get("shaderPackUrl"),
-         ns = null !== (ws = ss.get("shaderPackMode")) && void 0 !== ws ? ws : "strict";
-       if (null === us) {
-         if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(ss) {
-           return "strict" === ss || "allow" === ss
-         }(ns)) throw new Error(`Unknown shaderPackMode "${ns}" - use strict or allow`);
-       const cs = (null !== (Gs = ss.get("variants")) && void 0 !== Gs ? Gs : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
-       if (void 0 !== cs) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${cs.trim()}`);
+     function Rr() {
+       (0, mr.loadPageShaderPackCompiler)()
+     }
+     async function gr() {
+       const rr = await (0, mr.loadPageShaderPackCompiler)();
+       await (rr ? (0, xr.reconcileStoredShaderPackHint)(rr) : (0, xr.forgetShaderPackActiveHint)())
+     }
+     async function Xr(rr) {
+       var Wr;
+       const or = await (0, mr.loadPageShaderPackCompiler)();
+       if (!or) return {
+         status: "none"
+       };
+       const Rr = await (0, dr.withCurrentPreset)(rr, or);
+       let gr = null;
+       const Xr = () => gr ??= or.PJ((0, xr.storedShaderPackFiles)(Rr), (0, Vr.shaderPackTextures)()),
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L24-L25` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/243.js#L51-L60) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/243.js#L24-L25)

```diff
-         url: us,
-         mode: ns
+         status: "active",
+         pack: {
+           name: Br,
+           variants: Er.variants,
+           keepCircleShadows: !0 === Nr,
+           ...Ur && {
+             preset: Ur,
+             presetCopy: nr
+           }
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244, 245];
+ export const ids = [244];
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   37093: (ss, ws, Gs) => {
+   37130: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/244.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/244.js#L6-L7)

```diff
-       reportJsMainStall: () => Ks,
-       resetJsMainStallReport: () => bs
+       PRESET_SOURCES: () => mr
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L9-L15` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/244.js#L8-L38) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/244.js#L9-L15)

```diff
-     var us = Gs(37098),
-       ns = Gs(2132),
-       cs = Gs(37105);
-     let Es = !1;
- 
-     function Ks(ss, ws, Gs, Ks) {
-       Es || (Es = !0, (0, ns.reportClientError)("wasm_load", (0, cs.d)(ss, ws, Gs, Ks, (0, cs.h)()), "JS-mainStall", !0, us.CAPPED_COUNTS_VISIT_CAP))
+     const mr = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/245.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/245.js#L4-L10)

```diff
-   37098: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CAPPED_COUNTS_VISIT_CAP: () => cs,
-       reportCappedWasmFailure: () => bs,
-       reportUncappedWasmFailure: () => Ks,
-       reportWasmCrash: () => ns,
-       reportWasmFailure: () => Es
+   37138: (rr, Wr, or) => {
+     or.d(Wr, {
+       parseShaderPack: () => mr
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L15-L34` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/245.js#L10-L26) · [Before (L15-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/245.js#L15-L34)

```diff
-       (0, us.reportClientError)("wasm_load", ss.message, ss.code)
-     }
-     const cs = us.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Es(ss, ws, Gs, ns) {
-       (0, us.reportClientError)(ss, ws, Gs, !1, us.MAX_ERRORS_PER_VISIT, {
-         context: ns
-       })
-     }
- 
-     function Ks(ss, ws, Gs, ns) {
-       (0, us.reportClientError)(ss, ws, Gs, !1, 1 / 0, {
-         context: ns
-       })
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       var Wr, or;
+       const mr = rr.get("shaderPackUrl"),
+         xr = null !== (Wr = rr.get("shaderPackMode")) && void 0 !== Wr ? Wr : "strict";
+       if (null === mr) {
+         if (rr.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== rr.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(rr) {
+           return "strict" === rr || "allow" === rr
+         }(xr)) throw new Error(`Unknown shaderPackMode "${xr}" - use strict or allow`);
+       const Vr = (null !== (or = rr.get("variants")) && void 0 !== or ? or : "").split(",").find((rr => rr.trim().startsWith("liteShaderPack")));
+       if (void 0 !== Vr) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Vr.trim()}`);
+       return {
+         url: mr,
+         mode: xr
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/246.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/246.js#L2)

```diff
- export const ids = [245, 246];
+ export const ids = [246, 247];
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/246.js#L4-L41) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   37098: (ss, ws, Gs) => {
+   37156: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       reportJsMainStall: () => dr,
+       resetJsMainStallReport: () => Rr
+     });
+     var mr = or(37161),
+       xr = or(2136),
+       Vr = or(37165);
+     let Zr = !1;
+ 
+     function dr(rr, Wr, or, dr) {
+       Zr || (Zr = !0, (0, xr.reportClientError)("wasm_load", (0, Vr.e)(rr, Wr, or, dr, (0, Vr.g)()), "JS-mainStall", !0, mr.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function Rr() {
+       Zr = !1
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L12` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/246.js#L49) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/246.js#L12)

```diff
-     var us = Gs(2132);
+     var mr = or(2136);
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L37-L136` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/246.js#L74) · [Before (L37-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/246.js#L37-L136)

```diff
-   39480: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ds,
-       i: () => zs,
-       m: () => Os,
-       o: () => ys
-     });
-     var us = Gs(39510),
-       ns = Gs(3018),
-       cs = Gs(39538),
-       Es = Gs(3021),
-       Ks = Gs(37098),
-       bs = Gs(2153),
-       os = Gs(5323),
-       Zs = Gs(5575),
-       Us = Gs(5566),
- ... (84 more removed lines; see GitHub link above)
+   37174: (rr, Wr, or) => {
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L138-L1283` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/246.js#L76) · [Before (L138-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/246.js#L138-L1283)

```diff
-       if (ss instanceof WebAssembly.RuntimeError) return !0;
-       const ws = ss instanceof Error ? ss.stack : void 0;
-       return "string" === typeof ws && cs.test(ws)
-     }
- 
-     function Ks(ss, ws, Gs) {
-       var ns;
-       const Es = ss instanceof Error ? ss.name : "thrown",
-         Ks = (ss instanceof Error && null !== (ns = ss.stack) && void 0 !== ns ? ns : "").split("\n").filter((ss => cs.test(ss))).slice(0, 8).map((ss => ss.trim())),
-         bs = null === ws ? "wasm memory unknown" : `wasm memory ${Math.round(ws/2**20)} MB`,
-         os = null === Gs.panic ? "" : `, panic: ${(0,us.j)(Gs.panic)}`,
-         Zs = `${Es}: ${ss instanceof Error?ss.message:String(ss)}`;
-       return `${(0,us.n)(Gs.kind,Gs.refusedBytes)} ${Zs} (${bs})${os}${Ks.length>0?` | ${Ks.join(" < ")}`:""}`
-     }
-     const bs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
- 
- ... (1130 more removed lines; see GitHub link above)
+       return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   37145: (ss, ws, Gs) => {
+   37161: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/247.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/247.js#L6-L8)

```diff
-       ALL_DEV_TOOLS: () => Es,
-       coreDevTools: () => os,
-       devTools: () => bs
+       CAPPED_COUNTS_VISIT_CAP: () => Vr,
+       reportCappedWasmFailure: () => Rr,
+       reportUncappedWasmFailure: () => dr,
+       reportWasmCrash: () => xr,
+       reportWasmFailure: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L10-L18` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/247.js#L12-L15) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/247.js#L10-L18)

```diff
-     var us = Gs(987),
-       ns = Gs(1505),
-       cs = Gs(37154);
-     const Es = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function Ks() {
-       const {
-         noaDevTools: ss
-       } = await Gs.e(309).then((() => Gs(45495)));
-       return ss
+     var mr = or(2136);
+ 
+     function xr(rr) {
+       (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L20-L62` → after: `L17-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L17-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/247.js#L17-L35) · [Before (L20-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/247.js#L20-L62)

```diff
-     const bs = new class {
-         constructor() {
-           this.loadHost = Ks, this.tools = Es
-         }
-         setHost(ss) {
-           this.tools = null === ss ? Es : ss.tools, this.loadHost = null === ss ? Ks : async () => ss
-         }
-         supports(ss) {
-           return this.tools.has(ss)
-         }
-         async downloadScene(ss, ws) {
-           const Gs = await this.loadHost();
-           await Gs.downloadScene(ss, ws)
-         }
-         async setAmbientLightIntensity(ss) {
-           const ws = await this.loadHost();
- ... (27 more removed lines; see GitHub link above)
+     const Vr = mr.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function Zr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
+         context: xr
+       })
+     }
+ 
+     function dr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
+         context: xr
+       })
+     }
+ 
+     function Rr(rr, Wr, or, xr) {
+       (0, mr.reportClientError)(rr, Wr, or, !1, Vr, {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [247, 248];
+ export const ids = [248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/248.js#L4) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/248.js#L4-L10)

```diff
-   37154: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us
-     });
-     const us = new Set(["chunkBorders"])
-   },
-   37145: (ss, ws, Gs) => {
+   37214: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L16-L25` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/248.js#L9-L24) · [Before (L16-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/248.js#L16-L25)

```diff
-     var us = Gs(987),
-       ns = Gs(1505),
-       cs = Gs(37154);
-     const Es = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function Ks() {
-       const {
-         noaDevTools: ss
-       } = await Gs.e(309).then((() => Gs(45495)));
-       return ss
-     }
+     var mr = or(1443);
+     const xr = {
+       tools: or(37222).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
+       }
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L27-L66` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L26-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/248.js#L26-L48) · [Before (L27-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/248.js#L27-L66)

```diff
-         constructor() {
-           this.loadHost = Ks, this.tools = Es
-         }
-         setHost(ss) {
-           this.tools = null === ss ? Es : ss.tools, this.loadHost = null === ss ? Ks : async () => ss
-         }
-         supports(ss) {
-           return this.tools.has(ss)
-         }
-         async downloadScene(ss, ws) {
-           const Gs = await this.loadHost();
-           await Gs.downloadScene(ss, ws)
-         }
-         async setAmbientLightIntensity(ss) {
-           const ws = await this.loadHost();
-           await ws.setAmbientLightIntensity(ss)
- ... (24 more removed lines; see GitHub link above)
+       constructor() {
+         this.host = xr
+       }
+       setHost(rr) {
+         this.host = null !== rr && void 0 !== rr ? rr : xr
+       }
+       supports(rr) {
+         return this.host.tools.has(rr)
+       }
+       downloadScene(rr, Wr) {
+         return this.host.downloadScene(rr, Wr)
+       }
+       setAmbientLightIntensity(rr) {
+         return this.host.setAmbientLightIntensity(rr)
+       }
+       capturePhoto(rr, Wr, or) {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249];
+ export const ids = [248, 249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L4)

```diff
-   40163: (ss, ws, Gs) => {
+   37222: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr
+     });
+     const mr = new Set(["chunkBorders"])
+   },
+   37214: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L6-L8` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L12-L13) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => Ns,
-       isOnboardingShort: () => Xs,
-       showOnboardingPopup: () => As
+       coreDevTools: () => xr,
+       devTools: () => Vr
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10-L484` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L15-L28) · [Before (L10-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L10-L484)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(1389),
-       Ks = Gs(1473),
-       bs = Gs(1618),
-       os = Gs(2585),
-       Zs = Gs(1733),
-       Us = Gs(1164),
-       Ps = Gs(6040),
-       xs = Gs(1860),
-       qs = Gs(418),
-       ks = Gs(1852),
-       Qs = Gs(2930),
-       Ms = Gs(1315),
-       ls = Gs(37444),
- ... (459 more removed lines; see GitHub link above)
+     var mr = or(1443);
+     const xr = {
+       tools: or(37222).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L486-L641` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L30) · [Before (L486-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L486-L641)

```diff
-     }
- 
-     function Ns(ss) {
-       return ss < 500
-     }
- 
-     function Xs(ss) {
-       return ss < 320
-     }
- 
-     function As() {
-       const ss = {
-           finished: !1,
-           signIn: !1
-         },
-         ws = {
- ... (140 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L644` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L33) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L644)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.host = xr
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L646-L655` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L35-L36) · [Before (L646-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L646-L655)

```diff
-       save(ss, ws) {
-         ss !== this.userContext && this.sendHeld(), this.userContext = ss;
-         for (const [us, ns] of ws) this.pending.set(us, ns);
-         if (null !== this.timer) return;
-         const Gs = this.lastSentAt + 1100 - Date.now();
-         Gs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Gs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       setHost(rr) {
+         this.host = null !== rr && void 0 !== rr ? rr : xr
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L657-L658` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L38-L39) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L657-L658)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       supports(rr) {
+         return this.host.tools.has(rr)
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L660-L670` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L41-L51) · [Before (L660-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L660-L670)

```diff
-       send(ss) {
-         const ws = Array.from(this.pending, (ss => {
-           let [ws, Gs] = ss;
-           return {
-             au: ws,
-             fu: Gs
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), ns.e.updateCosmetics(ss, ws).catch((ss => {
-           console.error("Failed to update cosmetics", ss)
-         }))
+       downloadScene(rr, Wr) {
+         return this.host.downloadScene(rr, Wr)
+       }
+       setAmbientLightIntensity(rr) {
+         return this.host.setAmbientLightIntensity(rr)
+       }
+       capturePhoto(rr, Wr, or) {
+         return this.host.capturePhoto(rr, Wr, or)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L673-L767` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/249.js#L54-L56) · [Before (L673-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/249.js#L673-L767)

```diff
- 
-     function Es(ss, ws) {
-       for (const [Gs, us] of ws) ss.setPlayerCosmetics(Gs, us);
-       if (null === us.gameBridge.latest("connectedGame").websocketUrl) cs.save(ss, ws);
-       else
-         for (const [Gs, ns] of ws) us.gameBridge.send("updateMyCosmetic", {
-           au: Gs,
-           fu: ns
-         })
-     }
-   },
-   37157: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => ls,
-       f: () => os,
-       g: () => ks,
- ... (79 more removed lines; see GitHub link above)
+     (0, mr.T)((() => {
+       Vr.setHost(xr)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L16` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L4-L8) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L4-L16)

```diff
-   37211: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => uw,
-       h: () => yw,
-       j: () => Ww,
-       n: () => Rw,
-       r: () => Lw,
-       t: () => Cw,
-       x: () => rw,
-       z: () => Dw,
-       D: () => zw,
-       F: () => Vw,
-       I: () => Fw
+   40069: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       isMoreOptionsInFooter: () => Tr,
+       isOnboardingShort: () => Yr,
+       showOnboardingPopup: () => sr
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L18-L54` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L10-L31) · [Before (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L18-L54)

```diff
-     var us = Gs(884),
-       ns = Gs(22),
-       cs = Gs(100),
-       Es = Gs(1935),
-       Ks = Gs(6220),
-       bs = Gs(5290),
-       os = Gs(5299),
-       Zs = Gs(5391),
-       Us = Gs(5386),
-       Ps = Gs(41);
-     const {
-       windows: xs,
-       target: qs,
-       stepDown: ks,
-       stepUp: Qs,
-       noGain: Ms,
- ... (21 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1329),
+       dr = or(1415),
+       Rr = or(1604),
+       gr = or(2585),
+       Xr = or(1733),
+       nr = or(1090),
+       Sr = or(6046),
+       Er = or(1856),
+       Br = or(423),
+       Nr = or(1854),
+       Ur = or(2950),
+       zr = or(1270),
+       Dr = or(37520),
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L56-L61` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L33-L36) · [Before (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L56-L61)

```diff
-     function Fs(ss, ws, Gs) {
-       const {
-         fast: us,
-         masked: ns,
-         longFrame: cs,
-         paced: Es
+     function ar(rr) {
+       let {
+         open: Wr,
+         onToggle: or
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L63` → after: `L38-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L38-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L38-L52) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L63)

```diff
-       return !cs && (us && !Es || ws) ? ns && !Gs ? "hold" : "rise" : ns ? ss.dropping ? "break" : "hold" : (cs ? us || ws : us && !Gs) ? "hold" : "break"
+       const {
+         t: mr
+       } = (0, Zr.v)();
+       return (0, Qr.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": Wr,
+         "aria-controls": Wr ? Fr : void 0,
+         onClick: () => {
+           Wr || (0, Sr.n)("more"), or()
+         },
+         children: [mr("homePage:onboardingMoreOptions"), (0, Qr.jsx)(lr.e, {
+           name: Wr ? "caret-up" : "caret-down"
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L65-L74` → after: `L54-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L54-L60) · [Before (L65-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L65-L74)

```diff
-     const zs = xs.windowMs,
-       Os = xs.settleMs,
-       Is = xs.graceMs,
-       es = xs.minIntervals,
-       Bs = 1e3 * es / zs,
-       Hs = Math.floor(1e4 / zs),
-       Ts = Ms.backoffMs,
-       hs = Ms.maxMs;
-     class Ss {
-       constructor(ss, ws) {
+     const Cr = Object.entries(Er.b).filter((rr => {
+       let [, Wr] = rr;
+       return "default" === Wr.cosmeticPack
+     }));
+ 
+     function Ar(rr) {
+       return Nr.d.default.colourGroups[rr].colours.map(((rr, Wr) => {
```

#### 6. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L76-L172` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L62-L63) · [Before (L76-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L76-L172)

```diff
-           lowest: Gs,
-           startStep: us = 0,
-           noGain: ns = null,
-           storesNoGain: cs = !0,
-           upWait: Es = null,
-           probeShare: Ks = 0,
-           fpsCap: bs = null
-         } = ws;
-         this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
-           kind: "watch"
-         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
-         const os = Gs + 1;
-         this.downUntilMs = new Array(os).fill(0), this.downBackoffMs = new Array(os).fill(0), this.noGainFps = new Array(os).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(os).fill(0), this.lenientUpFps = new Array(os).fill(0), t … [truncated]
-       }
-       currentStep() {
-         return this.step
- ... (81 more removed lines; see GitHub link above)
+           rbg: or,
+           order: mr
```

#### 7. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L174-L214` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L65-L68) · [Before (L174-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L174-L214)

```diff
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: us,
-           step: this.step,
-           fps: Math.round(10 * ss) / 10,
-           windows: ws,
-           masked: cs,
-           dropping: ns
-         });
-         const Es = this.phase;
-         switch (Es.kind) {
-           case "watch": {
-             cs || 1 !== ws || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
-             const Es = !ns && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Qs.recoverGain;
-             return void this.watch(ss, ws, Fs(Gs, Es, !1), ns, cs, us)
-           }
-           case "down": {
- ... (25 more removed lines; see GitHub link above)
+         return {
+           rbg: or,
+           order: mr,
+           index: Wr
```

#### 8. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L216-L330` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L70) · [Before (L216-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L216-L330)

```diff
-       }
-       watch(ss, ws, Gs, us, ns, cs) {
-         const Es = this.climbed;
-         null !== Es && !us && !ns && ++Es.heldWindows >= Qs.heldWindows && (this.climbed = null, this.record(cs, ss, "held"), this.hooks.held(this.step)), us ? (this.dropRun += ws, this.dropRunFpsSum += ss * ws, this.dropRunMasked ||= ns, ns || (this.dropRunClean += ws, this.drop … [truncated]
-         const Ks = null !== this.climbed ? Qs : ks;
-         if (this.dropRun >= (this.dropRunMasked ? Ks.maskedWindows : Ks.dropWindows)) {
-           const ws = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
-             Gs = this.dropRunClean >= ks.dropWindows && ws < this.noGainFps[this.step] * Ms.heavierShare;
-           this.resetDropRun();
-           const us = this.climbed;
-           return void(null !== us ? (this.failUp(this.step, us.from, ss, cs), this.climbed = us.below) : this.step < this.lowest && (Gs || this.waitOver(cs)) && (this.climbing = !1, this.phase = {
-             kind: "down",
-             from: this.step,
-             fromFps: ws,
-             early: !this.waitOver(cs),
-             judged: 0,
- ... (99 more removed lines; see GitHub link above)
+       })).sort(((rr, Wr) => rr.order - Wr.order))
```

#### 9. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L332-L339` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L72-L73) · [Before (L332-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L332-L339)

```diff
-     var ts = Gs(37220),
-       Rs = Gs(2743),
-       Ws = Gs(5468),
-       Vs = Gs(37224);
-     const Ls = "autoGraphics",
-       ps = "autoGraphicsProbe",
-       vs = 6048e5,
-       Ys = "startScale";
+     const fr = Ar("eyes"),
+       wr = Ar("skin");
```

#### 10. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L341-L342` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L75-L79) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L341-L342)

```diff
-     function as() {
-       return (0, bs.S)(ns.e.get("clientEscMenuOptions").pixelScale) * (0, bs.O)()
+     function Or(rr, Wr) {
+       var or;
+       if (void 0 === Wr || "default" !== (null === (or = (0, Ur.m)(rr, Wr)) || void 0 === or ? void 0 : or.cosmeticPack)) return null;
+       const mr = (0, Ur.i)(Wr);
+       return mr && [mr[0], Number(mr[1])]
```

#### 11. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L345-L351` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L82-L83) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L345-L351)

```diff
-     function fs() {
-       const ss = as(),
-         ws = (0, bs.t)(ss);
-       return (0, Us.c)() ? function(ss, ws) {
-         const Gs = Zw(ss, ws) + 1;
-         return ss.slice(Gs < ss.length ? Gs : 0)
-       }(ws, ss) : null === (0, Us.j)() ? ws : ws.slice(Zw(ws, ss))
+     function kr(rr, Wr, or) {
+       return `${rr}_${Wr}_${or}`
```

#### 12. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L355-L375` → after: `L86-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L86-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L86-L129) · [Before (L355-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L355-L375)

```diff
-     function Xs() {
-       if (null === Ns) {
-         const ss = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: ws,
-             weakKeepShare: Gs
-           } = os.d.probe;
-         if (null === ss) Ns = {
-           share: (0, Zs.g)() ? Gs : 0,
-           byUrl: !1
-         };
-         else {
-           const us = Number(ss),
-             ns = 1 === us ? (0, Rs.c)() ? Gs : ws : us > .5 && us < 1 ? us : 0;
-           0 !== us && 0 === ns && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ns = {
-             share: ns,
- ... (5 more removed lines; see GitHub link above)
+     function hr(rr) {
+       let {
+         label: Wr,
+         colours: or,
+         picked: mr,
+         onPick: xr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Zr.v)();
+       return (0, Qr.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Qr.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: Wr
+         }), (0, Qr.jsx)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L378-L379` → after: `L132-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L132-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L132-L272) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L378-L379)

```diff
-     function As() {
-       return Xs().share
+     function cr(rr) {
+       let {
+         moreOptions: Wr,
+         onToggleMoreOptions: or,
+         moreOptionsBelowPresets: xr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Zr.v)(), {
+         userContext: Rr,
+         isUserContextUpdating: gr
+       } = (0, Lr.d)(), [, Xr] = (0, mr.useReducer)((rr => rr + 1), 0), nr = (0, mr.useRef)({}), Er = (0, mr.useRef)(null), Nr = (0, mr.useRef)({}), Ur = (0, Kr.d)(), lr = {
+         ...Rr.getPlayerCosmetics(),
+         ...Er.current
+       }, Ar = (0, mr.useRef)(null);
+       (0, mr.useEffect)((() => {
+ ... (125 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L382-L383` → after: `L278-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L278-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L278-L296) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L382-L383)

```diff
-     function ds() {
-       return Xs().byUrl ? ps : Ls
+     function er(rr) {
+       let {
+         disabled: Wr,
+         loading: or,
+         onPress: mr,
+         withIcon: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Zr.v)();
+       return (0, Qr.jsxs)(Xr.e, {
+         className: "OnboardingSignInButton",
+         disabled: Wr,
+         loading: or,
+         onClick: mr,
+         children: [xr && (0, Qr.jsx)(lr.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L386-L388` → after: `L299-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L299-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L299-L320) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L386-L388)

```diff
-     function is() {
-       const ss = Ps.f.getItem(ds());
-       return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
+     function Ir(rr) {
+       const {
+         t: Wr
+       } = (0, Zr.v)();
+       return (0, Qr.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, Qr.jsx)(lr.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, Qr.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, Qr.jsx)("span", {
+             children: Wr("appPrompts:signInTitle")
+           }), (0, Qr.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: Wr("appPrompts:optional")
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L393-L395` → after: `L409-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L409-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L409-L484) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L393-L395)

```diff
-         untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
-         backoffMs: ss.backoffMs,
-         fps: ss.fps
+         field: (0, Qr.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: kr,
+           onFocus: rr => {
+             rr.target === dr.current && Nr(!0)
+           },
+           children: [(0, Qr.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: Wr("general:name")
+           }), null === Ar && (0, Qr.jsx)(qr.d, {}), null !== Ar && (0, Qr.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, Qr.jsx)(Hr.e, {
+               className: "OnboardingNameInput",
+               ariaLabel: Wr("general:name"),
+               maxLength: vr.l,
+               defaultValue: Ar,
+ ... (60 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L400-L413` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L489) · [Before (L400-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L400-L413)

```diff
-       return void 0 === ss || "number" !== typeof ss.fps ? null : {
-         untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
-         backoffMs: ss.backoffMs,
-         fps: ss.fps
-       }
-     }
-     let Gw = null;
- 
-     function uw() {
-       if (null === Gw) {
-         const ss = new URLSearchParams(window.location.search).get("msaa");
-         Gw = ns.e.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, Ks.h)("antiAliasing") && (0, Rs.c)())
-       }
-       return Gw
+       return rr < 500
```

#### 18. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L417-L418` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L493) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L417-L418)

```diff
-       const ws = "number" === typeof ss ? Date.now() - ss : -1;
-       return ws >= 0 && ws < vs
+       return rr < 320
```

#### 19. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L423` → after: `L497-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L497-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L497-L522) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L423)

```diff
-       return Ew ??= (0, cs.getDeviceDefaultPixelScale)(), Kw(Ew)
+       const rr = {
+           finished: !1,
+           signIn: !1
+         },
+         Wr = {
+           press: null
+         };
+       return Rr.NotificationProvider.showCustomPopup({
+         body: or => (0, Qr.jsx)(yr, {
+           onFinish: Wr => {
+             rr.finished || ((0, Sr.j)(), Wr && (0, Sr.w)(), rr.finished = !0, rr.signIn = Wr, or())
+           },
+           doneRef: Wr
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L427-L428` → after: `L526-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L526-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L526-L633) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L427-L428)

```diff
-       const ws = ns.e.get("clientEscMenuOptions");
-       return ws.pixelSmoothing && !(0, Ks.h)("pixelScale") && ws.pixelScale === ss
+       let {
+         onFinish: Wr,
+         doneRef: or
+       } = rr;
+       const {
+         t: xr
+       } = (0, Zr.v)(), [Rr, gr] = (0, mr.useState)(!1), Er = (0, mr.useRef)(!1), Br = ur((() => {
+         Wr(Er.current)
+       })), Nr = rr => {
+         Er.current = rr, gr(rr), Br.submit()
+       };
+       (0, mr.useEffect)((() => {
+         !Br.busy && Rr && gr(!1)
+       }), [Br.busy, Rr]);
+       const Ur = Br.busy ? Rr ? "signIn" : "done" : null,
+         zr = rr => ({
+ ... (92 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L430-L445` → after: `L635-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L635-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L635-L670) · [Before (L430-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L430-L445)

```diff
-     let jw = null,
-       bw = 0;
- 
-     function ow() {
-       if (null === jw || bw !== as()) {
-         var ss;
-         bw = as();
-         const ws = Number(null !== (ss = new URLSearchParams(window.location.search).get(Ys)) && void 0 !== ss ? ss : ""),
-           Gs = fs();
-         if (ws > 0 && ws <= 1) jw = (0, bs.G)(Gs, Gs[0] / ws);
-         else {
-           const ss = is(),
-             ws = Zw(Gs, as()),
-             us = !(0, Rs.k)() && nw(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === as() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
-           jw = "number" === typeof us ? Math.min(ws, (0, bs.G)(Gs, us)) : ws
-         }
+   },
+   37520: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr
+     });
+     var mr = or(2321),
+       xr = or(1793);
+     const Vr = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(rr, Wr) {
+         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
+         for (const [mr, xr] of Wr) this.pending.set(mr, xr);
+         if (null !== this.timer) return;
+         const or = this.lastSentAt + 1100 - Date.now();
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L447-L457` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L672) · [Before (L447-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L447-L457)

```diff
-       return jw
-     }
- 
-     function Zw(ss, ws) {
-       return (0, bs.G)(ss, (0, bs.K)(ws))
-     }
- 
-     function Uw(ss, ws, Gs) {
-       const us = ss.length - 1;
-       return !(0, cs.isMobile)() || As() > 0 && ((0, Rs.c)() || (0, Zs.g)()) ? us : Math.min(us, Math.max(Gs, Zw(ss, ws) + os.d.pixels.mobileRungsBelowStart))
-     }
+     };
```

#### 23. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L460-L505` → after: `L675-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L675-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L675-L681) · [Before (L460-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L460-L505)

```diff
-       var Gs;
-       const us = ws.indexOf(null !== (Gs = ss.failedUpN) && void 0 !== Gs ? Gs : -1);
-       return us >= 0 && nw(ss.failedUpAt) ? {
-         step: us,
-         untilMs: performance.now() + os.d.stepUp.failWaitsMs[0]
-       } : null
-     }
-     let xw = null,
-       qw = !1,
-       kw = "";
-     const Qw = new Set;
- 
-     function Mw() {
-       for (const ss of Qw) ss()
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+       for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
+       if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
+       else
+         for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
+           OV: or,
+           kV: xr
+         })
```

#### 24. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L508-L509` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L703-L704) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L508-L509)

```diff
-     function yw() {
-       Mw()
+     function gr(rr) {
+       return Rr[rr]
```

#### 25. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L513-L515` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L708) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L513-L515)

```diff
-       return Qw.add(ss), () => {
-         Qw.delete(ss)
-       }
+       return (0, dr.e)(rr) ? "outdated" : rr instanceof mr.e ? 429 === rr.httpCode ? "busy" : "server" : "offline"
```

#### 26. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L519-L607` → after: `L712-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L712-L717) · [Before (L519-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L519-L607)

```diff
-       var ns;
-       if (null !== xw || qw || (0, Rs.k)()) return;
-       const cs = (0, ts.b)(ss, ws, Gs);
-       null !== cs && ((0, Rs.n)(cs.vendor), "" !== cs.renderer && (0, us.w)(cs.vendor, cs.renderer)), kw = `${ss}:${(null===cs||void 0===cs?void 0:cs.renderer)||(null===cs||void 0===cs?void 0:cs.vendor)||""}`, (null === (ns = is()) || void 0 === ns ? void 0 : ns.gpu) !== kw && (P … [truncated]
-         gpu: kw
-       }), jw = null), ew(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var ss;
-           null === (ss = xw) || void 0 === ss || ss.hidden()
-         } catch (ws) {
-           Vw(), console.error("The quality steps stopped", ws)
-         }
-       }))
-     }
-     let Ow = 0,
-       Iw = !0;
- ... (73 more removed lines; see GitHub link above)
+       return (0, Zr.postJsonWithMetricsCookiesAndJsonResponse)(`${Vr.clientSideServerUrls.indexUrl}${Wr}`, or, {
+         retries: 3
+       }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Wr, rr), {
+         outcome: "failed",
+         failure: Xr(rr)
+       })))
```

#### 27. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L610-L611` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L720-L721) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L610-L611)

```diff
-     function Bw() {
-       null !== xw && as() !== Ow && (jw = null, ew())
+     function Sr(rr) {
+       return "outcome" in rr && "failed" === rr.outcome
```

#### 28. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L615-L619` → after: `L725-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L725-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L725-L728) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L615-L619)

```diff
-       Ps.f.setItem(ds(), {
-         ...is(),
-         ...ss,
-         gpu: kw
-       })
+       return console.error("Error when trying to get with new name from DB", rr), {
+         outcome: "refused",
+         message: rr
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L621-L627` → after: `L730-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L730-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L730-L735) · [Before (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L621-L627)

```diff
-     let Tw = 0,
-       hw = 0,
-       Sw = 0,
-       tw = !1;
- 
-     function Rw() {
-       Tw++
+     async function Br(rr) {
+       const Wr = await nr(rr, "/index/name/random", {});
+       return Sr(Wr) ? Wr : "err" in Wr ? Er(Wr.err) : (rr.setPlayerName(Wr.name), {
+         outcome: "changed",
+         name: Wr.name
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L629-L632` → after: `L737-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L737-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L737-L746) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L629-L632)

```diff
- 
-     function Ww(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       Bw(), null !== xw && (ss - Sw >= 1e3 && (tw = Tw - hw > os.d.sceneChange.meshesPerSecond, hw = Tw, Sw = ss), Vs.d.isHeld() || Ws.e.isHeld() ? xw.paused(ss) : xw.frame(ss, ws, Gs && !document.hidden && Jw(), tw || us > 0 || (0, Es.j)()))
+     async function Nr(rr, Wr) {
+       const or = await nr(rr, "/index/name/update", {
+         name: Wr
+       });
+       return Sr(or) ? or : "err" in or ? Er(or.err) : or.nameExists ? {
+         outcome: "taken"
+       } : (rr.setPlayerName(Wr), {
+         outcome: "changed",
+         name: Wr
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L635-L644` → after: `L749-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L749-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/250.js#L749-L765) · [Before (L635-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/250.js#L635-L644)

```diff
-     function Vw() {
-       if (!qw) {
-         qw = !0, null !== xw && (xw = null, Iw && Hw({
-           noGain: void 0
-         }));
-         try {
-           Mw()
-         } catch (ss) {
-           console.error("The quality steps' resize to the player's n failed", ss)
-         }
+     function Ur(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const mr = 1 === Wr ? 1 : 10 ** (Wr - 1),
+         Vr = String(mr + Math.floor(or() * (10 ** Wr - mr)));
+       return `${rr.slice(0,xr.l-Wr)}${Vr}`
+     }
+     const zr = [1, 2, 3, 4];
+     async function Dr(rr, Wr) {
+       const or = await Nr(rr, Wr);
+       if ("taken" !== or.outcome) return or;
+       for (const mr of zr) {
+         const or = Ur(Wr, mr),
+           xr = await Nr(rr, or);
+         if ("taken" !== xr.outcome) return xr
+       }
+       return {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L29` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L4-L16) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L4-L29)

```diff
-   37345: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       MAX_BLOCK_ID: () => us,
-       armourReductionOf: () => ps,
-       clipSizeOf: () => Ls,
-       creativeAltNames: () => jw,
-       creativeCategoryOf: () => sw,
-       creativeItemCategories: () => Ks,
-       creativeItemCategoryIcons: () => bs,
-       creativeItemIds: () => is,
-       descriptionOf: () => Rs,
-       displayNameOf: () => ts,
-       dropsNothing: () => as,
-       enchantmentPerksOf: () => As,
-       gunTypeOf: () => Ys,
-       harvestsNullLevelOf: () => fs,
- ... (10 more removed lines; see GitHub link above)
+   37293: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => WW,
+       d: () => QW,
+       g: () => tW,
+       i: () => GW,
+       m: () => IW,
+       q: () => DW,
+       r: () => LW,
+       t: () => lW,
+       u: () => aW,
+       y: () => eW,
+       C: () => FW
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L31-L57` → after: `L18-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L18-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L18-L52) · [Before (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L31-L57)

```diff
-     const us = 8646,
-       ns = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       cs = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       Es = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       Ks = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       bs = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(899),
+       xr = or(20),
+       Vr = or(103),
+       Zr = or(1920),
+       dr = or(6249),
+       Rr = or(5294),
+       gr = or(5299),
+       Xr = or(5402),
+       nr = or(5393),
+       Sr = or(37);
+     const {
+       windows: Er,
+       target: Br,
+       stepDown: Nr,
+       stepUp: Ur,
+       noGain: zr,
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L62-L67` → after: `L57-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L57-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L57-L329) · [Before (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L62-L67)

```diff
-       const us = Ps(ss);
-       let ns = null,
-         cs = [];
-       return ss => {
-         const Es = us(ss);
-         if (0 !== Es) return null === ns && (ns = ws.split(Zs.t), cs = new Array(ns.length)), cs[Es - 1] ??= Gs(ns[Es - 1])
+       const {
+         fast: mr,
+         masked: xr,
+         longFrame: Vr,
+         paced: Zr
+       } = rr;
+       return !Vr && (mr && !Zr || Wr) ? xr && !or ? "hold" : "rise" : xr ? rr.dropping ? "break" : "hold" : (Vr ? mr || Wr : mr && !or) ? "hold" : "break"
+     }
+     const Cr = Er.windowMs,
+       Ar = Er.settleMs,
+       fr = Er.graceMs,
+       wr = Er.minIntervals,
+       Or = 1e3 * wr / Cr,
+       kr = Math.floor(1e4 / Cr),
+       hr = zr.backoffMs,
+       cr = zr.maxMs;
+ ... (257 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L71` → after: `L341-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L341-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L341-L374) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L71)

```diff
-     function qs(ss) {
+     function Hr() {
+       return (0, Rr.H)(xr.d.get("clientEscMenuOptions").pixelScale) * (0, Rr.C)()
+     }
+ 
+     function ur() {
+       const rr = Hr(),
+         Wr = (0, Rr.o)(rr);
+       return (0, nr.e)() ? function(rr, Wr) {
+         const or = gW(rr, Wr) + 1;
+         return rr.slice(or < rr.length ? or : 0)
+       }(Wr, rr) : null === (0, nr.k)() ? Wr : Wr.slice(gW(Wr, rr))
+     }
+     let Tr = null;
+ 
+     function Yr() {
+       if (null === Tr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L75-L76` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L378-L379) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L75-L76)

```diff
-     function ks(ss) {
-       return ss === Zs.f ? null : (0, Zs.E)(ss)
+     function sr() {
+       return Yr().share
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L84-L101` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L382-L384) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L84-L101)

```diff
-     function gs(ss, ws, Gs) {
-       ms !== (0, os.g)() && (ms = (0, os.g)(), ls.clear(), Cs.clear());
-       let us = ss.get(ws);
-       return void 0 === us && (us = Gs(), void 0 !== us && ss.set(ws, us)), us
-     }
-     const rs = xs("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       Ds = xs("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       ys = xs(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       Fs = xs("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       zs = xs(">O`+#%#)$)%9$", "none|sniper", qs),
-       Os = xs("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", qs),
-       Is = Ps("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       es = Ps("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
-       Bs = xs("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (ss => "" === ss ? null : Number(ss))),
-       Hs = xs("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       Ts = xs(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+     function yr() {
+       return Yr().byUrl ? Mr : vr
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L103-L108` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L386-L388) · [Before (L103-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L103-L108)

```diff
-     function ts(ss) {
-       const ws = Qs(ss);
-       return null !== ws ? ws : gs(ls, ss, (() => {
-         const ws = (0, os.e)(ss);
-         return void 0 === ws ? void 0 : (0, Zs.I)(ws)
-       }))
+     function ir() {
+       const rr = Sr.g.getItem(yr());
+       return "object" !== typeof rr || null === rr || "string" !== typeof rr.gpu ? null : rr
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L112-L116` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L392-L396) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L112-L116)

```diff
-       const ws = Ms(ss);
-       return null !== ws ? ws : gs(Cs, ss, (() => {
-         var ws;
-         return null !== (ws = (0, Zs.G)(ts(ss))) && void 0 !== ws ? ws : void 0
-       }))
+       return {
+         untilEpochMs: Date.now() + (rr.untilMs - performance.now()),
+         backoffMs: rr.backoffMs,
+         fps: rr.fps
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L120` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L400-L404) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L120)

```diff
-       return rs(ss)
+       return void 0 === rr || "number" !== typeof rr.fps ? null : {
+         untilMs: performance.now() + (rr.untilEpochMs - Date.now()),
+         backoffMs: rr.backoffMs,
+         fps: rr.fps
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L123-L124` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L408-L413) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L123-L124)

```diff
-     function Vs(ss) {
-       return Ds(ss)
+     function WW() {
+       if (null === rW) {
+         const rr = new URLSearchParams(window.location.search).get("msaa");
+         rW = xr.d.get("clientEscMenuOptions").antiAliasing && ("0" === rr || "1" !== rr && !(0, dr.d)("antiAliasing") && (0, tr.h)())
+       }
+       return rW
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L128` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L417-L418) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L128)

```diff
-       return ys(ss)
+       const Wr = "number" === typeof rr ? Date.now() - rr : -1;
+       return Wr >= 0 && Wr < Jr
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L131-L132` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L422-L423) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L131-L132)

```diff
-     function ps(ss) {
-       return Fs(ss)
+     function xW() {
+       return mW ??= (0, Vr.getDeviceDefaultPixelScale)(), VW(mW)
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L136` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L427-L428) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L136)

```diff
-       return zs(ss)
+       const Wr = xr.d.get("clientEscMenuOptions");
+       return Wr.pixelSmoothing && !(0, dr.d)("pixelScale") && Wr.pixelScale === rr
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L139-L140` → after: `L433-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L433-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L433-L447) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L139-L140)

```diff
-     function Ys(ss) {
-       return Os(ss)
+     function RW() {
+       if (null === ZW || dW !== Hr()) {
+         var rr;
+         dW = Hr();
+         const Wr = Number(null !== (rr = new URLSearchParams(window.location.search).get(qr)) && void 0 !== rr ? rr : ""),
+           or = ur();
+         if (Wr > 0 && Wr <= 1) ZW = (0, Rr.y)(or, or[0] / Wr);
+         else {
+           const rr = ir(),
+             Wr = gW(or, Hr()),
+             mr = !(0, tr.m)() && oW(null === rr || void 0 === rr ? void 0 : rr.heldAt) && (null === rr || void 0 === rr ? void 0 : rr.heldTarget) === Hr() ? null === rr || void 0 === rr ? void 0 : rr.heldN : void 0;
+           ZW = "number" === typeof mr ? Math.min(Wr, (0, Rr.y)(or, mr)) : Wr
+         }
+       }
+       return ZW
```

#### 15. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L143-L144` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L450-L451) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L143-L144)

```diff
-     function as(ss) {
-       return 0 !== es(ss)
+     function gW(rr, Wr) {
+       return (0, Rr.y)(rr, (0, Rr.B)(Wr))
```

#### 16. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L147-L148` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L454-L456) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L147-L148)

```diff
-     function fs(ss) {
-       return Bs(ss)
+     function XW(rr, Wr, or) {
+       const mr = rr.length - 1;
+       return !(0, Vr.isMobile)() || sr() > 0 && ((0, tr.h)() || (0, Xr.f)()) ? mr : Math.min(mr, Math.max(or, gW(rr, Wr) + gr.d.pixels.mobileRungsBelowStart))
```

#### 17. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L151-L152` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L459-L465) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L151-L152)

```diff
-     function Ns(ss) {
-       return 0 !== Is(ss)
+     function nW(rr, Wr) {
+       var or;
+       const mr = Wr.indexOf(null !== (or = rr.failedUpN) && void 0 !== or ? or : -1);
+       return mr >= 0 && oW(rr.failedUpAt) ? {
+         step: mr,
+         untilMs: performance.now() + gr.d.stepUp.failWaitsMs[0]
+       } : null
```

#### 18. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L155-L159` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L472-L473) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L155-L159)

```diff
-     function Xs(ss) {
-       const ws = Hs(ss);
-       if (void 0 === ws || ws.startsWith(Zs.r)) return null === ws || void 0 === ws ? void 0 : ws.slice(Zs.r.length);
-       const Gs = (0, os.e)(ss);
-       return void 0 === Gs ? void 0 : `${Gs}${Zs.t}${ws}`
+     function UW() {
+       for (const rr of NW) rr()
```

#### 19. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L162-L164` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L476-L477) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L162-L164)

```diff
-     function As(ss) {
-       var ws;
-       return null !== (ws = Ts(ss)) && void 0 !== ws ? ws : Us
+     function zW() {
+       return EW ? null : (wW(), null === SW ? (null !== mW || null !== (0, Vr.peekGpuVendor)() ? xW() : VW(1)) ? RW() : null : xW() ? SW.currentStep() : null)
```

#### 20. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L169-L176` → after: `L481-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L481-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L481-L509) · [Before (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L169-L176)

```diff
-       if (null === ds) {
-         const ss = [],
-           ws = new Zs.u(ns);
-         let Gs = 0;
-         for (; !ws.done;) Gs += (0, Zs.K)(ws.next()), ss.push(Gs);
-         ds = Object.freeze(ss)
-       }
-       return ds
+       const rr = zW();
+       if (null === rr) return null;
+       const Wr = ur(),
+         or = Wr[Math.min(rr, Wr.length - 1)];
+       return or === pW() ? null : or
+     }
+ 
+     function pW() {
+       return (0, Rr.u)(xr.d.get("clientEscMenuOptions").pixelScale, (0, Rr.C)())
+     }
+ 
+     function KW() {
+       if (!(0, nr.e)()) return pW();
+       const rr = ur();
+       return rr[gW(rr, Hr())]
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L180` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L513-L515) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L180)

```diff
-       return hs(ss)
+       return NW.add(rr), () => {
+         NW.delete(rr)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L183` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L518) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L183)

```diff
-     function ww(ss, ws) {
+     function aW(rr, Wr, or) {
```

#### 23. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L185` → after: `L520-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L520-L531) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L185)

```diff
-       return 0 !== ((null !== (Gs = Ss(ss)) && void 0 !== Gs ? Gs : 0) & ws)
+       if (null !== SW || EW || (0, tr.m)()) return;
+       const Vr = (0, Gr.c)(rr, Wr, or);
+       null !== Vr && ((0, tr.o)(Vr.vendor), "" !== Vr.renderer && (0, mr.v)(Vr.vendor, Vr.renderer)), BW = `${rr}:${(null===Vr||void 0===Vr?void 0:Vr.renderer)||(null===Vr||void 0===Vr?void 0:Vr.vendor)||""}`, (null === (xr = ir()) || void 0 === xr ? void 0 : xr.gpu) !== BW && (S … [truncated]
+         gpu: BW
+       }), ZW = null), fW(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var rr;
+           null === (rr = SW) || void 0 === rr || rr.hidden()
+         } catch (Wr) {
+           eW(), console.error("The quality steps stopped", Wr)
+         }
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L188-L189` → after: `L536-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L536-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L536-L607) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L188-L189)

```diff
-     function Gw(ss) {
-       return ww(ss, Zs.b.OnlyInSearch)
+     function fW() {
+       var rr;
+       const Wr = null !== (rr = ir()) && void 0 !== rr ? rr : {
+           gpu: BW
+         },
+         or = ur();
+       CW = Hr();
+       const mr = RW();
+       AW = or[0] === (0, Rr.o)(CW)[0] && null === (0, nr.k)(), SW = new br({
+           changed: UW,
+           pn: () => {
+             OW({
+               heldN: void 0
+             })
+           },
+           held: rr => {
+ ... (56 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L192-L193` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L610-L611) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L192-L193)

```diff
-     function uw(ss) {
-       return ww(ss, Zs.b.OnlyInCategory)
+     function wW() {
+       null !== SW && Hr() !== CW && (ZW = null, fW())
```

#### 26. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L197` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L615-L619) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L197)

```diff
-       return ww(ss, Zs.b.DevOnly)
+       Sr.g.setItem(yr(), {
+         ...ir(),
+         ...rr,
+         gpu: BW
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L200-L201` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L626-L627) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L200-L201)

```diff
-     function Ew(ss) {
-       return !ww(ss, Zs.b.HiddenByDefault) && void 0
+     function GW() {
+       kW++
```

#### 28. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L204-L207` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L630-L632) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L204-L207)

```diff
-     function Jw(ss, ws, Gs, us) {
-       var ns;
-       const cs = null !== (ns = Ss(ss)) && void 0 !== ns ? ns : 0;
-       return 0 !== (cs & Zs.b.DisabledInPublicLobbies) && ws || 0 !== (cs & Zs.b.DisabledInProduction) && !0 || !Gs || !us && 0 !== (cs & Zs.b.DevOnly)
+     function tW(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       wW(), null !== SW && (rr - cW >= 1e3 && (bW = kW - hW > gr.d.sceneChange.meshesPerSecond, hW = kW, cW = rr), Ir.b.isHeld() || er.c.isHeld() ? SW.paused(rr) : SW.frame(rr, Wr, or && !document.hidden && xW(), bW || mr > 0 || (0, Zr.p)()))
```

#### 29. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L212-L221` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L636-L643) · [Before (L212-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L212-L221)

```diff
-       if (null === Kw) {
-         const ss = Es.split(Zs.t),
-           ws = new Map,
-           Gs = new Zs.u(cs);
-         let us = 0,
-           ns = 0;
-         for (; !Gs.done;) {
-           us += (0, Zs.K)(Gs.next());
-           const cs = Gs.next();
-           ws.set(us, Object.freeze(ss.slice(ns, ns + cs))), ns += cs
+       if (!EW) {
+         EW = !0, null !== SW && (SW = null, AW && OW({
+           noGain: void 0
+         }));
+         try {
+           UW()
+         } catch (rr) {
+           console.error("The quality steps' resize to the player's n failed", rr)
```

#### 30. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L225` → after: `L646-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L646-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/251.js#L646-L682) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/251.js#L225)

```diff
-       return Kw
+     }
+ 
+     function IW() {
+       var rr;
+       null === (rr = SW) || void 0 === rr || rr.resized(performance.now())
+     }
+   },
+   37302: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
+     });
+     var mr = or(103),
+       xr = or(765);
+ 
+     function Vr(rr, Wr, or) {
+       if ("webgpu" === rr) return or ? ((0, mr.seedGpuVendor)(or), {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L46` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L4-L46)

```diff
-   43450: (ss, ws, Gs) => {
-     var us = {
-       "./breach-zero-uncaught.webp": 43454,
-       "./breach-zero.webp": 43456,
-       "./brood-father-uncaught.webp": 43462,
-       "./brood-father.webp": 43470,
-       "./carousel-uncaught.webp": 43478,
-       "./carousel.webp": 43486,
-       "./deadlock-uncaught.webp": 43495,
-       "./deadlock.webp": 43498,
-       "./doom-warlord-uncaught.webp": 43504,
-       "./doom-warlord.webp": 43512,
-       "./frost-revenant-uncaught.webp": 43520,
-       "./frost-revenant.webp": 43528,
-       "./hollow-choir-uncaught.webp": 43532,
-       "./hollow-choir.webp": 43534,
- ... (27 more removed lines; see GitHub link above)
+   37380: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L48` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L6) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L48)

```diff
-       c: () => Es
+       b: () => Vr
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L50-L52` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L8-L9) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L50-L52)

```diff
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1481);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L56-L57` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L13-L18) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L56-L57)

```diff
-         owned: ws,
-         total: Gs
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L59-L68` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L20) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L59-L68)

```diff
-       return Gs <= 1 ? null : (0, cs.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: Gs
-         }, ((ss, Gs) => (0, cs.jsx)("span", {
-           className: ns()("TierPip", {
-             Filled: Gs < ws
-           })
-         }, Gs)))
-       })
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L71-L73` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L23-L37) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L71-L73)

```diff
-   43445: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       default: () => UG
+   37595: (rr, Wr, or) => {
+     or.d(Wr, {
+       A: () => Lr,
+       E: () => Sr,
+       G: () => ar,
+       e: () => Dr,
+       h: () => zr,
+       k: () => Nr,
+       o: () => Ur,
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+       x: () => pr,
+       z: () => Kr
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L75-L77` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L39-L41) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L75-L77)

```diff
-     var us = Gs(67);
-     var ns = Gs(22),
-       cs = Gs(2431),
+     var mr = or(68),
+       xr = or(4571),
+       Vr = or(4074),
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L79-L99` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L43-L68) · [Before (L79-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L79-L99)

```diff
-       Ks = Gs(3925),
-       bs = Gs(1294),
-       os = Gs.n(bs),
-       Zs = Gs(1730),
-       Us = Gs(1389),
-       Ps = Gs(6336),
-       xs = Gs(1757),
-       qs = Gs(1733),
-       ks = Gs(2437),
-       Qs = Gs(1629),
-       Ms = Gs(2277),
-       ls = Gs(2365),
-       Cs = Gs(129);
-     const ms = Gs(43450),
-       gs = Object.fromEntries(ms.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), ms(ss)]))),
-       rs = new Set;
- ... (5 more removed lines; see GitHub link above)
+       dr = or(5974);
+     const Rr = 8,
+       gr = "InGameHeaderContainer",
+       Xr = "TopRightElements",
+       nr = "TopRightAlerts";
+ 
+     function Sr(rr) {
+       const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const Wr = document.querySelector(`.${gr}`),
+           or = document.querySelector(`.${Xr}`),
+           mr = () => {
+             const mr = rr.getBoundingClientRect(),
+               xr = Wr ? Wr.getBoundingClientRect().right : 0,
+               Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L101-L103` → after: `L70-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L70-L75) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L101-L103)

```diff
-     var ys = Gs(1481);
-     const Fs = "containmentBreach",
-       zs = "Gold Coin";
+     const Er = `.InGameUi .${gr}`,
+       Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Nr = `.InGameUi .${Xr}`,
+       Ur = `${Nr} .${dr.c}`,
+       zr = "cornerPushed",
+       Dr = 1e3;
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L105-L151` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L77-L80) · [Before (L105-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L105-L151)

```diff
-     function Os(ss) {
-       let {
-         open: ws,
-         onDismiss: Gs,
-         title: us,
-         className: ns,
-         decor: cs,
-         headerExtra: Es,
-         status: Ks,
-         statusRefused: bs = !1,
-         children: Zs
-       } = ss;
-       const Us = `${ns}Title`;
-       return (0, ys.jsx)(Ps.b, {
-         show: ws,
-         close: Gs,
- ... (31 more removed lines; see GitHub link above)
+     function pr(rr, Wr, or) {
+       for (const mr of or) Wr.includes(mr) || rr.observe(mr);
+       for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
+       return or
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L154-L161` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L83-L84) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L154-L161)

```diff
-     function Is(ss) {
-       let {
-         itemName: ws
-       } = ss;
-       return (0, ys.jsx)(ks.e, {
-         itemName: ws,
-         amount: 0
-       })
+     function Kr(rr, Wr) {
+       return lr(rr).some((rr => Qr(rr, Wr)))
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L164-L180` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L87-L91) · [Before (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L164-L180)

```diff
-     function es(ss) {
-       let {
-         anomalyId: ws,
-         caught: Gs
-       } = ss;
-       const ns = (0, us.useRef)(null);
-       return (0, xs.b)(ns, !Gs), (0, ys.jsx)("span", {
-         ref: ns,
-         className: os()("BoardMugshot", {
-           Uncaught: !Gs
-         }),
-         children: (0, ys.jsx)("img", {
-           src: Ds(ws, Gs),
-           alt: "",
-           draggable: !1
-         })
- ... (1 more removed lines; see GitHub link above)
+     function Lr(rr, Wr) {
+       return lr(rr).some((rr => {
+         var or;
+         return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L184-L211` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L95) · [Before (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L184-L211)

```diff
-       let {
-         itemName: ws,
-         amount: Gs,
-         held: us,
-         inTile: ns = !1
-       } = ss;
-       return (0, ys.jsx)(Qs.e, {
-         delayShow: 200,
-         hoverOnly: ns,
-         placement: "top",
-         tooltipClassName: "BoardChipTooltipBox",
-         tooltipInner: (0, ys.jsx)(Ts, {
-           itemName: ws,
-           amount: Gs,
-           held: us
-         }),
- ... (12 more removed lines; see GitHub link above)
+       return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L215-L288` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L98-L101) · [Before (L215-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L215-L288)

```diff
-     function Ts(ss) {
-       var ws;
-       let {
-         itemName: Gs,
-         amount: us,
-         held: ns
-       } = ss;
-       const {
-         t: cs
-       } = (0, Us.B)(), Es = (0, ls.e)("itemInfo", (ss => ss[Gs])), {
-         lore: Ks,
-         droppedBy: bs
-       } = function(ss) {
-         if ("string" !== typeof ss) return {
-           lore: ss,
-           droppedBy: null
- ... (58 more removed lines; see GitHub link above)
+     function Qr(rr, Wr) {
+       const or = rr.getBoundingClientRect(),
+         mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
+       return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L292-L318` → after: `L110-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L110-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L110-L129) · [Before (L292-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L292-L318)

```diff
-       let {
-         icon: ws,
-         name: Gs,
-         selected: us,
-         locked: ns,
-         className: cs,
-         buttonRef: Es,
-         onSelect: Ks,
-         children: bs
-       } = ss;
-       return (0, ys.jsxs)("button", {
-         ref: Es,
-         type: "button",
-         className: os()("BoardTile", cs, {
-           Selected: us,
-           Locked: ns
- ... (11 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+         or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const mr = new ResizeObserver((() => {
+           lr()
+         }));
+         mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
+         let dr = [],
+           Sr = null;
+ 
+         function zr(rr, Wr, or) {
+           gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
+             top: rr,
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L320-L341` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L131-L135) · [Before (L320-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L320-L341)

```diff
-     function Ss(ss) {
-       let {
-         icon: ws,
-         name: Gs,
-         children: us
-       } = ss;
-       return (0, ys.jsxs)("header", {
-         className: "BoardDetailHeader",
-         children: [(0, ys.jsx)("span", {
-           className: "BoardDetailIcon",
-           children: ws
-         }), (0, ys.jsxs)("div", {
-           className: "BoardDetailHeading",
-           children: [(0, ys.jsx)("h3", {
-             children: Gs
-           }), (0, ys.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+         function Lr(rr) {
+           var or, mr;
+           const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
+           return Math.ceil(rr + Rr / 2) - Math.round(xr)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L343-L361` → after: `L137-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L137-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L137-L160) · [Before (L343-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L343-L361)

```diff
-     function ts(ss) {
-       let {
-         coins: ws,
-         children: Gs
-       } = ss;
-       return (0, ys.jsxs)("div", {
-         className: "BoardWallet",
-         children: [(0, ys.jsx)(Bs, {
-           itemName: zs,
-           amount: ws
-         }), Gs]
-       })
-     }
-     var Rs = Gs(42522);
-     const Ws = "containmentCodexView";
-     class Vs extends Rs.e {
- ... (3 more removed lines; see GitHub link above)
+         function lr() {
+           var Wr;
+           const Vr = rr.getBoundingClientRect(),
+             Zr = Math.ceil(Vr.bottom),
+             gr = function() {
+               var rr, Wr;
+               const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
+               Sr = xr ? document.querySelector(Ur) : null;
+               const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
+                 Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
+               return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
+             }(),
+             Xr = function(rr) {
+               if (!Sr) return null;
+               const Wr = Sr.getBoundingClientRect();
+               return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L363-L371` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L162-L167) · [Before (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L363-L371)

```diff
-       }
-       Wo(ss) {
-         this.entries = ss.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
+         Xr.current = lr;
+         const Qr = setInterval(lr, Dr);
+         lr(), window.addEventListener("resize", lr);
+         const Fr = (0, Zr.m)(Vr.c, lr);
+         return () => {
+           Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L373-L573` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L169-L172) · [Before (L373-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L373-L573)

```diff
-       }
-     }
-     const Ls = {
-         codexAnyDifficulty: `${Fs}:codexNeedsAny`,
-         codexNormalOnly: `${Fs}:codexNeedsNormal`,
-         codexHardOnly: `${Fs}:codexNeedsHard`
-       },
-       ps = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       vs = {
-         codexContained: `${Fs}:codexContainedBadge`,
-         codexEncountered: `${Fs}:codexEncounteredBadge`,
-         codexUnidentified: `${Fs}:codexUnidentifiedBadge`
- ... (185 more removed lines; see GitHub link above)
+       }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
+         var rr;
+         null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
+       }), [dr.top, dr.belowToasts]), dr
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L575-L576` → after: `L174-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L174-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L174-L181) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L575-L576)

```diff
- 
-     function sw(ss) {
+   },
+   64293: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Vr
+     });
+     var mr = or(68),
+       xr = or(1425);
+     const Vr = (0, mr.memo)((function(rr) {
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L580-L596` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L185-L187) · [Before (L580-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L580-L596)

```diff
-       const Gs = (0, Zs.k)(Ws, ws.getSnapshot()),
-         {
-           t: us
-         } = (0, Us.B)();
-       if (0 === Gs.entries.length) return null;
-       const ns = Gs.entries.find((ss => ss.codexEntryId === Gs.selectedId)),
-         cs = Gs.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
-         Es = Gs.entries.map((ss => ss.codexEntryId)).sort().indexOf(ns.codexEntryId) + 1;
-       return (0, ys.jsxs)(Os, {
-         open: Gs.open,
-         onDismiss: ws.dismiss,
-         title: us(`${Fs}:codexTitle`),
-         className: "ContainmentCodexPanel",
-         headerExtra: (0, ys.jsx)(ds, {
-           contained: cs,
-           total: Gs.entries.length
- ... (1 more removed lines; see GitHub link above)
+       return (0, xr.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: Wr.bindElement,
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L598-L606` → after: `L189-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L189-L194) · [Before (L598-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L598-L606)

```diff
-           className: "BoardTiles",
-           children: Gs.entries.map((ss => (0, ys.jsx)(Xs, {
-             entry: ss,
-             selected: ss === ns,
-             onSelect: ws.select
-           }, ss.codexEntryId)))
-         }), (0, ys.jsx)(is, {
-           entry: ns,
-           fileNumber: Es
+           className: "DamageFeedbackLow",
+           children: (0, xr.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, xr.jsx)("div", {
+           className: "DamageFeedbackArcs"
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L609-L624` → after: `L197-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L197-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L197-L232) · [Before (L609-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L609-L624)

```diff
-     }
-     var ww = Gs(418),
-       Gw = Gs(37373);
-     class uw extends Rs.e {
-       constructor(ss, ws, Gs, us, ns, cs) {
-         super(ss, ws, Gs), this.requests = us, this.toRequest = ns, this.predict = cs, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ss => {
-           this.selectedId = ss, this.emit()
-         }, this.act = (ss, ws) => {
-           if (!this.open || null === this.board || !this.requests.send(this.toRequest(ss, ws), this.rollBack)) return;
-           const Gs = this.predict(this.board, ss, ws);
-           null !== Gs && (this.board = Gs.board, this.notice = Gs.notice, this.emit())
-         }, this.rollBack = () => {
-           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
-         }, this.unsubscribeRequests = us.subscribe((() => {
-           this.emit()
-         }))
+     }))
+   },
+   64287: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Rr
+     });
+     var mr = or(3958),
+       xr = or(25);
+     const Vr = "DamageFeedbackArcsShown",
+       Zr = .45,
+       dr = .2;
+     class Rr {
+       constructor(rr, Wr) {
+         let {
+           arcs: or = !0,
+           edgeGlow: mr = !0,
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L627-L633` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L235-L239) · [Before (L627-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L627-L633)

```diff
-         const ws = this.messageOpens(ss);
-         if (ws && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
-         this.board = ss, this.confirmed = ss;
-         const Gs = this.requests.settle();
-         if (ws) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
-         const us = this.messageNotice(ss);
-         (null !== us || Gs) && (this.notice = us), this.emit()
+         rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
+       }
+       frame(rr) {
+         this.syncHealth(), this.cameraHeading = rr;
+         for (const Wr of this.arcs) this.drawArcAngle(Wr)
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L636` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L242) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L636)

```diff
-         this.unsubscribeRequests(), super.dispose()
+         xr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Vr)
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L638-L639` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L244-L245) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L638-L639)

```diff
-       onClosed() {
-         this.notice = null
+       showCustomDamage() {
+         document.body.classList.toggle(Vr, this.enabled && this.parts.arcs)
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L641-L664` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L247-L248) · [Before (L641-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L641-L664)

```diff
-     }
- 
-     function nw(ss, ws) {
-       return ss.loadoutCoins >= ws.loadoutCostCoins && ws.loadoutCostParts.every((ws => function(ss, ws) {
-         return Ew(ss, ws).loadoutHeldPartAmount
-       }(ss, ws.loadoutPartCurrency) >= ws.loadoutPartAmount))
-     }
- 
-     function Ew(ss, ws) {
-       return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === ws))
-     }
- 
-     function Jw(ss, ws) {
-       return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === ws))
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L666-L681` → after: `L250-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L250-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L250-L272) · [Before (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L666-L681)

```diff
-       const us = ss.loadoutPerks.find((ss => ss.loadoutPerkId === Gs));
-       return us ? function(ss, ws, Gs) {
-         const us = ws.loadoutPerkOwned,
-           ns = ws.loadoutPerkEquipped,
-           cs = ws.loadoutPerkName,
-           Es = Kw(ss);
-         if ("loadoutUnlock" === Gs) {
-           if (us || !nw(ss, ws.loadoutPerkCost)) return null;
-           const Gs = {
-             ...ws,
-             loadoutPerkOwned: !0,
-             loadoutPerkEquipped: !Es
-           };
-           return {
-             board: Uw(Pw(ss, ws.loadoutPerkCost), Gs),
-             notice: xw(Es ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", cs)
+       syncHealth() {
+         var rr;
+         const Wr = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
+           or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null;
+         or !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.clearHits()), this.readWatching = or);
+         const xr = (0, mr.e)(Wr, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
+           Vr = (0, mr.e)(Wr, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
+           Zr = (0, mr.e)(Wr, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
+         if (Object.is(xr, this.readHealth) && Object.is(Vr, this.readShield) && Object.is(Zr, this.readMaxHealth)) return;
+         if (this.readHealth = xr, this.readShield = Vr, this.readMaxHealth = Zr, null === xr || void 0 === xr || !Zr) return this.lastHealthPool = null, this.maxHealth = null, this.nx = 1, this.dead = !1, void this.drawLow();
+         const dr = xr + (null !== Vr && void 0 !== Vr ? Vr : 0);
+         if (null !== this.lastHealthPool && dr < this.lastHealthPool) {
+           const rr = performance.now(),
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L684-L742` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L275) · [Before (L684-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L684-L742)

```diff
-         if ("loadoutUpgrade" === Gs || !us || "loadoutEquip" === Gs === ns || !ns && Es) return null;
-         return {
-           board: Uw(ss, {
-             ...ws,
-             loadoutPerkEquipped: !ns
-           }),
-           notice: xw(ns ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", cs)
-         }
-       }(ss, us, ws) : null
-     }
- 
-     function bw(ss, ws, Gs, us) {
-       const ns = Gs.loadoutOptionOwnedTier,
-         cs = Gs.loadoutOptionName;
-       if ("loadoutEquip" === us) return 0 === ns ? null : {
-         board: Zw(ss, ws, Gs.loadoutOptionId, null),
- ... (43 more removed lines; see GitHub link above)
+         this.dead = xr <= 0, this.dead && this.clearHits(), this.lastHealthPool = dr, this.maxHealth = Zr, this.nx = xr > 0 ? xr / Zr : 1, this.drawLow()
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L744-L763` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L277-L280) · [Before (L744-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L744-L763)

```diff
-     }
- 
-     function Uw(ss, ws) {
-       return {
-         ...ss,
-         loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === ws.loadoutPerkId ? ws : ss))
-       }
-     }
- 
-     function Pw(ss, ws) {
-       return {
-         ...ss,
-         loadoutCoins: ss.loadoutCoins - ws.loadoutCostCoins,
-         loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
-           const Gs = ws.loadoutCostParts.find((ws => ws.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
-           return Gs ? {
- ... (4 more removed lines; see GitHub link above)
+       onHurt(rr, Wr) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const or = Math.min(1, this.takeDamageFrac(Wr) / .3);
+         null !== rr && this.parts.arcs && this.showArc(rr, or), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * or)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L765-L785` → after: `L282-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L282-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L282-L312) · [Before (L765-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L765-L785)

```diff
-     }
- 
-     function xw(ss, ws) {
-       return {
-         loadoutNoticeKey: ss,
-         loadoutNoticeRefused: !1,
-         loadoutNoticeName: ws,
-         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
-       }
-     }
-     const qw = "containmentLoadoutView";
-     class kw extends uw {
-       constructor(ss, ws, Gs, us) {
-         super(ss, ws, Gs, us, ((ss, ws) => ({
-           messageType: "containmentLoadoutAction",
-           data: {
- ... (5 more removed lines; see GitHub link above)
+       takeDamageFrac(rr) {
+         if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: Wr
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, Wr
+       }
+       drawLow() {
+         if (!this.lowLayer || !this.parts.lowHealthShade) return;
+         const rr = Xr((Zr - this.nx) / .25),
+           Wr = Xr((dr - this.nx) / .15000000000000002),
+           or = this.nx < Zr;
+ ... (15 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L787-L804` → after: `L314-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L314-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L314-L345) · [Before (L787-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L787-L804)

```diff
-       }
-       messageOpens(ss) {
-         return ss.loadoutMessageOpens
-       }
-       messageNotice(ss) {
-         return ss.loadoutNotice
-       }
-       openingSelection(ss) {
-         return Qw(ss, this.slot)
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           loadout: this.board,
-           slot: this.slot,
-           selectedId: this.selectedId,
- ... (2 more removed lines; see GitHub link above)
+         xr.direction = rr, this.drawArcAngle(xr);
+         const Vr = xr.fade ? Number(getComputedStyle(xr.element).opacity) : 0;
+         null === (or = xr.fade) || void 0 === or || or.cancel(), null === (mr = xr.pop) || void 0 === mr || mr.cancel(), xr.element.style.opacity = "1";
+         const Zr = xr.element.animate([{
+           opacity: Vr
+         }, {
+           opacity: 1
+         }], 144);
+         xr.fade = Zr, xr.pop = xr.element.animate([{
+           scale: 1.1 + (1.16 - 1.1) * Wr
+         }, {
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L807-L853` → after: `L348-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L348-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L348-L366) · [Before (L807-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L807-L853)

```diff
-     }
- 
-     function Qw(ss, ws) {
-       if ("loadoutPerks" === ws) {
-         var Gs;
-         const ws = ss.loadoutPerks;
-         return (null !== (Gs = ws.find((ss => ss.loadoutPerkEquipped))) && void 0 !== Gs ? Gs : ws[0]).loadoutPerkId
-       }
-       return Jw(ss, ws).loadoutSlotEquippedId
-     }
-     const Mw = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
-     var lw = Gs(40883),
-       Cw = Gs(1469);
-     const mw = {
-         loadoutPrimary: `${Fs}:loadoutSlotPrimary`,
-         loadoutSecondary: `${Fs}:loadoutSlotSecondary`,
- ... (31 more removed lines; see GitHub link above)
+       drawArcAngle(rr) {
+         const Wr = rr.direction - this.cameraHeading;
+         (null === rr.drawnAngle || Math.abs(Wr - rr.drawnAngle) > .005) && (rr.drawnAngle = Wr, rr.element.style.rotate = `${Wr}rad`)
+       }
+       flashEdge(rr, Wr) {
+         var or, mr, xr;
+         if (!this.root) return;
+         let Vr = this.flashes.find((Wr => null === Wr.angle || null === rr ? Wr.angle === rr : gr(Wr.angle, rr) < .5));
+         if (!Vr) {
+           const Wr = document.createElement("div");
+           Wr.className = "DamageFeedbackFlash";
+           const or = Wr.appendChild(document.createElement("div"));
+           or.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Wr, this.arcLayer), Vr = {
+             element: Wr,
+             glow: or,
+             angle: rr,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L855-L896` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L368-L370) · [Before (L855-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L855-L896)

```diff
-       }
-       const us = Jw(ss, ws.loadoutTargetSection),
-         ns = us.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Gs));
-       return {
-         name: ns.loadoutOptionName,
-         owned: ns.loadoutOptionOwnedTier > 0,
-         equipped: us.loadoutSlotEquippedId === Gs
-       }
-     }
- 
-     function Fw(ss, ws, Gs, us) {
-       const [ns, cs] = ss(`${Fs}:${ws}`, {
-         [Gs]: "\x01"
-       }).split("\x01");
-       return (0, ys.jsxs)(ys.Fragment, {
-         children: [ns, (0, ys.jsx)("span", {
- ... (26 more removed lines; see GitHub link above)
+         const Zr = null === (or = Vr.animation) || void 0 === or || null === (mr = or.effect) || void 0 === mr ? void 0 : mr.getComputedTiming().progress,
+           dr = null === Zr || void 0 === Zr ? 0 : Vr.level * (1 - Zr);
+         Vr.level = Math.min(1, Math.max(Wr, dr + .6 * Wr)), Vr.angle = rr;
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L898-L1543` → after: `L372-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L372-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L372-L400) · [Before (L898-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L898-L1543)

```diff
-           target: ss,
-           info: Gs
-         } = Ks;
-         ws.slot !== ss.loadoutTargetSection ? (bs = {
-           kind: "section",
-           id: ss.loadoutTargetSection
-         }, os = Fw(cs, "loadoutWalkthroughSection", "section", cs(mw[ss.loadoutTargetSection]))) : ws.selectedId !== ss.loadoutTargetId ? (bs = {
-           kind: "IU",
-           id: ss.loadoutTargetId
-         }, os = Fw(cs, "loadoutWalkthroughPick", "name", Gs.name)) : (bs = {
-           kind: "act",
-           id: ss.loadoutTargetId
-         }, os = Fw(cs, Gs.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Gs.name))
-       }
-       const Zs = null === bs ? null : function(ss) {
-           return `${ss.kind}:${ss.id}`
- ... (630 more removed lines; see GitHub link above)
+           x: Rr,
+           y: Xr,
+           rx: Sr,
+           ry: Er
+         } = function(rr, Wr) {
+           const or = window.innerWidth,
+             mr = window.innerHeight;
+           if (null === rr) return {
+             x: or / 2,
+             y: mr / 2,
+             rx: 0,
+             ry: 0
+           };
+           const xr = Math.sin(rr),
+             Vr = -Math.cos(rr),
+             Zr = or / 2 / Math.max(1e-6, Math.abs(xr)),
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1545-L1556` → after: `L402-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L402-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L402-L429) · [Before (L1545-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L1545-L1556)

```diff
-         })), aw), this.snapshot = this.buildSnapshot()
-       }
-       messageOpens(ss) {
-         return ss.locatorMessageOpens
-       }
-       messageNotice(ss) {
-         return ss.locatorNotice
-       }
-       openingSelection(ss) {
-         var ws;
-         const Gs = ss.locatorEntries;
-         return (null !== (ws = Gs.find((ss => ss.locatorEntryArmed))) && void 0 !== ws ? ws : Gs[0]).locatorEntryId
+         }(rr, Vr.level), {
+           style: Br
+         } = Vr.glow;
+         Vr.glow.classList.toggle("Everywhere", null === rr), Br.setProperty("--glowX", `${Rr}px`), Br.setProperty("--glowY", `${Xr}px`), Br.setProperty("--glowRx", `${Sr}px`), Br.setProperty("--glowRy", `${Er}px`), Vr.element.style.transformOrigin = `${Rr}px ${Xr}px`, null === (x … [truncated]
+         const Nr = Vr.element.animate([{
+           opacity: 0,
+           scale: .82,
+           easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
+         }, {
+           opacity: Vr.level,
+           scale: 1,
+           offset: .12,
+           easing: "linear"
+         }, {
+           opacity: .8 * Vr.level,
+           offset: .38,
+ ... (12 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1558-L1564` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L431-L434) · [Before (L1558-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L1558-L1564)

```diff
-       buildSnapshot() {
-         return {
-           open: this.open,
-           locators: this.board,
-           selectedId: this.selectedId,
-           pending: this.requests.isPending(),
-           notice: this.notice
+       clearHits() {
+         for (const mr of this.arcs) {
+           var rr, Wr;
+           null === (rr = mr.fade) || void 0 === rr || rr.cancel(), mr.fade = null, null === (Wr = mr.pop) || void 0 === Wr || Wr.cancel(), mr.element.remove()
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1723-L1781` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L445-L446) · [Before (L1723-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L1723-L1781)

```diff
-     function EG(ss) {
-       let {
-         controller: ws
-       } = ss;
-       const Gs = (0, Zs.k)(Xw, ws.getSnapshot()),
-         {
-           t: us
-         } = (0, Us.B)(),
-         ns = Gs.locators;
-       if (null === ns) return null;
-       const cs = ns.locatorEntries.find((ss => ss.locatorEntryId === Gs.selectedId)),
-         Es = Gs.notice;
-       return (0, ys.jsxs)(Os, {
-         open: Gs.open,
-         onDismiss: ws.dismiss,
-         title: us(`${Fs}:locatorTitle`),
- ... (43 more removed lines; see GitHub link above)
+     function gr(rr, Wr) {
+       return Math.abs(Math.atan2(Math.sin(rr - Wr), Math.cos(rr - Wr)))
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1785-L1798` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L450) · [Before (L1785-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L1785-L1798)

```diff
-       let {
-         loadout: ws,
-         codex: Gs,
-         locator: us
-       } = ss;
-       return (0, ys.jsxs)(ys.Fragment, {
-         children: [(0, ys.jsx)(Yw, {
-           controller: ws
-         }), (0, ys.jsx)(sw, {
-           controller: Gs
-         }), (0, ys.jsx)(EG, {
-           controller: us
-         })]
-       })
+       return Math.max(0, Math.min(1, rr))
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1834-L1890` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/252.js#L453-L454) · [Before (L1834-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/252.js#L1834-L1890)

```diff
-     function ZG(ss) {
-       const ws = oG.get(ss);
-       if (void 0 === ws) return null;
-       const Gs = document.createElement("img");
-       return Gs.src = ws, Gs.alt = "", Gs.draggable = !1, Gs.style.imageRendering = "pixelated", Gs
-     }
-     const UG = function() {
-       let ss, ws = !1,
-         Gs = null,
-         bs = null;
-       const os = [],
-         Zs = ss => {
-           for (const ws of os) ws !== ss && ws.close();
-           (0, Ks.I)()
-         },
-         Us = ss => {
- ... (41 more removed lines; see GitHub link above)
+     function nr(rr, Wr) {
+       const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L186` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L4-L186)

```diff
-   37375: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ns,
-       h: () => Es,
-       k: () => cs
-     });
-     var us = Gs(67);
-     const ns = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(ss) {
-         var ws;
-         return null !== (ws = this.inFlight.get(ss)) && void 0 !== ws ? ws : 0
-       }
-       setInFlight(ss, ws) {
- ... (167 more removed lines; see GitHub link above)
+   37416: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L188` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L6-L29) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L188)

```diff
-       default: () => sJ
+       MAX_BLOCK_ID: () => mr,
+       armourReductionOf: () => Mr,
+       clipSizeOf: () => vr,
+       creativeAltNames: () => ZW,
+       creativeCategoryOf: () => Pr,
+       creativeItemCategories: () => dr,
+       creativeItemCategoryIcons: () => Rr,
+       creativeItemIds: () => ir,
+       descriptionOf: () => tr,
+       displayNameOf: () => Gr,
+       dropsNothing: () => Hr,
+       enchantmentPerksOf: () => sr,
+       gunTypeOf: () => qr,
+       harvestsNullLevelOf: () => ur,
+       isDevOnlyItem: () => oW,
+       itemIsDisabled: () => xW,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L190-L552` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L31-L51) · [Before (L190-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L190-L552)

```diff
-     const us = ["market", "demolition", "mining", "woodcutting", "farming"];
-     var ns = Gs(67),
-       cs = Gs(25),
-       Es = Gs(42690),
-       Ks = Gs(3932),
-       bs = Gs(3925),
-       os = Gs(43612),
-       Zs = Gs(4507);
-     const Us = "greenvilleBackpackView";
-     class Ps {
-       constructor(ss, ws) {
-         this.bo = ss, this.onCentredBurst = ws, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
-       }
-       getView() {
-         return this.view
-       }
- ... (347 more removed lines; see GitHub link above)
+     const mr = 8646,
+       xr = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       Vr = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Zr = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       dr = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Rr = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L555-L603` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L54-L55) · [Before (L555-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L555-L603)

```diff
-       let {
-         unload: ws,
-         from: Gs
-       } = ss;
-       const us = (0, Ms.e)(),
-         [cs, Es] = (0, ns.useState)([]),
-         [Ks, bs] = (0, ns.useState)([]),
-         os = (0, ns.useRef)(null),
-         Us = (0, ns.useRef)(null === ws || void 0 === ws ? void 0 : ws.token);
-       (0, ns.useLayoutEffect)((() => {
-         if (null !== ws && ws.token !== Us.current && (Us.current = ws.token, !us && !(0, Zs.b)())) {
-           const ss = function(ss, ws) {
-             const Gs = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
-               us = [];
-             for (const [cs, Es] of ss.items) {
-               const ss = Math.min(Es, Gs);
- ... (33 more removed lines; see GitHub link above)
+       let Wr = null;
+       return or => {
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L605-L652` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L57-L58) · [Before (L605-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L605-L652)

```diff
-         null === (ss = os.current) || void 0 === ss || ss.cancel()
-       }), []);
-       const Ps = (0, ns.useCallback)(((ss, ws) => {
-           var Gs;
-           null !== ws && void 0 !== ws && ws.slot && (null === (Gs = os.current) || void 0 === Gs || Gs.cancel(), os.current = ws.element.animate(Vs, {
-             duration: 200,
-             easing: "ease-out"
-           }));
-           if (null !== ws && null !== ss.gain) {
-             const Gs = ws.element.getBoundingClientRect(),
-               us = {
-                 id: ss.id,
-                 item: ss.item,
-                 count: ss.gain,
-                 at: {
-                   x: Gs.left + Gs.width / 2,
- ... (32 more removed lines; see GitHub link above)
+         return Wr ??= (0, Xr.E)(rr, 10218), null !== (mr = Wr[or]) && void 0 !== mr ? mr : 0
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L656-L949` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L62-L68) · [Before (L656-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L656-L949)

```diff
-       let {
-         x: us,
-         y: ns
-       } = ss;
-       return `translate(${us}px, ${ns}px) scale(${ws}) rotate(${Gs}deg)`
-     }
- 
-     function as(ss) {
-       let {
-         flight: ws,
-         onLanded: Gs
-       } = ss;
-       const us = (0, ns.useRef)(null);
-       return (0, ns.useEffect)((() => {
-         const {
-           from: ss,
- ... (278 more removed lines; see GitHub link above)
+       const mr = Sr(rr);
+       let xr = null,
+         Vr = [];
+       return rr => {
+         const Zr = mr(rr);
+         if (0 !== Zr) return null === xr && (xr = Wr.split(Xr.v), Vr = new Array(xr.length)), Vr[Zr - 1] ??= or(xr[Zr - 1])
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L953-L1002` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L72) · [Before (L953-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L953-L1002)

```diff
-       let {
-         drop: ws,
-         onLanded: Gs
-       } = ss;
-       const us = (0, ns.useRef)(null);
-       return (0, ns.useLayoutEffect)((() => {
-         const {
-           driftEm: ss,
-           spinDeg: ns
-         } = ws, cs = us.current.animate([{
-           transform: `translate(${ss}em, -3.2em) rotate(${ns}deg) scale(1.2)`,
-           opacity: 0
-         }, {
-           transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*ns}deg) scale(1.1)`,
-           opacity: 1,
-           offset: .25
- ... (34 more removed lines; see GitHub link above)
+       return rr
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1023-L1031` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L76) · [Before (L1023-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1023-L1031)

```diff
-       var ws;
-       let {
-         sounds: Gs
-       } = ss;
-       const us = null === (ws = (0, uw.i)("currencyAmounts")) || void 0 === ws ? void 0 : ws[Ew];
-       return !us || us.hidden ? null : (0, gs.jsx)(Uw, {
-         gold: us.amount,
-         sounds: Gs
-       })
+       return rr === Xr.g ? null : (0, Xr.H)(rr)
```

#### 9. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1034-L1122` → after: `L84-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L84-L108) · [Before (L1034-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1034-L1122)

```diff
-     function Uw(ss) {
-       let {
-         gold: ws,
-         sounds: Gs
-       } = ss;
-       const us = (0, Ms.e)(),
-         [cs, Es] = (0, ns.useState)([]),
-         Ks = (0, ns.useRef)(null),
-         bs = (0, ns.useRef)(null),
-         os = (0, ns.useRef)(null),
-         Us = (0, ns.useRef)(null),
-         Ps = (0, ns.useRef)(ws);
-       (0, ns.useLayoutEffect)((() => {
-         const ss = ws - Ps.current;
-         if (Ps.current = ws, !(ss <= 0) && (Gs.onGain(), !us && !(0, Zs.b)())) {
-           const ws = function(ss) {
- ... (73 more removed lines; see GitHub link above)
+     function Lr(rr, Wr, or) {
+       Kr !== (0, gr.h)() && (Kr = (0, gr.h)(), Dr.clear(), pr.clear());
+       let mr = rr.get(Wr);
+       return void 0 === mr && (mr = or(), void 0 !== mr && rr.set(Wr, mr)), mr
+     }
+     const lr = Er("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Qr = Er("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Fr = Er(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       ar = Er("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Cr = Er(">O`+#%#)$)%9$", "none|sniper", Br),
+       Ar = Er("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Br),
+       fr = Sr("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       wr = Sr("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       Or = Er("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (rr => "" === rr ? null : Number(rr))),
+       kr = Er("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       hr = Er(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1126-L1284` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L112-L113) · [Before (L1126-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1126-L1284)

```diff
-       let {
-         coin: ws,
-         target: Gs,
-         onLanded: us
-       } = ss;
-       const cs = (0, ns.useRef)(null),
-         [Es] = (0, ns.useState)((() => nw.d.getLanding(Ew))),
-         [Ks, bs] = (0, ns.useState)(null !== Es);
-       return (0, ns.useEffect)((() => {
-         const ss = (null !== Es && void 0 !== Es ? Es : Gs.current).getBoundingClientRect(),
-           {
-             burst: ns
-           } = ws,
-           Ks = window.innerWidth / 2,
-           os = window.innerHeight / 2,
-           Zs = ss.left + ss.width / 2,
- ... (143 more removed lines; see GitHub link above)
+       const Wr = zr(rr);
+       return null !== Wr ? Wr : Lr(pr, rr, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1286-L1378` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L115-L116) · [Before (L1286-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1286-L1378)

```diff
-         this.confirmed = ws, ss === (null === (Gs = this.sent) || void 0 === Gs ? void 0 : Gs.id) && (this.answerTimer.stop(), this.sendHeld())
-       }
-       clear() {
-         this.sent = void 0, this.held = void 0, this.answerTimer.stop()
-       }
-       sendPick(ss) {
-         this.sent = {
-           IU: ss,
-           id: this.nextId++
-         }, this.answerTimer.restart(), this.send(ss, this.sent.id)
-       }
-       sendHeld() {
-         const ss = this.held;
-         return this.sent = void 0, this.held = void 0, void 0 !== ss && ss !== this.confirmed && (this.sendPick(ss), !0)
-       }
-     }
- ... (77 more removed lines; see GitHub link above)
+         return null !== (Wr = (0, Xr.J)(Gr(rr))) && void 0 !== Wr ? Wr : void 0
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1388-L1396` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L120) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1388-L1396)

```diff
-       var ws;
-       let {
-         item: Gs,
-         className: us
-       } = ss;
-       return (0, gs.jsx)(Fw.b, {
-         className: us,
-         text: null !== (ws = (0, Dw.displayNameOf)((0, yw.c)(Gs))) && void 0 !== ws ? ws : Gs
-       })
+       return lr(rr)
```

#### 13. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1400-L1406` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L124) · [Before (L1400-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1400-L1406)

```diff
-       let {
-         item: ws
-       } = ss;
-       return (0, gs.jsx)(Qs.e, {
-         itemName: ws,
-         amount: 0
-       })
+       return Qr(rr)
```

#### 14. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1410-L1452` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L128) · [Before (L1410-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1410-L1452)

```diff
-       let {
-         open: ws,
-         onDismiss: Gs,
-         title: us,
-         className: ns,
-         headerExtra: cs,
-         tabs: Es,
-         status: Ks,
-         children: bs
-       } = ss;
-       const os = `${ns}Title`;
-       return (0, gs.jsx)(zw.b, {
-         show: ws,
-         close: Gs,
-         togglePointerLock: !1,
-         ignorePressesAsShown: !0,
- ... (27 more removed lines; see GitHub link above)
+       return Fr(rr)
```

#### 15. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1456-L1480` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L132) · [Before (L1456-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1456-L1480)

```diff
-       let {
-         tabs: ws,
-         selected: Gs,
-         onSelect: us
-       } = ss;
-       return (0, gs.jsx)("nav", {
-         className: "GreenvilleBoardTabs",
-         "data-pad-tabs": "1",
-         children: ws.map((ss => {
-           const ws = ss.id === Gs;
-           return (0, gs.jsxs)("button", {
-             type: "button",
-             className: qs()("GreenvilleBoardTab", {
-               Selected: ws
-             }),
-             "aria-pressed": ws,
- ... (9 more removed lines; see GitHub link above)
+       return ar(rr)
```

#### 16. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1484-L1499` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L136) · [Before (L1484-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1484-L1499)

```diff
-       let {
-         className: ws,
-         roomy: Gs = !1,
-         children: us
-       } = ss;
-       return (0, gs.jsx)("div", {
-         className: qs()("GreenvilleBoardTiles", ws, {
-           Roomy: Gs
-         }),
-         style: Gs ? {
-           "--tile-columns": (cs = ns.Children.count(us), cs <= 3 ? cs : Math.min(4, Math.ceil(cs / 2)))
-         } : void 0,
-         "data-pad-select-on-focus": !0,
-         children: us
-       });
-       var cs
+       return Cr(rr)
```

#### 17. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1503-L1528` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L140) · [Before (L1503-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1503-L1528)

```diff
-       let {
-         icon: ws,
-         name: Gs,
-         selected: us,
-         locked: ns = !1,
-         className: cs,
-         onSelect: Es,
-         children: Ks
-       } = ss;
-       return (0, gs.jsxs)("button", {
-         type: "button",
-         className: qs()("GreenvilleBoardTile", cs, {
-           Selected: us,
-           Locked: ns
-         }),
-         "aria-pressed": us,
- ... (10 more removed lines; see GitHub link above)
+       return Ar(rr)
```

#### 18. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1532-L1558` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L144) · [Before (L1532-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1532-L1558)

```diff
-       let {
-         icon: ws,
-         name: Gs,
-         badges: us,
-         children: ns
-       } = ss;
-       return (0, gs.jsxs)("section", {
-         className: "GreenvilleBoardDetail",
-         children: [(0, gs.jsxs)("header", {
-           className: "GreenvilleBoardDetailHeader",
-           children: [(0, gs.jsx)("span", {
-             className: "GreenvilleBoardDetailHero",
-             children: (0, gs.jsx)("span", {
-               className: "GreenvilleBoardDetailIcon",
-               children: ws
-             })
- ... (11 more removed lines; see GitHub link above)
+       return 0 !== wr(rr)
```

#### 19. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1562-L1585` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L148) · [Before (L1562-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1562-L1585)

```diff
-       let {
-         level: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Ts.B)();
-       return (0, gs.jsxs)("span", {
-         className: "GreenvilleBoardBadge Muted",
-         children: [(0, gs.jsx)(gw.e, {
-           name: "lock"
-         }), Gs("greenvilleGame:boardLevelBadge", {
-           level: ws
-         })]
-       })
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       return Or(rr)
```

#### 20. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1589-L1599` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L152) · [Before (L1589-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1589-L1599)

```diff
-       let {
-         line: ws,
-         picked: Gs,
-         level: us
-       } = ss;
-       const ns = ws[3];
-       return (0, gs.jsxs)(gs.Fragment, {
-         children: [Gs && (0, gs.jsx)(tw, {}), ns > us && (0, gs.jsx)(Sw, {
-           level: ns
-         })]
-       })
+       return 0 !== fr(rr)
```

#### 21. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1603-L1644` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L156-L159) · [Before (L1603-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1603-L1644)

```diff
-       let {
-         view: ws,
-         controller: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Ts.B)(), ns = ws.selected, cs = ws.explosives[ns], [Es, Ks, bs, os, Zs] = cs, Us = ns === ws.picked, Ps = os > ws.level;
-       return (0, gs.jsxs)(hw, {
-         icon: (0, gs.jsx)(Iw, {
-           item: Es
-         }),
-         name: us(`greenvilleGame:${Ks}`),
-         badges: Ps && (0, gs.jsx)(Sw, {
-           level: os
-         }),
-         children: [(0, gs.jsx)("p", {
- ... (26 more removed lines; see GitHub link above)
+       const Wr = kr(rr);
+       if (void 0 === Wr || Wr.startsWith(Xr.s)) return null === Wr || void 0 === Wr ? void 0 : Wr.slice(Xr.s.length);
+       const or = (0, gr.g)(rr);
+       return void 0 === or ? void 0 : `${or}${Xr.v}${Wr}`
```

#### 22. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1648-L1763` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L163-L164) · [Before (L1648-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1648-L1763)

```diff
-       let {
-         controller: ws
-       } = ss;
-       const Gs = (0, ls.k)(lw, ws.getView()),
-         {
-           t: us
-         } = (0, Ts.B)();
-       return 0 === Gs.explosives.length ? null : (0, gs.jsxs)(ew, {
-         open: Gs.open,
-         onDismiss: ws.dismiss,
-         title: us("greenvilleGame:demolitionDepotTitle"),
-         className: "GreenvilleDepotBoard",
-         headerExtra: (0, gs.jsx)("span", {
-           className: "GreenvilleBoardLevel",
-           children: us("greenvilleGame:demolitionDepotLevel", {
-             level: Gs.level
- ... (100 more removed lines; see GitHub link above)
+       var Wr;
+       return null !== (Wr = hr(rr)) && void 0 !== Wr ? Wr : nr
```

#### 23. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1767-L2050` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L169-L174) · [Before (L1767-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L1767-L2050)

```diff
-       const {
-         t: ss
-       } = (0, Ts.B)();
-       return (0, gs.jsx)("span", {
-         className: "GreenvilleBoardBadge",
-         children: ss("greenvilleGame:dealershipGarageOut")
-       })
-     }
- 
-     function aw(ss) {
-       let {
-         car: ws,
-         out: Gs,
-         awaiting: us,
-         controller: ns
-       } = ss;
- ... (268 more removed lines; see GitHub link above)
+       if (null === yr) {
+         const rr = [],
+           Wr = new Xr.y(xr);
+         let or = 0;
+         for (; !Wr.done;) or += (0, Xr.O)(Wr.next()), rr.push(or);
+         yr = Object.freeze(rr)
```

#### 24. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2052-L2140` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L176) · [Before (L2052-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2052-L2140)

```diff
-     }
-     var GG = Gs(1629),
-       uG = Gs(2365);
- 
-     function nG(ss) {
-       let {
-         amount: ws,
-         fullAmount: Gs = ws,
-         item: us = Jw,
-         held: ns,
-         inTile: cs = !1,
-         iconRef: Es
-       } = ss;
-       return (0, gs.jsx)(GG.e, {
-         delayShow: 200,
-         hoverOnly: cs,
- ... (73 more removed lines; see GitHub link above)
+       return yr
```

#### 25. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2144-L2172` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L180) · [Before (L2144-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2144-L2172)

```diff
-       let {
-         children: ws
-       } = ss;
-       const Gs = (0, ns.useRef)(null);
-       (0, nw.h)(Ew, Gs);
-       const us = (0, nw.k)(Ew, Kw());
-       return (0, gs.jsxs)("div", {
-         className: "GreenvilleBoardWallet",
-         children: [ws, (0, gs.jsx)(nG, {
-           amount: us,
-           iconRef: Gs
-         })]
-       })
-     }
- 
-     function JG(ss, ws, Gs) {
- ... (13 more removed lines; see GitHub link above)
+       return cr(rr)
```

#### 26. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2182-L2231` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L184-L185) · [Before (L2182-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2182-L2231)

```diff
-       return ss.Uj ? ss.ready ? "Ready" : ss.slot === ws ? "Tracking" : "Accepted" : "New"
-     }
- 
-     function bG(ss) {
-       let {
-         state: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Ts.B)();
-       return (0, gs.jsx)("span", {
-         className: qs()("GreenvilleBoardBadge GreenvilleLumberState", ws, {
-           Muted: "Accepted" === ws
-         }),
-         children: Gs(`greenvilleGame:${KG[ws]}`)
-       })
- ... (34 more removed lines; see GitHub link above)
+       var or;
+       return 0 !== ((null !== (or = br(rr)) && void 0 !== or ? or : 0) & Wr)
```

#### 27. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2235-L2253` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L189) · [Before (L2235-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2235-L2253)

```diff
-       let {
-         order: ws,
-         inTile: Gs = !1
-       } = ss;
-       const {
-         t: us
-       } = (0, Ts.B)();
-       return (0, gs.jsxs)("span", {
-         className: "GreenvilleLumberReward",
-         children: [(0, gs.jsx)(nG, {
-           amount: ws.gold,
-           inTile: Gs
-         }), (0, gs.jsx)("span", {
-           className: "GreenvilleLumberExp",
-           children: us("greenvilleGame:boardExpGain", {
-             exp: ws.exp
- ... (3 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.OnlyInSearch)
```

#### 28. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2257-L2296` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L193) · [Before (L2257-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2257-L2296)

```diff
-       let {
-         view: ws,
-         order: Gs,
-         controller: us
-       } = ss;
-       const {
-         t: ns
-       } = (0, Ts.B)(), {
-         slot: cs,
-         items: Es,
-         Uj: Ks,
-         ready: bs
-       } = Gs, os = JG(cs, Ks, us.accept), Zs = Es.reduce(((ss, ws) => {
-         let [, Gs, us] = ws;
-         return ss + Math.max(0, Gs - us)
-       }), 0);
- ... (24 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.OnlyInCategory)
```

#### 29. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2300-L2337` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L197) · [Before (L2300-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2300-L2337)

```diff
-       let {
-         view: ws,
-         controller: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Ts.B)(), ns = ws.orders[ws.selectedSlot], cs = jG(ns, ws.tracked), Es = ns.Uj && ns.slot === ws.tracked;
-       return (0, gs.jsxs)(hw, {
-         icon: (0, gs.jsx)(Iw, {
-           item: ns.items[0][0]
-         }),
-         name: us(`greenvilleGame:${ns.titleKey}`),
-         badges: (0, gs.jsxs)(gs.Fragment, {
-           children: [(0, gs.jsx)(bG, {
-             state: cs
-           }), Es && "Ready" === cs && (0, gs.jsx)(bG, {
- ... (22 more removed lines; see GitHub link above)
+       return jr(rr, Xr.d.DevOnly)
```

#### 30. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2341-L2378` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L201) · [Before (L2341-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2341-L2378)

```diff
-       let {
-         view: ws,
-         controller: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Ts.B)();
-       return (0, gs.jsxs)(gs.Fragment, {
-         children: [(0, gs.jsx)(Hw, {
-           className: "GreenvilleLumberTickets",
-           roomy: !0,
-           children: ws.orders.map((ss => {
-             const ns = jG(ss, ws.tracked);
-             return (0, gs.jsxs)(Tw, {
-               icon: (0, gs.jsx)(Iw, {
-                 item: ss.items[0][0]
- ... (22 more removed lines; see GitHub link above)
+       return !jr(rr, Xr.d.HiddenByDefault) && void 0
```

#### 31. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2381-L2390` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L204-L207) · [Before (L2381-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2381-L2390)

```diff
-     function qG(ss) {
-       let {
-         item: ws
-       } = ss;
-       return (0, gs.jsx)("span", {
-         className: "GreenvilleLumberLogEnd",
-         children: (0, gs.jsx)(Iw, {
-           item: ws
-         })
-       })
+     function xW(rr, Wr, or, mr) {
+       var xr;
+       const Vr = null !== (xr = br(rr)) && void 0 !== xr ? xr : 0;
+       return 0 !== (Vr & Xr.d.DisabledInPublicLobbies) && Wr || 0 !== (Vr & Xr.d.DisabledInProduction) && !0 || !or || !mr && 0 !== (Vr & Xr.d.DevOnly)
```

#### 32. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2393-L2400` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L211-L215) · [Before (L2393-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2393-L2400)

```diff
-     function kG(ss) {
-       let {
-         view: ws,
-         controller: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Ts.B)(), [ns, cs, Es] = ws.sellLines[ws.selectedWood], Ks = function(ss, ws) {
+     function ZW() {
+       if (null === VW) {
+         const rr = Zr.split(Xr.v),
+           Wr = new Map,
+           or = new Xr.y(Vr);
```

#### 33. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2403-L2918` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L218-L221) · [Before (L2403-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2403-L2918)

```diff
-         for (const ns of ss.orders)
-           if (ns.Uj)
-             for (const [ss, cs, Es] of ns.items) ss === ws && (Gs += cs, us = Es);
-         return Math.min(Gs, us)
-       }(ws, ns), bs = ws.sellLines.some((ss => {
-         let [, ws] = ss;
-         return ws > 0
-       }));
-       return (0, gs.jsxs)(hw, {
-         icon: (0, gs.jsx)(qG, {
-           item: ns
-         }),
-         name: (0, gs.jsx)(Ow, {
-           item: ns
-         }),
-         badges: cs > 0 && (0, gs.jsx)("span", {
- ... (500 more removed lines; see GitHub link above)
+         for (; !or.done;) {
+           mr += (0, Xr.O)(or.next());
+           const Vr = or.next();
+           Wr.set(mr, Object.freeze(rr.slice(xr, xr + Vr))), xr += Vr
```

#### 34. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2920-L7890` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/253.js#L223) · [Before (L2920-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/253.js#L2920-L7890)

```diff
-       }(ss, ws.kind, ws.all)) : "accept" === ws.action ? function(ss, ws) {
-         var Gs;
-         const {
-           needs: us
-         } = ss.orders[ws], ns = ss => {
-           const [ws, Gs, ns, cs, Es] = ss, Ks = SG(us, ss);
-           return Ks ? [ws, Gs, ns, Math.min(ns, cs + Ks[2]), Es] : ss
-         };
-         return {
-           ...ss,
-           tracked: null !== (Gs = ss.tracked) && void 0 !== Gs ? Gs : ws,
-           orders: ss.orders.map((ss => ss.slot === ws ? {
-             ...ss,
-             Uj: !0
-           } : ss)),
-           sellLines: ss.sellLines.map(ns),
- ... (4955 more removed lines; see GitHub link above)
+         VW = Wr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L15` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L4-L14) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L4-L15)

```diff
-   39601: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Ds,
-       f: () => ys,
-       i: () => zs,
-       m: () => Fs
-     });
-     var us = Gs(39585),
-       ns = Gs(5800),
-       cs = Gs(39604),
-       Es = Gs(5810);
-     const Ks = new(Gs(39607).d)(new URL(Gs.p + Gs.u(43), Gs.b), {
+   39577: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Qr,
+       h: () => Fr,
+       i: () => Cr
+     });
+     var mr = or(39570),
+       xr = or(5793),
+       Vr = or(39586),
+       Zr = or(5804);
+     const dr = new(or(39592).e)(new URL(or.p + or.u(44), or.b), {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L19-L20` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L18-L19) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L19-L20)

```diff
-     var bs = Gs(1145),
-       os = Gs(100);
+     var Rr = or(1079),
+       gr = or(103);
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L35` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L34) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L35)

```diff
-       xs || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), xs = !0, null === (ws = Ps) || void 0 === ws || ws.then((ss => {
+       Er || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), Er = !0, null === (Wr = Sr) || void 0 === Wr || Wr.then((rr => {
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L52` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L51) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L52)

```diff
-             "started" !== ns.type ? "failed" !== ns.type ? (null === (us = ks.get(ns.id)) || void 0 === us || us(ns.url), ks.delete(ns.id)) : ls(`failed a picture (${ns.message})`) : ws(ss)
+             "started" !== xr.type ? "failed" !== xr.type ? (null === (mr = Nr.get(xr.id)) || void 0 === mr || mr(xr.url), Nr.delete(xr.id)) : Dr(`failed a picture (${xr.message})`) : Wr(rr)
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L56` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L55) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L56)

```diff
-             ls(`stopped (${ws})`), Gs(new Error(ws))
+             Dr(`stopped (${Wr})`), or(new Error(Wr))
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L59)

```diff
-         return (0, bs.l)(ws, Zs, `did not start in ${Zs/1e3} s`).catch((ws => {
+         return (0, Rr.k)(Wr, Xr, `did not start in ${Xr/1e3} s`).catch((Wr => {
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L82` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L81) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L82)

```diff
-       const ws = Math.min(ss.width, Math.round(ss.height * ns.d));
+       const Wr = Math.min(rr.width, Math.round(rr.height * xr.f));
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L96` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L95) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L96)

```diff
-           (0, us.c)((() => {
+           (0, mr.b)((() => {
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L101-L102` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L100-L101) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L101-L102)

```diff
-             if ("Uo" === Gs.wanted(Ps.height)) return Gs.Uo(), void cs();
-             const ms = (0, Es.n)(),
+             if ("pn" === or.wanted(Sr.height)) return or.pn(), void Vr();
+             const Kr = (0, Zr.o)(),
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L160` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L159) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L160)

```diff
-                   ls(`did not start (${String(Zs)})`)
+                   Dr(`did not start (${String(Xr)})`)
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L178` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L177) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L178)

```diff
-                   return ks.delete(cs), ss.close(), ls(`refused a picture (${String(Zs)})`), "failed"
+                   return Nr.delete(Vr), rr.close(), Dr(`refused a picture (${String(Xr)})`), "failed"
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L180-L181` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L179-L180) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L180-L181)

```diff
-                 const os = `did not answer in ${Us/1e3} s`;
-                 return (0, bs.l)(Es, Us, os).catch((() => (ls(os), "failed")))
+                 const gr = `did not answer in ${nr/1e3} s`;
+                 return (0, Rr.k)(Zr, nr, gr).catch((() => (Dr(gr), "failed")))
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L221` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L220) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L221)

```diff
-   39604: (ss, ws, Gs) => {
+   39586: (rr, Wr, or) => {
```

#### 14. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L231-L233` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L230-L232) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L231-L233)

```diff
-   37408: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
```

#### 15. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L255` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L254) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L255)

```diff
-   37401: (ss, ws, Gs) => {
+   37478: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L260-L261` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L259-L260) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L260-L261)

```diff
-     var us = Gs(1860),
-       ns = Gs(37408);
+     var mr = or(1856),
+       xr = or(37486);
```

#### 17. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L266-L267` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L265-L266) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L266-L267)

```diff
-         ...ns.e.store,
-         yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 18. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L398-L400` → after: `L397-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L397-L399) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L398-L400)

```diff
-   37396: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us.c,
+   37476: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr.c,
```

#### 19. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L402-L404` → after: `L401-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L401-L403) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L402-L404)

```diff
-       i: () => us.d
-     });
-     var us = Gs(37401);
+       j: () => mr.d
+     });
+     var mr = or(37478);
```

#### 20. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L417` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L416) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L417)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), G … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198) … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L438-L440` → after: `L437-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L437-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L437-L441) · [Before (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L438-L440)

```diff
-   39585: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ls,
+   39570: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Dr,
+       d: () => nr,
+       f: () => Nr,
```

#### 22. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L442-L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L442-L443)

```diff
-       i: () => ks,
-       m: () => xs,
+       k: () => Sr,
```

#### 23. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L445-L447` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L445-L446) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L445-L447)

```diff
-       r: () => Cs,
-       s: () => Qs,
-       u: () => Ms,
+       q: () => Ur,
+       t: () => zr,
```

#### 24. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L496` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L495) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L496)

```diff
-       return !(cs + Es.length > 0 && (Ks || ss - os < 1e3 / Math.min(cs > 0 ? us : 1 / 0, ...Es.map((ss => ss.fps))) - ns)) && (os = ss, !0)
+       return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
```

#### 25. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L516-L518` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L515-L517) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L516-L518)

```diff
-   39607: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ns
+   39592: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
```

#### 26. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L556` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/254.js#L555) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/254.js#L556)

```diff
-           if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
+           if (Wr > 0 && or.searchParams.set("cache-bust", `${Date.now()}-${Wr}`), await this.fetchWhole(or, rr)) return this.scriptUrl = or, !0;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   40334: (ss, ws, Gs) => {
+   40216: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L8-L9)

```diff
-     var us = Gs(67),
-       ns = Gs(5103);
+     var mr = or(68),
+       xr = or(5164);
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L16)

```diff
-         } = (0, ns.e)(ss);
+         } = (0, xr.d)(rr);
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L29-L31` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L29-L30) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L29-L31)

```diff
-   40304: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ps,
+   40189: (rr, Wr, or) => {
+     or.d(Wr, {
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L33-L36` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L32-L36) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L33-L36)

```diff
-       i: () => bs
-     });
-     var us = Gs(40317),
-       ns = Gs(40311);
+       g: () => nr,
+       h: () => Rr
+     });
+     var mr = or(40200),
+       xr = or(40192);
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L43-L44)

```diff
-           nu: "catmull-rom-spline",
-           point: [Gs, us, ns + (.5 === ss ? ws : 0)]
+           EZ: "catmull-rom-spline",
+           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L51)

```diff
-         iG: 3200,
+         RZ: 3200,
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L53)

```diff
-         wu: {
+         XZ: {
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L58)

```diff
-                 nu: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L67)

```diff
-                 nu: "catmull-rom-spline",
+                 EZ: "catmull-rom-spline",
```

#### 11. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L82)

```diff
-       bs = (0, ns.e)((0, us.g)(Ks), "mobIdle"),
+       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
```

#### 12. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L85-L90` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L85-L90) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L85-L90)

```diff
-       Us = (0, ns.e)((0, us.g)(os), "gunReady"),
-       Ps = (0, ns.e)((0, us.g)(Zs), "gunAimed")
-   },
-   37408: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => cs
+       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
+       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
+   },
+   37486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr
```

#### 13. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L112)

```diff
-   40311: (ss, ws, Gs) => {
+   40192: (rr, Wr, or) => {
```

#### 14. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L125-L128` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L125-L128) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L125-L128)

```diff
-       return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
-     }
-   },
-   37401: (ss, ws, Gs) => {
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+     }
+   },
+   37478: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L133-L134)

```diff
-     var us = Gs(1860),
-       ns = Gs(37408);
+     var mr = or(1856),
+       xr = or(37486);
```

#### 16. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L139-L140)

```diff
-         ...ns.e.store,
-         yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
+         ...xr.c.store,
+         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
```

#### 17. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L271-L273` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L271-L273) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L271-L273)

```diff
-   37396: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us.c,
+   37476: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr.c,
```

#### 18. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L275-L277` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L275-L277) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L275-L277)

```diff
-       i: () => us.d
-     });
-     var us = Gs(37401);
+       j: () => mr.d
+     });
+     var mr = or(37478);
```

#### 19. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L290)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), G … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198) … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L311)

```diff
-   57641: (ss, ws, Gs) => {
+   66476: (rr, Wr, or) => {
```

#### 21. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L315-L316` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L315-L316) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L315-L316)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 22. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L318-L321` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L318-L321) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L318-L321)

```diff
-       Es = Gs(37396),
-       Ks = Gs(40304),
-       bs = Gs(40334),
-       os = Gs(1481);
+       Zr = or(37476),
+       dr = or(40189),
+       Rr = or(40216),
+       gr = or(1425);
```

#### 23. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L337-L338` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/255.js#L337-L338) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/255.js#L337-L338)

```diff
-             Sy: us.name,
-             animation: us.aimed ? Ks.c : Ks.e
+             eC: mr.name,
+             animation: mr.aimed ? dr.e : dr.g
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   57418: (ss, ws, Gs) => {
+   66482: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L8-L9)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L11-L14` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L11-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L11-L14)

```diff
-       Es = Gs(40334),
-       Ks = Gs(37396),
-       bs = Gs(40304),
-       os = Gs(1481);
+       Zr = or(40216),
+       dr = or(37476),
+       Rr = or(40189),
+       gr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L17)

```diff
-       return Ks.i.openMob(ss)
+       return dr.j.openMob(rr)
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L23)

```diff
-         animation: ns = bs.i,
+         animation: xr = Rr.h,
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L38)

```diff
-   40334: (ss, ws, Gs) => {
+   40216: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L42-L43) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L42-L43)

```diff
-     var us = Gs(67),
-       ns = Gs(5103);
+     var mr = or(68),
+       xr = or(5164);
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L50)

```diff
-         } = (0, ns.e)(ss);
+         } = (0, xr.d)(rr);
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L63-L65` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/256.js#L63-L64) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/256.js#L63-L65)

```diff
-   40304: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ps,
+   40189: (rr, Wr, or) => {
+     or.d(Wr, {
```
