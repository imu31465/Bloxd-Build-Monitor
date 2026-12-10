# Changed — Bundle Modifications Report (Part 020 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `20 / 73` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L246-L286` → after: `L55-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L55-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L55-L70) · [Before (L246-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L246-L286)

```diff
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
-         const Ks = function(ss) {
-           const ws = [];
-           do {
-             const Gs = Object.getOwnPropertyNames(ss);
- ... (25 more removed lines; see GitHub link above)
+ 
+     function gr(rr, Wr) {
+       if (Zr) return !1;
+       switch (rr) {
+         case mr.I.MouseDown:
+         case mr.I.MouseUp:
+         case mr.I.TouchStart:
+         case mr.I.TouchEnd:
+         case mr.I.TouchCancel:
+         case mr.I.TouchButton:
+           return !0;
+         case mr.I.KeyDown:
+         case mr.I.KeyUp:
+           return 0 === (Wr & xr.e.Repeat) && !(0, Vr.g)(document.activeElement);
+         default:
+           return !1
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L289-L295` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L73-L77) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L289-L295)

```diff
-   },
-   41901: (ss, ws, Gs) => {
-     function us() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const ws = 16 * Math.random() | 0;
-         return ("x" === ss ? ws : 3 & ws | 8).toString(16)
-       }))
+ 
+     function Xr(rr) {
+       dr || (dr = !0, queueMicrotask((() => {
+         dr = !1, rr()
+       })))
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L301` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L80) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L301)

```diff
-   42727: (ss, ws, Gs) => {
+   42208: (rr, Wr, or) => {
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L303` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L82) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L303)

```diff
-       c: () => us
+       b: () => mr
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L305-L370` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L84) · [Before (L305-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L305-L370)

```diff
-     class us {
-       static _CheckLimit(ss, ws) {
-         let Gs = us._LogLimitOutputs[ss];
-         return Gs ? Gs.current++ : (Gs = {
-           limit: ws,
-           current: 1
-         }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
-       }
-       static _GenerateLimitMessage(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Gs = us._LogLimitOutputs[ss];
-         if (!Gs || !us.MessageLimitReached) return;
-         const ns = this._Levels[ws];
-         Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
-       }
-       static _AddLogEntry(ss) {
- ... (50 more removed lines; see GitHub link above)
+     const mr = 2e3
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L372-L381` → after: `L86-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L86-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L86-L90) · [Before (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L372-L381)

```diff
-   68205: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       CreateScreenshot: () => ts,
-       CreateScreenshotAsync: () => Rs,
-       CreateScreenshotForFrameGraphAsync: () => ps,
-       CreateScreenshotUsingRenderTarget: () => Vs,
-       CreateScreenshotUsingRenderTargetAsync: () => Ls,
-       CreateScreenshotWithResizeAsync: () => Ws,
-       RegisterScreenshotTools: () => fs,
-       ScreenshotTools: () => Ys
+   42223: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr,
+       f: () => Vr,
+       i: () => xr
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L847-L911` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L94-L95) · [Before (L847-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L847-L911)

```diff
-     function ts(ss, ws, Gs, us) {
-       let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Es = arguments.length > 6 ? arguments[6] : void 0,
-         Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: os,
-         width: Zs
-       } = vs(ss, ws, Gs);
-       if (!os || !Zs) return void Ps.c.Error("Invalid 'size' parameter !");
-       const Us = ws.RY();
-       let qs = Us.activeCamera !== ws;
-       if (Us.frameGraph) {
-         const ss = hs.FindMainObjectRenderer(Us.frameGraph);
-         ss && (qs = ss.camera !== ws)
- ... (49 more removed lines; see GitHub link above)
+     function xr(rr) {
+       mr = rr
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L914-L1092` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L98-L99) · [Before (L914-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L914-L1092)

```diff
-     function Vs(ss, ws, cs, Es) {
-       let Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Zs = arguments.length > 7 ? arguments[7] : void 0,
-         xs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Ms = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ls = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         Cs = arguments.length > 11 ? arguments[11] : void 0,
-         ms = arguments.length > 12 ? arguments[12] : void 0,
-         gs = arguments.length > 13 ? arguments[13] : void 0,
-         rs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         Ds = arguments.length > 15 ? arguments[15] : void 0;
-       const ys = ws.RY();
-       if (ys.frameGraph) return void ps(ys.frameGraph, ws, cs, Ks, bs, os, Zs, Cs, gs, !Es).then((ss => {
-         Es && Es(ss)
- ... (163 more removed lines; see GitHub link above)
+     function Vr(rr) {
+       mr === rr && (mr = null)
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1095-L1109` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L102-L104) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L1095-L1109)

```diff
-     function vs(ss, ws, Gs) {
-       let us = 0,
-         ns = 0,
-         cs = 0,
-         Es = 0;
-       if ("object" === typeof Gs) {
-         const Ks = Gs.precision ? Math.abs(Gs.precision) : 1;
-         Gs.width && Gs.height ? (us = Gs.height * Ks, ns = Gs.width * Ks) : Gs.width && !Gs.height ? (ns = Gs.width * Ks, us = Math.round(ns / ss.getAspectRatio(ws))) : Gs.height && !Gs.width ? (us = Gs.height * Ks, ns = Math.round(us * ss.getAspectRatio(ws))) : (ns = Math.round( … [truncated]
-       } else isNaN(Gs) || (us = Gs, ns = Gs, cs = Gs, Es = Gs);
-       return ns && (ns = Math.floor(ns)), us && (us = Math.floor(us)), cs && (cs = Math.floor(cs)), Es && (Es = Math.floor(Es)), {
-         height: 0 | us,
-         width: 0 | ns,
-         finalWidth: 0 | cs,
-         finalHeight: 0 | Es
-       }
+     function Zr() {
+       var rr;
+       null === (rr = mr) || void 0 === rr || rr()
```

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1111-L1119` → after: `L106-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L106-L120) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L1111-L1119)

```diff
-     const Ys = {
-       CreateScreenshot: ts,
-       CreateScreenshotAsync: Rs,
-       CreateScreenshotWithResizeAsync: Ws,
-       CreateScreenshotUsingRenderTarget: Vs,
-       CreateScreenshotUsingRenderTargetAsync: Ls,
-       CreateScreenshotForFrameGraphAsync: ps
-     };
-     let as = !1;
+   },
+   42100: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       if (!Object.prototype.hasOwnProperty.call(rr, Wr)) throw new TypeError("attempted to use private field on non-instance");
+       return rr
+     }
+     or.d(Wr, {
+       d: () => mr
+     })
+   },
+   42109: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     var mr = 0;
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1121-L1124` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/310.js#L122-L123) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/310.js#L1121-L1124)

```diff
-     function fs() {
-       if (as) return;
-       as = !0;
-       xs.h.CreateScreenshot = ts, xs.h.CreateScreenshotAsync = Rs, xs.h.CreateScreenshotUsingRenderTarget = Vs, xs.h.CreateScreenshotUsingRenderTargetAsync = Ls
+     function xr(rr) {
+       return "__private_" + mr++ + "_" + rr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   41738: (ss, ws, Gs) => {
+   42243: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/311.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/311.js#L6)

```diff
-       d: () => ns
+       d: () => Sr,
+       h: () => Rr,
+       i: () => Xr
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L47` → after: `L10-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L10-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/311.js#L10-L144) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/311.js#L8-L47)

```diff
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
-       static GetFarPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
-       }
-       static GetLeftPlaneToRef(ss, ws) {
- ... (24 more removed lines; see GitHub link above)
+     var mr = or(2330),
+       xr = or(1435),
+       Vr = or(41947),
+       Zr = or(41956),
+       dr = or(41967);
+     const Rr = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(rr) {
+         const Wr = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const mr of rr.sV) {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L49-L51` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/311.js#L146-L148) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/311.js#L49-L51)

```diff
-   41747: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => ns
+   54243: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       packetTapSource: () => Sr
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L257` → after: `L150-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L150-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/311.js#L150-L275) · [Before (L53-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/311.js#L53-L257)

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
- ... (189 more removed lines; see GitHub link above)
+     var mr = or(2347),
+       xr = or(41910),
+       Vr = or(6985),
+       Zr = or(42243),
+       dr = or(39879),
+       Rr = or(20),
+       gr = (or(1587), or(40463), or(6995));
+ 
+     function Xr(rr) {
+       const Wr = rr.host(),
+         or = [],
+         mr = [NaN, NaN, NaN];
+       let Vr = Number.MAX_SAFE_INTEGER,
+         Zr = !1;
+       if (null !== Wr && void 0 !== Wr && Wr.isCoreRunning)
+         if (Wr.api.readPosition(Wr.api.localId, mr)) {
+ ... (110 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L2)

```diff
- export const ids = [311, 312];
+ export const ids = [312];
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   68209: (ss, ws, Gs) => {
+   42309: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L11` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L6-L9) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L6-L11)

```diff
-       RegisterShaderMaterial: () => us.e,
-       ShaderMaterial: () => us.p,
-       ShaderMaterialCreateFromSnippetAsync: () => us.f,
-       ShaderMaterialParse: () => us.o,
-       ShaderMaterialParseFromFileAsync: () => us.j,
-       ShaderMaterialParseFromSnippetAsync: () => us.n
+       AchievementsMenuBody: () => ar,
+       AchievementsTabLabel: () => pr,
+       AchievementsTabShown: () => Qr,
+       default: () => Lr
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L13-L14` → after: `L11-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L11-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L11-L173) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L13-L14)

```diff
-     var us = Gs(44976);
-     (0, us.e)()
+     or(39999);
+     var mr = or(68),
+       xr = or(412),
+       Vr = or(20),
+       Zr = or(1329),
+       dr = or(1776),
+       Rr = or(42313),
+       gr = or(42345),
+       Xr = or(42351),
+       nr = or(42370),
+       Sr = or(42425),
+       Er = or(42379),
+       Br = or(42427),
+       Nr = or(40036),
+       Ur = or(42437),
+       zr = or(1425);
+ ... (147 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L16` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L175) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L16)

```diff
-   41738: (ss, ws, Gs) => {
+   42437: (rr, Wr, or) => {
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L18` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L177-L179) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L18)

```diff
-       d: () => ns
+       b: () => dr,
+       f: () => Zr,
+       g: () => Vr
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L20-L25` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L181-L187) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L20-L25)

```diff
-     var us = Gs(41747);
-     class ns {
-       static GetPlanes(ss) {
-         const ws = [];
-         for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
-         return ns.GetPlanesToRef(ss, ws), ws
+     const mr = 5e3;
+     let xr = null;
+ 
+     function Vr(rr) {
+       xr = {
+         key: rr,
+         atMs: performance.now()
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L27-L269` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/312.js#L189-L197) · [Before (L27-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/312.js#L27-L269)

```diff
-       static GetNearPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
-       }
-       static GetFarPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
-       }
-       static GetLeftPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
-       }
-       static GetRightPlaneToRef(ss, ws) {
-         const Gs = ss.m;
-         ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
-       }
- ... (227 more removed lines; see GitHub link above)
+     }
+ 
+     function Zr() {
+       return xr && performance.now() - xr.atMs < mr ? xr.key : null
+     }
+ 
+     function dr() {
+       xr = null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   45269: (ss, ws, Gs) => {
+   42317: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L6-L7)

```diff
-       e: () => Es,
-       f: () => cs
+       d: () => Vr,
+       g: () => Zr,
+       h: () => xr
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L9-L10)

```diff
-     var us = Gs(2667),
-       ns = Gs(716);
+     var mr = or(40043);
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L12-L13` → after: `L12-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L12-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L12-L48) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L12-L13)

```diff
-     function cs(ss, ws) {
-       return null !== ss.gameSource && (0, us.o)(ws, ss.gameSource)
+     function xr(rr) {
+       const Wr = new Map;
+       for (const mr of rr) {
+         var or;
+         if (mr) Wr.set(mr.currency, (null !== (or = Wr.get(mr.currency)) && void 0 !== or ? or : 0) + mr.amount)
+       }
+       return [...Wr].map((rr => {
+         let [Wr, or] = rr;
+         return {
+           currency: Wr,
+           amount: or
+         }
+       }))
+     }
+ 
+     function Vr(rr) {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L17-L19` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L52-L58) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L17-L19)

```diff
-       if (null === ss.gameSource || "" === ss.gameSource || null === ws) return !0;
-       const Gs = (0, ns.l)(ws) ? (0, ns.o)(ws) : null;
-       return null !== Gs && cs(ss, Gs)
+       const or = [rr.newLevel, Wr.newLevel].filter((rr => null !== rr));
+       return {
+         keys: [...rr.keys, ...Wr.keys],
+         xp: rr.xp + Wr.xp,
+         rewards: xr([...rr.rewards, ...Wr.rewards]),
+         newLevel: 0 === or.length ? null : Math.max(...or)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L22` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L61) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L22)

```diff
-   45244: (ss, ws, Gs) => {
+   42320: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L26-L40` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L65-L78) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L26-L40)

```diff
-     var us = Gs(683),
-       ns = Gs(45249),
-       cs = Gs(40031);
-     async function Es(ss) {
-       const ws = await (0, ns.k)({
-         Helmet: Gs(41957),
-         Chestplate: Gs(41960),
-         Gauntlets: Gs(41972),
-         Leggings: Gs(41968),
-         Boots: Gs(41970)
-       } [us.b[ss]]);
-       try {
-         return (0, cs.q)(ws)
-       } finally {
-         ws.close()
+     var mr = or(4122),
+       xr = or(4129),
+       Vr = or(40019),
+       Zr = or(40032),
+       dr = or(42324),
+       Rr = or(37512),
+       gr = or(40043),
+       Xr = or(42338),
+       nr = or(4119);
+     class Sr {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dr.c)(Wr, "all");
+         this.record = rr, this.wn = Wr, this.isScopeUnlockable = or, this.releaseNow = mr
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L42-L47` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L80-L81) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L42-L47)

```diff
-     }
-     const Ks = new class {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.r;
-         this.decode = ss, this.register = ws, this.decoded = new Map
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L49-L52` → after: `L83-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L83-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L83-L101) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L49-L52)

```diff
-       warm() {
-         for (let ss = 0; ss < us.b.length; ss++) this.part(ss).catch((ws => {
-           console.warn(`The grayscale armour ${us.b[ss]} image didn't decode ahead of use`, ws)
-         }))
+       isUnlocked(rr) {
+         return Object.hasOwn(this.record.unlocks, rr)
+       }
+       isClaimed(rr) {
+         return Object.hasOwn(this.record.claims, rr)
+       }
+       isClaimable(rr) {
+         return this.isUnlocked(rr) && !this.isClaimed(rr) && null !== this.wn.getDefinition(rr) && this.release.isKeyShown(rr)
+       }
+       getClaimableKeys() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((Wr => {
+           var or;
+           return this.isClaimable(Wr) && (null === rr || (null === (or = (0, mr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr)
+         })).sort(((rr, Wr) => this.record.unlocks[rr] - this.record.unlocks[Wr]))
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L54` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L103) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L54)

```diff
-       async load(ss, ws) {
+       getDerivedCounters() {
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L56-L76` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L105-L109) · [Before (L56-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L56-L76)

```diff
-           width: Gs,
-           height: cs,
-           pixels: Es
-         } = await this.part(ss), Ks = new ImageData(function(ss, ws) {
-           const Gs = new Uint8ClampedArray(ss.length);
-           for (let us = 0; us < ss.length; us += 4) Gs[us] = Math.round(ss[us] * ws[0] / 255), Gs[us + 1] = Math.round(ss[us + 1] * ws[1] / 255), Gs[us + 2] = Math.round(ss[us + 2] * ws[2] / 255), Gs[us + 3] = ss[us + 3];
-           return Gs
-         }(Es, function(ss) {
-           return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
-         }(ws)), Gs, cs);
-         let bs;
-         try {
-           bs = await createImageBitmap(Ks, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
- ... (5 more removed lines; see GitHub link above)
+           shown: rr
+         } = this.release;
+         let Wr = 0;
+         for (const mr in this.record.unlocks) !mr.startsWith(`${xr.lb}/`) && rr.getDefinition(mr) && Wr++;
+         const or = rr.sets.filter((Wr => Wr !== rr.globalSet && this.isSetMastered(Wr))).length;
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L78-L80` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L111-L114) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L78-L80)

```diff
-           id: this.register(bs),
-           width: Gs,
-           height: cs
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: Wr,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: or
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L83-L91` → after: `L117-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L117-L124) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L83-L91)

```diff
-       part(ss) {
-         const ws = this.decoded.get(ss);
-         if (void 0 !== ws) return ws;
-         const Gs = this.decode(ss).catch((ws => {
-           throw this.decoded.delete(ss), ws instanceof ns.d ? ws : new ns.d("decode", `grayscale armour ${us.b[ss]}`, {
-             cause: ws
-           })
-         }));
-         return this.decoded.set(ss, Gs), Gs
+       getShownDerivedCounters() {
+         const rr = this.getDerivedCounters(),
+           Wr = {};
+         for (const or of xr.B) {
+           const Vr = (0, mr.f)(xr.lb, or);
+           this.release.isCounterShown(Vr) && (Wr[Vr] = rr[or])
+         }
+         return Wr
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L93-L144` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L126-L132) · [Before (L93-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L93-L144)

```diff
-     }
-   },
-   45241: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Es,
-       e: () => Qs,
-       f: () => Zs,
-       j: () => Us,
-       l: () => ks
-     });
-     var us = Gs(40019),
-       ns = Gs(45244),
-       cs = Gs(45249);
-     const Es = 396,
-       Ks = 1,
-       bs = 2,
- ... (36 more removed lines; see GitHub link above)
+       getAchievementXp() {
+         let rr = 0;
+         for (const Wr in this.record.claims) {
+           const or = this.wn.getDefinition(Wr);
+           or && this.isUnlocked(Wr) && (rr += (0, xr.ib)(or))
+         }
+         return rr
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L146-L153` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L134-L142) · [Before (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L146-L153)

```diff
-     }
-     class Qs {
-       constructor(ss, ws) {
-         var Gs, Es, Ks, bs;
-         let os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = ss, this.onFailure = ws, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, cs.t)(this, ss)
-         }, this.fetchFile = null !== (Ks = os.fetchFile) && void 0 !== Ks ? Ks : ss => (0, us.f)(ss), this.greyscaleArmour = null !== (bs = os.greyscaleArmour) && void 0 !== bs ? bs : ns.e
+       getPlayXp() {
+         var rr;
+         return Math.floor(null !== (rr = this.record.counters[mr.c]) && void 0 !== rr ? rr : 0) * Rr.d
+       }
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
+       }
+       getLevel() {
+         return (0, gr.g)(this.getXp())
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L155-L156` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L144-L146) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L155-L156)

```diff
-       get waiting() {
-         return this.ready.length
+       isSetMastered(rr) {
+         const Wr = (0, xr.jb)(rr);
+         return (0, xr.jb)(rr, Number.POSITIVE_INFINITY).length > 0 && Wr.length > 0 && Wr.every((Wr => this.isUnlocked((0, mr.f)(rr.scope, Wr))))
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L158-L159` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L148-L150) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L158-L159)

```diff
-       get inFlight() {
-         return this.loading.size
+       applyIncrement(rr, Wr, or, mr) {
+         const xr = this.addToSum(rr, Wr, or);
+         return xr ? this.unlockReachedTargets(xr, Wr, mr) : []
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L161-L162` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L152-L154) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L161-L162)

```diff
-       glbWritten(ss, ws) {
-         this.glbWrittenImages.set(ss, Ds(ws))
+       unlockCounterTargets(rr, Wr, or) {
+         const mr = this.getStoredCounterSet(rr, Wr, "sum");
+         return mr ? this.unlockReachedTargets(mr, Wr, or) : []
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L164-L166` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L156-L157) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L164-L166)

```diff
-       glbTaken(ss, ws) {
-         const Gs = this.glbWrittenImages.get(ss);
-         this.glbWrittenImages.delete(ss), ws && this.setGlbImages(ss, void 0 !== Gs && Gs.length > 0 ? Gs : void 0)
+       applyMax(rr, Wr, or, mr) {
+         return this.raiseCounter(this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L168` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L159) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L168)

```diff
-       setGlbImages(ss, ws) {
+       seedCounter(rr, Wr, or, mr) {
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L170-L201` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L161) · [Before (L170-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L170-L201)

```diff
-         this.glbTakenCount.set(ss, (null !== (Gs = this.glbTakenCount.get(ss)) && void 0 !== Gs ? Gs : 0) + 1), void 0 === ws ? this.glbImages.delete(ss) : this.glbImages.set(ss, ws);
-         const us = [];
-         for (const {
-             key: ns
-           }
-           of this.loading.values()) ns.kind === Zs.Glb && ns.word === ss && us.push(ns);
-         for (let ns = this.ready.length - 1; ns >= 0; ns--) {
-           const {
-             key: ws,
-             id: Gs
-           } = this.ready[ns];
-           ws.kind === Zs.Glb && ws.word === ss && (this.ready.splice(ns, 1), null !== Gs && (this.answered.delete(Gs), this.release(Gs)), us.push(ws))
-         }
-         this.loadAgain(us)
-       }
-       onEvent(ss) {
- ... (16 more removed lines; see GitHub link above)
+         return this.raiseCounter(null !== (xr = this.getStoredCounterSet(rr, Wr, "sum")) && void 0 !== xr ? xr : this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L203-L220` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L163-L167) · [Before (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L203-L220)

```diff
-       reload(ss, ws) {
-         const Gs = Gs => ss.includes(Gs.kind) && (void 0 === ws || ws(Gs)),
-           us = new Map;
-         for (const ns of this.answered.values()) Gs(ns) && us.set(Ms(ns), ns);
-         for (const [ns, {
-             key: cs
-           }] of this.loading) Gs(cs) && us.set(ns, cs);
-         this.loadAgain(us.values())
-       }
-       loadAgain(ss) {
-         for (const ws of ss) this.loading.delete(Ms(ws)), this.want(ws)
-       }
-       drain(ss) {
-         if (null !== ss)
-           for (; this.ready.length > 0;) {
-             if (!ss(Es, 0, this.ready[0].record)) return;
- ... (2 more removed lines; see GitHub link above)
+       raiseCounter(rr, Wr, or, xr, Vr) {
+         var Zr;
+         if (!rr || !(Number.isSafeInteger(xr) && xr >= 0)) return console.warn(`Ignored achievement counter ${Wr}/${or} raised to ${xr}`), [];
+         const dr = (0, mr.f)(Wr, or);
+         return xr <= (null !== (Zr = this.record.counters[dr]) && void 0 !== Zr ? Zr : 0) ? [] : (this.record.counters[dr] = xr, this.unlockReachedTargets(rr, or, Vr))
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L225` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L169-L170) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L222-L225)

```diff
-       dispose() {
-         this.SP = !0, this.loading.clear(), this.ready.length = 0;
-         for (const ss of this.answered.keys()) this.release(ss);
-         this.answered.clear()
+       unlock(rr, Wr, or) {
+         return this.unlockWithoutMeta(rr, Wr, or) ? [(0, mr.f)(rr, Wr), ...this.evaluateDerivedUnlocks(or)] : []
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L227-L247` → after: `L172-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L172-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L172-L201) · [Before (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L227-L247)

```diff
-       want(ss) {
-         const ws = Ms(ss);
-         if (this.loading.has(ws)) return;
-         const Gs = {
-           key: ss
-         };
-         this.loading.set(ws, Gs), this.loadKey(ss).then((us => {
-           this.SP || this.loading.get(ws) !== Gs ? this.release(us.id) : (this.loading.delete(ws), this.answered.set(us.id, ss), this.ready.push({
-             record: Cs(ss, Ps, us),
-             key: ss,
-             id: us.id
-           }))
-         }), (us => {
-           if (this.SP || this.loading.get(ws) !== Gs) return;
-           this.loading.delete(ws), this.onFailure({
-             key: ss,
- ... (5 more removed lines; see GitHub link above)
+       unlockWithoutMeta(rr, Wr, or) {
+         const Vr = (0, mr.f)(rr, Wr),
+           Zr = this.wn.getDefinition(Vr);
+         return !Zr || Zr.progress || (0, xr.ob)(Zr, 1e3 * or) ? (console.warn(`Ignored direct unlock of achievement ${Vr}`), !1) : !(this.isUnlocked(Vr) || !this.isScopeUnlockable(rr)) && (this.record.unlocks[Vr] = or, !0)
+       }
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: rr
+         } = this.record, Wr = nr.i.filter((Wr => this.isUnlocked(Wr) && !rr.includes(Wr)));
+         return this.record.announcedOutOfGame = (0, Zr.o)([...rr, ...Wr]), Wr
+       }
+       markModePlayed(rr, Wr) {
+         const or = this.wn.getModeKey(rr);
+         return !this.record.modesPlayed.includes(or) && this.record.modesPlayed.length < Zr.b && this.record.modesPlayed.push(or), this.evaluateDerivedUnlocks(Wr)
+       }
+       evaluateDerivedUnlocks(rr) {
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L249-L250` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L203-L205) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L249-L250)

```diff
-             id: null
-           })
+             unlockedAt: this.record.unlocks[rr],
+             xp: Wr ? (0, xr.ib)(Wr) : 0
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L253-L279` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L208-L210) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L253-L279)

```diff
-       async loadKey(ss) {
-         switch (ss.kind) {
-           case Zs.Glb:
-             return this.load(await this.glbImage(ss), "none");
-           case Zs.LifeformAtlas:
-             return this.load(ls(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
-           case Zs.ArmourAtlas:
-             return this.load(ls(await this.sources.armourAtlasUrl(), ss), "none");
-           case Zs.Cape:
-             return this.load(ls(await this.sources.capeUrl(ss.word), ss), "none");
-           case Zs.AttachmentImage:
-             return this.load(ls(await this.sources.attachmentImageUrl(ss.word), ss), "none");
-           case Zs.GroupAtlas:
-             return this.load(ls(await this.sources.groupAtlasUrl(ss.word), ss), "none");
-           case Zs.BlockImage:
-             return this.load(ls(await this.sources.blockImageUrl(ss.word), ss), "none");
- ... (11 more removed lines; see GitHub link above)
+       claimWithoutMeta(rr, Wr) {
+         const or = (0, mr.k)(rr);
+         return !!(or && this.isClaimable(rr) && this.isScopeUnlockable(or.scope)) && (this.record.claims[rr] = Wr, !0)
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L281` → after: `L212-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L212-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L212-L244) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L281)

```diff
-       async glbImage(ss) {
+       getClaimSteps(rr) {
+         const Wr = rr.map((rr => {
+           const Wr = this.wn.getDefinition(rr);
+           return Wr ? (0, xr.ib)(Wr) : 0
+         }));
+         let or = this.getXp();
+         for (const xr of Wr) or -= xr;
+         let mr = (0, gr.g)(or).level;
+         return rr.map(((rr, xr) => {
+           or += Wr[xr];
+           const Vr = (0, gr.g)(or).level,
+             Zr = {
+               key: rr,
+               xp: Wr[xr],
+               newLevel: Vr > mr ? Vr : null
+             };
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L283-L294` → after: `L246-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L246-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L246-L261) · [Before (L283-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L283-L294)

```diff
-         let Gs = this.glbImages.get(ss.word);
-         if (void 0 === Gs) {
-           const ws = this.glbTakenCount.get(ss.word),
-             us = ls(await this.sources.glbUrl(ss.word), ss);
-           try {
-             Gs = Ds(await this.fetchFile(us))
-           } catch (ns) {
-             throw new cs.d("fetch", us, {
-               cause: ns
-             })
-           }
-           this.glbTakenCount.get(ss.word) === ws && this.glbImages.set(ss.word, Gs)
+         const Vr = this.getStoredCounterSet(rr, Wr, "sum");
+         if (!Vr || !(Number.isSafeInteger(or) && or > 0)) return console.warn(`Ignored achievement increment of ${rr}/${Wr} by ${or}`), null;
+         const Zr = (0, mr.f)(rr, Wr);
+         return this.record.counters[Zr] = (null !== (xr = this.record.counters[Zr]) && void 0 !== xr ? xr : 0) + or, Vr
+       }
+       unlockReachedTargets(rr, Wr, or) {
+         const xr = this.unlockTargetsAt(rr, Wr, this.record.counters[(0, mr.f)(rr.scope, Wr)], or);
+         return xr.length > 0 ? [...xr, ...this.evaluateDerivedUnlocks(or)] : []
+       }
+       unlockTargetsAt(rr, Wr, or, Vr) {
+         const Zr = [];
+         if (!this.isScopeUnlockable(rr.scope)) return Zr;
+         for (const dr of (0, xr.T)(rr, Wr)) {
+           const Wr = (0, mr.f)(rr.scope, dr),
+             Rr = rr.achievements[dr];
+           !(0, xr.ob)(Rr, 1e3 * Vr) && !this.isUnlocked(Wr) && or >= Rr.progress.target && (this.record.unlocks[Wr] = Vr, this.record.showcase = (0, Xr.e)(this.wn, Wr, this.record.showcase), Zr.push(Wr))
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L305-L362` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L269-L309) · [Before (L305-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L305-L362)

```diff
-       let {
-         kind: ws,
-         index: Gs,
-         word: us
-       } = ss;
-       return `${ws}:${Gs}:${us}`
-     }
- 
-     function ls(ss, ws) {
-       if (null === ss) throw new cs.d("fetch", `no URL for image ${Ms(ws)}`, {
-         cause: null
-       });
-       return ss
-     }
- 
-     function Cs(ss, ws, Gs) {
- ... (42 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
+       const or = {
+           ...(0, Zr.i)(),
+           unlocks: {
+             ...rr.unlocks
+           },
+           claims: {
+             ...rr.claims
+           },
+           counters: {
+             ...rr.counters
+           }
+         },
+         mr = (0, dr.c)(Wr, rr.releasedScopes),
+         xr = new Sr(or, Wr, void 0, mr),
+         Rr = {
+ ... (25 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L365-L370` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L312-L315) · [Before (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L365-L370)

```diff
-   45257: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Zs,
-       f: () => cs,
-       h: () => Us,
-       i: () => Es
+   42313: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       AchievementClientState: () => zr,
+       achievementClientState: () => Kr
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L372-L374` → after: `L317-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L317-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L317-L330) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L372-L374)

```diff
-     var us = Gs(45241),
-       ns = Gs(40019);
-     const cs = new class {
+     var mr = or(128),
+       xr = or(25),
+       Vr = or(40019),
+       Zr = or(40646),
+       dr = or(40032),
+       Rr = or(4122),
+       gr = or(42338),
+       Xr = or(42329),
+       nr = or(42317),
+       Sr = or(42320),
+       Er = or(2321),
+       Br = or(1587),
+       Nr = or(1597);
+     class Ur {
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L376` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L332-L341) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L376)

```diff
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+         this.listeners = new Set, this.held = []
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), this.held.length > 0 && queueMicrotask((() => {
+           const rr = this.held;
+           this.held = [];
+           for (const Wr of rr) this.tell(Wr)
+         })), () => {
+           this.listeners.delete(rr)
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L378-L379` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L343-L344) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L378-L379)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       emit(rr) {
+         0 === this.listeners.size ? this.held.push(rr) : this.tell(rr)
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L381-L384` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L346-L347) · [Before (L381-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L381-L384)

```diff
-       setPageFiles(ss) {
-         this.change((() => {
-           this.page = ss
-         }))
+       dropHeld() {
+         this.held = []
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L386-L391` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L349-L350) · [Before (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L386-L391)

```diff
-       setSessionFiles(ss) {
-         const ws = void 0 !== this.session && void 0 === ss;
-         if (this.change((() => {
-             this.session = ss
-           })), ws)
-           for (const Gs of [...this.pageListeners]) Gs()
+       tell(rr) {
+         for (const Wr of this.listeners) Wr(rr)
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L393-L394` → after: `L352-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L352-L356) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L393-L394)

```diff
-       showsPage() {
-         return void 0 === this.session
+     }
+     class zr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
+         this.sender = rr, this.wn = Wr, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ur, this.backfills = new Ur, this.claimed = new Ur, this.announced = new Set, this.snapshot = this.buildSnapshot(Dr())
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L396-L398` → after: `L358-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L358-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L358-L363) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L396-L398)

```diff
-       onPageShown(ss) {
-         return this.pageListeners.add(ss), () => {
-           this.pageListeners.delete(ss)
+       getSnapshot() {
+         return this.snapshot
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L401-L402` → after: `L366-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L366-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L366-L381) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L401-L402)

```diff
-       setFollower(ss) {
-         this.follower = ss, this.startFollower()
+       onUnlock(rr) {
+         return this.unlocks.subscribe(rr)
+       }
+       onBackfill(rr) {
+         return this.backfills.subscribe(rr)
+       }
+       onClaimed(rr) {
+         return this.claimed.subscribe(rr)
+       }
+       setRequestSender(rr) {
+         const Wr = this.sender;
+         return this.sender = rr, Wr
+       }
+       applyServerMessage(rr) {
+         const Wr = (0, Zr.k)(rr);
+         Wr && this.apply(Wr)
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L404-L407` → after: `L383-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L383-L390) · [Before (L404-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L404-L407)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const ss of [...this.wantedListeners]) ss();
-         this.startFollower()
+       setShowcase(rr) {
+         return rr.length <= dr.f && new Set(rr).size === rr.length && rr.every((rr => Object.hasOwn(this.snapshot.unlocks, rr) && null !== this.snapshot.shown.getDefinition(rr))) && this.sendShown({
+           achKind: "setShowcase",
+           achKeys: [...rr]
+         }, {
+           ...this.snapshot,
+           showcase: [...rr]
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L409-L411` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L392-L401) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L409-L411)

```diff
-       onWanted(ss) {
-         return this.wantedListeners.add(ss), () => {
-           this.wantedListeners.delete(ss)
+       claim(rr) {
+         const Wr = [...new Set(rr)].filter((rr => this.snapshot.claimable.includes(rr)));
+         let or = !1;
+         for (let mr = 0; mr < Wr.length; mr += Zr.e) {
+           const rr = Wr.slice(mr, mr + Zr.e);
+           if (!this.sendShown({
+               achKind: "claim",
+               achKeys: rr
+             }, this.withClaimed(rr))) break;
+           or = !0
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L414-L416` → after: `L405-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L405-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L405-L447) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L414-L416)

```diff
-       onChange(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
+       claimAll(rr) {
+         const Wr = this.snapshot.claimable.filter((Wr => {
+           var or;
+           return null === rr || (null === (or = (0, Rr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr
+         }));
+         return Wr.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: rr
+         }, this.withClaimed(Wr))
+       }
+       sendShown(rr, Wr) {
+         const or = this.snapshot;
+         return this.snapshot = Wr, this.notify(), !!this.sender.send(rr) || (this.snapshot === Wr && (this.snapshot = or, this.notify()), !1)
+       }
+       apply(rr) {
+         switch (rr.achKind) {
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L419-L423` → after: `L450-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L450-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L450-L461) · [Before (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L419-L423)

```diff
-       startFollower() {
-         const ss = this.follower;
-         this.isWanted && null !== ss && (this.follower = null, ss((() => {
-           this.follower = ss
-         })))
+       applyShown(rr) {
+         const Wr = !rr;
+         if (Wr !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
+           if (this.announced.clear(), Wr)
+             for (const rr of [this.unlocks, this.backfills, this.claimed]) rr.dropHeld();
+           this.snapshot = this.buildSnapshot({
+             ...Dr(),
+             ...Wr ? {
+               hidden: !0
+             } : {}
+           }), this.notify()
+         }
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L425-L428` → after: `L463-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L463-L511) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L425-L428)

```diff
-       change(ss) {
-         const ws = this.current;
-         if (ss(), this.current !== ws)
-           for (const Gs of this.listeners) Gs()
+       applySnapshot(rr) {
+         var Wr;
+         const or = rr.achCreatorSet;
+         for (const mr of this.announced) Object.hasOwn(rr.achUnlocks, mr) || this.announced.delete(mr);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
+           scopes: rr.achScopes,
+           rewardScopes: rr.achRewardScopes,
+           unlocks: pr(rr.achUnlocks),
+           claims: pr(rr.achClaims),
+           counters: pr(rr.achCounters),
+           companions: pr(rr.achCompanions),
+           showcase: rr.achShowcase,
+           creatorGames: rr.achCreatorGames.map((rr => {
+             let {
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L430-L448` → after: `L513-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L513-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L513-L541) · [Before (L430-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L430-L448)

```diff
-     };
- 
-     function Es(ss, ws) {
-       return {
-         ...ss,
-         armourAtlasUrl: () => {
-           var Gs, us;
-           return null !== (Gs = null === (us = ws()) || void 0 === us ? void 0 : us.armourAtlasUrl()) && void 0 !== Gs ? Gs : ss.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: Gs => bs(ws(), (ss => ss.LIFEFORM_ATLAS_PATHS[Gs]), (() => ss.lifeformAtlasUrl(Gs))),
-         groupAtlasUrl: Gs => bs(ws(), (ss => ss.GROUP_ATLAS_PATHS[Gs]), (() => ss.groupAtlasUrl(Gs))),
-         particleItemUrl: us => os(ws(), (async () => {
-           const ss = await Gs.e(49).then((() => Gs(58519))).catch((() => null));
-           return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(us)) || null
-         }), (() => ss.particleItemUrl(us))),
-         blockImageUrl: Gs => os(ws(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       applyUnlock(rr) {
+         const {
+           achKey: Wr
+         } = rr;
+         if (this.announced.has(Wr)) return;
+         this.announced.add(Wr);
+         const or = {
+             ...this.snapshot.unlocks,
+             [Wr]: rr.achUnlockedAt
+           },
+           mr = (0, gr.e)(this.wn, Wr, this.snapshot.showcase),
+           xr = this.withCreatorGameFirst(Wr, rr.achUnlockedAt),
+           Vr = rr.achWith,
+           Zr = null === Vr ? this.snapshot.companions : {
+             ...this.snapshot.companions,
+             [Wr]: Vr
+ ... (13 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L450-L457` → after: `L543-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L543-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L543-L558) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L450-L457)

```diff
-     }
- 
-     function Ks() {
-       return (0, ns.h)().catch((() => null))
-     }
- 
-     function bs(ss, ws, Gs) {
-       return os(ss, (async () => {
+       markClaimed(rr) {
+         const Wr = this.withClaimed(rr);
+         Wr !== this.snapshot && (this.snapshot = Wr, this.notify())
+       }
+       withClaimed(rr) {
+         const Wr = rr.filter((rr => !Object.hasOwn(this.snapshot.claims, rr)));
+         if (0 === Wr.length) return this.snapshot;
+         const or = Math.floor(Date.now() / 1e3),
+           mr = pr(this.snapshot.claims);
+         for (const xr of Wr) mr[xr] = or;
+         return this.buildSnapshot({
+           ...this.snapshot,
+           claims: mr
+         })
+       }
+       withCreatorGameFirst(rr, Wr) {
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L459-L469` → after: `L560-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L560-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L560-L576) · [Before (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L459-L469)

```diff
-         const Gs = await Ks(),
-           us = null === Gs ? null : ws(Gs),
-           ns = null !== (ss = null === us || void 0 === us ? void 0 : us.slice(us.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
-         return "Player_Atlas" === ns ? null : ns
-       }), Gs)
-     }
-     async function os(ss, ws, Gs) {
-       if (null !== ss) {
-         const Gs = await ws(),
-           us = null === Gs ? null : ss.textureUrl(Gs);
-         if (null !== us) return us
+         const {
+           creatorGames: mr,
+           creatorSet: xr
+         } = this.snapshot, Vr = null === (or = (0, Rr.k)(rr)) || void 0 === or ? void 0 : or.scope;
+         if (!xr || Vr !== xr.game.scope) return mr;
+         const Zr = mr.filter((rr => rr.scope !== Vr));
+         return [{
+           scope: Vr,
+           name: xr.game.name,
+           playedAt: Wr
+         }, ...Zr].slice(0, dr.l)
+       }
+       buildSnapshot(rr) {
+         return (0, Sr.e)(rr, this.wn)
+       }
+       notify() {
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L505-L511` → after: `L581-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L581-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L581-L593) · [Before (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L505-L511)

```diff
-       return new Promise((() => {}))
-     }
- 
-     function Es(ss) {
-       bs((() => {
-         window.location.replace(ss(window.location.href))
-       }))
+       return {
+         hasRecord: !1,
+         releasedScopes: Xr.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, mr.j)(),
+         claims: (0, mr.j)(),
+         counters: (0, mr.j)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, mr.j)()
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L515-L522` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L597-L599) · [Before (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L515-L522)

```diff
-       Promise.resolve().then((() => Gs(110))).then((ws => {
-         let {
-           currentUrl: Gs
-         } = ws;
-         Es((() => Gs.mergeSearchParamsInto(ss)))
-       }), (() => {
-         Es((() => ss))
-       }))
+       const Wr = (0, mr.j)();
+       for (const or in rr) Wr[or] = rr[or];
+       return Wr
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L524-L529` → after: `L601-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L601-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L601-L609) · [Before (L524-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L524-L529)

```diff
- 
-     function bs(ss) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => Gs(2090))).then((ws => {
-         let {
-           prepareForUnloadWithoutConfirmation: Gs
-         } = ws;
+     const Kr = new zr(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Nr.e.subscribe("connectedGameChanged", (() => {
+           (0, Br.c)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
+       }
+       send(rr) {
+         if (null === (0, Br.c)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, Br.c)().websocketUrl), this.queued.push(rr);
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L531` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L611) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L531)

```diff
-           Gs()
+           this.flush()
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L533` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L613) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L533)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", us), window.onbeforeunload = null
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Wr), !1
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L535-L560` → after: `L615-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L615-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L615-L636) · [Before (L535-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L535-L560)

```diff
-         ss()
-       }), (() => {
-         window.onbeforeunload = null, ss()
-       })) : ss()
-     }
-   },
-   45173: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => os,
-       h: () => Zs
-     });
-     var us = Gs(39547),
-       ns = Gs(45159),
-       cs = Gs(6156),
-       Es = Gs(943),
-       Ks = Gs(39848),
- ... (10 more removed lines; see GitHub link above)
+         return !0
+       }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const rr = Date.now();
+         for (; this.sentAtMs.length > 0 && rr - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const Wr = this.queued.shift();
+           Er.gameBridge.send("achievementRequest", Wr), this.sentAtMs.push(rr)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+ ... (6 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L562` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L638) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L562)

```diff
-   45195: (ss, ws, Gs) => {
+   42329: (rr, Wr, or) => {
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L565-L569` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L642) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L565-L569)

```diff
-       g: () => Ps,
-       h: () => Cs,
-       j: () => gs,
-       m: () => ms,
-       n: () => Ds
+       f: () => gr
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L571-L608` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L644-L647) · [Before (L571-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L571-L608)

```diff
-     var us = Gs(806),
-       ns = Gs(22),
-       cs = Gs(25),
-       Es = Gs(5290),
-       Ks = Gs(1505),
-       bs = Gs(37211),
-       os = Gs(908),
-       Zs = Gs(100),
-       Us = Gs(802);
- 
-     function Ps() {
-       var ss;
-       const ws = (0, Es.O)(),
-         Gs = function(ss, ws) {
-           return {
-             sampleCount: ss.antiAliasing ? 4 : 1,
- ... (22 more removed lines; see GitHub link above)
+     var mr = or(40021),
+       xr = or(4133),
+       Vr = or(4122),
+       Zr = or(4129);
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L611-L626` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L650) · [Before (L611-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L611-L626)

```diff
-       const ws = (0, Es.l)(),
-         [Gs, us] = ls().size(ws);
-       return (0, Es.i)(Gs, us, ws, ss.n)
-     }
- 
-     function ms(ss) {
-       var ws, Gs, us, ns;
-       const cs = (0, Es.l)(),
-         [bs, os] = ls().size(cs);
-       if (bs <= 0 || os <= 0) return null;
-       const Zs = (0, Es.i)(bs, os, cs, Ps().n);
-       return (0, Es.f)(ss, Zs), ss.style.left = `${null!==(ws=null===(Gs=Qs)||void 0===Gs?void 0:Gs.rect.left)&&void 0!==ws?ws:0}px`, ss.style.top = `${null!==(us=null===(ns=Qs)||void 0===ns?void 0:ns.rect.top)&&void 0!==us?us:0}px`, (0, Ks.pb)(ss.style, Qs), Zs
-     }
- 
-     function gs(ss) {
-       Qs = ss, ls(), (0, Ks.fb)(qs.style, ss, ""), Ms()
+       return (0, xr.g)() || mr.f.includes(rr)
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L630` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L654-L655) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L630)

```diff
-       ss.style.imageRendering = (0, Es.R)(ws.pixelated)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, xr.g)() || (0, mr.c)(rr, Wr, or)
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L634-L641` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L659) · [Before (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L634-L641)

```diff
-       const Gs = (0, cs.n)("appManagerUpdated|clientEscMenuOptions", (() => {
-           rs(ss, Ps()), ws()
-         })),
-         us = (0, bs.I)(ws),
-         ns = (0, os.m)(ws);
-       return ls(), ks.add(ws), () => {
-         Gs(), us(), ns(), ks.delete(ws)
-       }
+       return Wr === Zr.lb || (0, Vr.j)(Wr) || ("all" === rr || rr.includes(Wr)) && dr(Wr)
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L644-L695` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L672) · [Before (L644-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L644-L695)

```diff
-   45264: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs
-     });
-     var us = Gs(45269),
-       ns = Gs(45257);
-     const cs = new class {
-       constructor(ss) {
-         this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(ss) {
-         if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const ws = this.inGame();
- ... (36 more removed lines; see GitHub link above)
+   42324: (rr, Wr, or) => {
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L697-L704` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L674) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L697-L704)

```diff
-       d: () => Ks,
-       g: () => ms,
-       k: () => bs,
-       o: () => Fs,
-       q: () => Us,
-       r: () => ys,
-       t: () => Os,
-       x: () => Is
+       c: () => Nr
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L706-L730` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L676-L680) · [Before (L706-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L706-L730)

```diff
-     var us = Gs(3021);
-     const ns = 8388608,
-       cs = 1e3,
-       Es = 3e4;
-     class Ks extends Error {
-       constructor(ss, ws, Gs) {
-         super(`${"fetch"===ss?"fetching":"decoding"} ${ws} failed`, Gs), this.stage = ss, this.source = ws, this.name = "ShellImageError"
-       }
-     }
-     async function bs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.D,
-         Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return Ps(await os(ss, ws), "string" === typeof ss ? ss : null, Gs)
-     }
-     async function os(ss, ws) {
-       if ("string" !== typeof ss) return ss;
- ... (9 more removed lines; see GitHub link above)
+     var mr = or(128),
+       xr = or(42329),
+       Vr = or(4122),
+       Zr = or(40019),
+       dr = or(4129);
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L733` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L683) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L733)

```diff
-       Zs = ss
+       return (0, dr.jb)(rr, Number.POSITIVE_INFINITY)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L778-L783` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L687) · [Before (L778-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L778-L783)

```diff
-       var ws;
-       if (xs = ss, null !== ss) {
-         null === (ws = ss.mJs) || void 0 === ws || ws.call(ss, Ds);
-         for (const [ws, Gs] of qs) gs(ss, ws, Gs);
-         qs.clear()
-       }
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr)).reduce(((Wr, or) => Wr + (0, dr.ib)(rr.achievements[or])), 0)
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L802` → after: `L691-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L691-L694) · [Before (L787-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L787-L802)

```diff
-       Qs.has(ws) && void 0 !== ss.DJs ? ss.DJs(ws, Gs) : ss.gJs(ws, Gs)
-     }
- 
-     function rs(ss, ws) {
-       xs ? gs(xs, ss, ws) : qs.set(ss, ws)
-     }
- 
-     function Ds(ss) {
-       const ws = Qs.get(ss);
-       void 0 === ws || ws.decoding || (ws.decoding = !0, Ps(ws.bytes, ws.url, ws.orientation).then((Gs => {
-         ws.decoding = !1, Qs.get(ss) === ws ? (ws.failures = 0, rs(ss, Gs)) : Gs.close()
-       }), (Gs => {
-         ws.decoding = !1, ws.failures++, 1 === ws.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, Gs), setTimeout((() => {
-           Ds(ss)
-         }), Math.min(cs * 2 ** (ws.failures - 1), Es))
-       })))
+       return Rr(rr).filter((mr => {
+         const xr = rr.achievements[mr].progress;
+         return (null === xr || void 0 === xr ? void 0 : xr.counter) === Wr && xr.target > or
+       }))
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L806-L807` → after: `L698-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L698-L704) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L806-L807)

```diff
-       const ws = ks++;
-       return rs(ws, ss), ws
+       const Wr = Wr => (0, xr.d)(rr.scope, Wr),
+         or = Wr => (0, xr.d)(rr.scope, Wr, "counter");
+       return Object.keys(rr.achievements).every(Wr) && Object.keys(rr.counters).every(or) ? rr : {
+         ...rr,
+         achievements: (0, mr.k)(rr.achievements, Wr),
+         counters: (0, mr.k)(rr.counters, or)
+       }
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L809-L827` → after: `L706-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L706-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L706-L735) · [Before (L809-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L809-L827)

```diff
-     async function Fs(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us.D,
-         ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (cs && "string" === typeof ws && function() {
-           if (null === Cs) {
-             if ("undefined" === typeof window) return !1;
-             let ss = new URLSearchParams(window.location.search).get("labAtlasReuse");
-             if (null === ss) try {
-               ss = window.localStorage.getItem("labAtlasReuse")
-             } catch {}
-             Cs = "off" !== ss
-           }
-           return Cs
-         }()) {
-         const us = function(ss, ws, Gs, us) {
- ... (3 more removed lines; see GitHub link above)
+     class Sr {
+       constructor(rr, Wr) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = rr => (0, Vr.j)(rr) || null !== this.shown.getAchievementSet(rr), this.isKeyShown = rr => {
+           var Wr;
+           const or = null === (Wr = (0, Vr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope;
+           return void 0 !== or && ((0, Vr.j)(or) || null !== this.shown.getDefinition(rr))
+         }, this.isCounterShown = rr => {
+           const Wr = (0, Vr.k)(rr);
+           if (!Wr) return !1;
+           if ((0, Vr.j)(Wr.scope)) return !0;
+           const or = this.shown.getAchievementSet(Wr.scope);
+           return null !== or && Object.hasOwn(or.counters, Wr.name)
+         };
+         const or = rr.sets.filter((or => or !== rr.globalSet && (0, xr.f)(Wr, or.scope))).map(nr),
+           mr = function(rr, Wr) {
+             const or = Wr.reduce(((rr, Wr) => rr + Rr(Wr).length), 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L829-L831` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L737) · [Before (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L829-L831)

```diff
-               key: ns,
-               holders: new Set([us]),
-               loaded: zs(ss, ws, Gs, !0)
+               ...rr.achievements
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L833-L864` → after: `L739-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L739-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L739-L752) · [Before (L833-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L833-L864)

```diff
-             return Ms.set(ns, cs), cs.loaded.then((ss => {
-               ls.set(ss.id, cs)
-             }), (() => {
-               Ms.get(ns) === cs && Ms.delete(ns)
-             })), cs.loaded
-           }
-           if (cs.holders.has(us)) return null;
-           return cs.holders.add(us), cs.loaded.catch((() => zs(ss, ws, Gs, !0)))
-         }(ws, Gs, ns, ss);
-         if (null !== us) return us
-       }
-       return zs(ws, Gs, ns, cs)
-     }
-     async function zs(ss, ws, Gs, us) {
-       const cs = "string" === typeof ss ? ss : null,
-         Es = await os(ss, ws),
- ... (16 more removed lines; see GitHub link above)
+             for (const dr of xr) delete Er[dr];
+             return {
+               ...rr,
+               achievements: Er
+             }
+           }(nr(rr.globalSet), or),
+           Sr = [mr, ...or],
+           Er = Sr.length === rr.sets.length && Sr.every((Wr => rr.sets.includes(Wr)));
+         this.shown = Er ? rr : new Zr.d(Sr), this.scopes = Sr.map((rr => {
+           let {
+             scope: Wr
+           } = rr;
+           return Wr
+         }))
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L869-L870` → after: `L759-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L759-L763) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L869-L870)

```diff
-       const Gs = ls.get(ws);
-       void 0 !== Gs && (!Gs.holders.delete(ss) || Gs.holders.size > 0) || es(ws)
+       const or = "all" === Wr ? "*" : [...Wr].sort().join(",");
+       let mr = Er.get(rr);
+       mr || (mr = new Map, Er.set(rr, mr));
+       let xr = mr.get(or);
+       return xr || (mr.size >= Br && mr.clear(), xr = new Sr(rr, Wr), mr.set(or, xr)), xr
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L873-L875` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L773-L778) · [Before (L873-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L873-L875)

```diff
-     function Is(ss) {
-       const ws = ls.get(ss);
-       void 0 !== ws && ws.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : es(ss)
+     function Vr(rr, Wr) {
+       var or, Vr;
+       const Zr = (0, mr.k)(Wr),
+         dr = Zr && rr.getAchievementSet(Zr.scope),
+         Rr = null === (or = rr.getDefinition(Wr)) || void 0 === or || null === (Vr = or.progress) || void 0 === Vr ? void 0 : Vr.counter;
+       return dr && void 0 !== Rr ? (0, xr.bb)(dr, Rr).map((rr => (0, mr.f)(dr.scope, rr))) : []
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L878-L884` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L781-L783) · [Before (L878-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L878-L884)

```diff
-     function es(ss) {
-       var ws;
-       const Gs = ls.get(ss);
-       void 0 !== Gs && (ls.delete(ss), Ms.get(Gs.key) === Gs && Ms.delete(Gs.key)), Qs.delete(ss);
-       const us = qs.get(ss);
-       if (us) return us.close(), void qs.delete(ss);
-       null === (ws = xs) || void 0 === ws || ws.yJs(ss)
+     function Zr(rr, Wr, or) {
+       const mr = rr.indexOf(Wr);
+       return mr >= 0 && mr < rr.indexOf(or) ? or : Wr
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L886-L923` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/313.js#L785-L789) · [Before (L886-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/313.js#L886-L923)

```diff
-   },
-   45164: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/bloxd_wasm_models_bg.b235ad12deb1c1aeb857.wasm"
-   },
-   45162: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/bloxd_wasm_workers_bg.206bd311e243a6c84dbc.wasm"
-   },
-   41970: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   41960: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   41972: ss => {
-     ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
- ... (22 more removed lines; see GitHub link above)
+ 
+     function dr(rr, Wr, or) {
+       const mr = Vr(rr, Wr),
+         xr = or.map((rr => Zr(mr, rr, Wr)));
+       return [...new Set(xr)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42505: (ss, ws, Gs) => {
+   42351: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L6-L12)

```diff
-       b: () => bs,
-       c: () => Es,
-       g: () => Ks,
-       k: () => os,
-       n: () => Us,
-       o: () => Ps,
-       r: () => Zs
+       e: () => lW
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L14-L20` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L8-L18) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L14-L20)

```diff
-     const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       ns = [0, 1, 2, 0, 2, 3],
-       cs = [4, 5];
- 
-     function Es(ss, ws, Gs, us, ns) {
-       for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
-     }
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(40032),
+       dr = or(1329),
+       Rr = or(1644),
+       gr = or(6318),
+       Xr = or(42358),
+       nr = or(40013),
+       Sr = or(40026),
+       Er = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L22-L23` → after: `L20-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L20-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L20-L76) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L22-L23)

```diff
-     function Ks(ss, ws, Gs, us) {
-       for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
+     function Br(rr) {
+       let {
+         badge: Wr,
+         rarities: or,
+         picked: mr,
+         onPick: xr,
+         dragProps: Zr,
+         endsIn: Rr = null,
+         caption: gr = null
+       } = rr;
+       const {
+         t: Br,
+         selectedLanguage: Nr
+       } = (0, dr.v)(), {
+         face: Ur
+       } = Wr, zr = Wr.tiers.length > 1, Dr = or.get(Ur.key), pr = (0, Xr.m)(Wr), Kr = null !== pr, Lr = [(0, Sr.B)(Br, Ur), ...Dr ? [(0, Sr.n)(Br, Nr.code, Dr)] : [], ...Kr ? [Br("achievements:toClaimTag")] : [], ...Rr ? [(0, Sr.l)(Br, Nr.code, Rr)] : [], ...null !== gr ? [gr] :  … [truncated]
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L26-L36` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L86-L87) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L26-L36)

```diff
-     function bs(ss, ws, Gs, us, ns) {
-       for (let cs = 0; cs < 3; cs++) {
-         const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
-         for (const os of [-1, 1])
-           for (const Zs of [-1, 1]) {
-             const Us = [Gs[0], Gs[1], Gs[2]];
-             Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
-             const Ps = [ns, ns, ns];
-             Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
-           }
-       }
+     function lr(rr, Wr) {
+       return null !== Wr && rr.achName.toLowerCase() === Wr.toLowerCase()
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L54` → after: `L95-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L95-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L95-L121) · [Before (L39-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L39-L54)

```diff
-     function os(ss, ws, Gs, cs, Es) {
-       for (let Ks = 0; Ks < 6; Ks++)
-         for (const bs of [0, 1]) {
-           const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
-           for (const [ws, ns] of [
-               [bs, Zs],
-               [os, Zs],
-               [os, Us],
-               [bs, Us]
-             ])
-             for (let bs = 0; bs < 3; bs++) {
-               const os = us[3 * (4 * Ks + ws) + bs],
-                 Zs = us[3 * (4 * Ks + ns) + bs];
-               ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
-             }
-           for (const ss of ns) ws.push(Ps + ss)
+     function fr(rr) {
+       let {
+         friends: Wr,
+         achievementKey: or,
+         companion: xr
+       } = rr;
+       const {
+         t: Zr,
+         selectedLanguage: gr
+       } = (0, dr.v)(), {
+         userContext: Xr
+       } = (0, ar.d)(), [nr, Sr] = (0, mr.useState)(null), [Br, Nr] = (0, mr.useState)(null), Ur = (0, mr.useRef)(!0);
+       (0, mr.useEffect)((() => (Ur.current = !0, () => {
+         Ur.current = !1
+       })), []);
+       const zr = function(rr, Wr, or) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L56-L83` → after: `L123-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L123-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L123-L170) · [Before (L56-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L56-L83)

```diff
-     }
- 
-     function Zs(ss, ws, Gs) {
-       const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
-         ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
-         cs = [];
-       for (let Es = 0; Es < 3; Es++) {
-         const Ks = (Es + 1) % 3,
-           bs = (Es + 2) % 3;
-         for (const os of [ss[Ks], ws[Ks]])
-           for (const Zs of [ss[bs], ws[bs]]) {
-             const ss = [0, 0, 0],
-               ws = [Gs, Gs, Gs];
-             ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
-           }
-       }
- ... (12 more removed lines; see GitHub link above)
+       }(Wr, or, xr);
+       if (!zr) return null;
+       const Dr = (null === nr || void 0 === nr ? void 0 : nr.key) === or ? function(rr, Wr) {
+           return rr.filter((rr => !lr(rr, Wr)))
+         }(nr.friends, xr) : null,
+         pr = Dr && Dr.length > 0 ? Dr : null,
+         Qr = null !== pr && void 0 !== pr ? pr : zr.named,
+         Fr = pr ? 0 : zr.count - zr.named.length,
+         fr = pr ? pr.length : zr.count;
+       return (0, Er.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, Er.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, Er.jsx)(Rr.e, {
+             name: "user-group"
+           }), wr(Zr, fr.toLocaleString(gr.code), 1 === fr, zr.others)]
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L87-L569` → after: `L174-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L174-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L174-L178) · [Before (L87-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L87-L569)

```diff
-       const ns = [],
-         cs = [];
-       for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
-       return ss.createGameMesh({
-         positions: ns,
-         indices: cs
-       }, Gs, us)
-     }
- 
-     function xs(ss, ws, Gs, cs, Es) {
-       let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
-       const xs = ss.length / 3;
-       for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
-       for (const us of ns) ws.push(xs + us)
-     }
-   },
- ... (467 more removed lines; see GitHub link above)
+       return mr ? or ? rr("achievements:otherFriendsHaveOne") : rr("achievements:otherFriendsHaveMany", {
+         count: Wr
+       }) : or ? rr("achievements:friendsHaveOne") : rr("achievements:friendsHaveMany", {
+         count: Wr
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L573-L584` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L182-L203) · [Before (L573-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L573-L584)

```diff
-       Es = ss
-     }
-     const os = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function Zs() {
-       return Es ? ns.length : cs
+       let {
+         friend: Wr
+       } = rr;
+       const or = (0, mr.useRef)(null);
+       return (0, mr.useEffect)((() => () => {
+         Fr.c.release(or)
+       }), []), (0, Er.jsx)("button", {
+         ref: or,
+         type: "button",
+         className: "AchievementFriendName",
+         [Fr.g]: !0,
+         onClick: () => {
+           const rr = (0, Qr.c)(Wr.achName);
+           Fr.c.toggle(or, {
+             playerSocialPreview: null !== rr && void 0 !== rr ? rr : kr(Wr),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L604-L606` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L208-L215) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L604-L606)

```diff
-         key: ws[us],
-         params: {
-           [us]: Gs ? String(ns) : ns
+         isError: !1,
+         name: rr.achName,
+         urlId: rr.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: pr.e,
+         location: {
+           status: "offline"
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L610-L614` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L219-L222) · [Before (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L610-L614)

```diff
-     const qs = {
-       tier: "coreTierName",
-       stage: "coreStageName",
-       atomic: "coreAtomicName"
-     };
+     var hr = or(42381),
+       cr = or(42386),
+       br = or(42388),
+       Gr = or(42397);
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L616-L617` → after: `L224-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L224-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L224-L335) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L616-L617)

```diff
-     function ks(ss, ws) {
-       return Us(ss) > 0 && ws < cs
+     function tr(rr) {
+       let {
+         badge: Wr,
+         snapshot: or,
+         context: xr,
+         shownKey: Zr,
+         onShowTier: Br,
+         onClose: Ur,
+         nowMs: pr
+       } = rr;
+       const {
+         t: Kr,
+         selectedLanguage: Lr
+       } = (0, dr.v)(), lr = (0, Xr.B)(Wr, Zr), Qr = (0, Xr.v)(Wr, lr), Fr = null === lr.unlockedAt, ar = (0, Sr.h)(Kr, lr), Cr = Fr ? lr : Wr.next, Ar = null === Cr || null === Cr.countsIn || Cr.hidden ? null : (0, Sr.f)(Kr, Cr.countsIn, Cr.scope, Cr.countsInMaxPerMinute), wr = x … [truncated]
+         after: tr
+       } = (0, gr.g)(cr, "y", lr.key), Jr = (0, mr.useRef)(!0);
+ ... (96 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L621-L638` → after: `L339-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L339-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L339-L357) · [Before (L621-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L621-L638)

```diff
-       const ws = Us(ss);
-       if (ws > 0) return {
-         kind: "atomic",
-         n: ws,
-         short: `A${ws}`
-       };
-       const Gs = function(ss) {
-         return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
-       }(ss);
-       return Gs > 0 ? {
-         kind: "stage",
-         n: Gs,
-         short: `S${Gs}`
-       } : {
-         kind: "tier",
-         n: ss,
- ... (2 more removed lines; see GitHub link above)
+       let {
+         view: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, dr.v)();
+       return null !== Wr.unlockedAt ? (0, Er.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: Wr.undated ? or("achievements:earned") : or("achievements:unlockedOn", {
+           date: (0, Sr.d)(mr.code, Wr.unlockedAt)
+         })
+       }) : Wr.hidden ? (0, Er.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: or("achievements:secretProgress")
+       }) : Wr.progress && (0, Er.jsx)(br.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L642` → after: `L361-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L361-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L361-L409) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L642)

```diff
-       return ns[Math.max(1, Math.min(ss, ns.length)) - 1]
+       let {
+         view: Wr,
+         next: or,
+         onPick: mr
+       } = rr;
+       const {
+         t: xr,
+         selectedLanguage: Zr
+       } = (0, dr.v)(), Rr = null === Wr.unlockedAt, gr = Rr ? (0, Sr.P)(xr, Zr.code, Wr.xp) : Wr.undated ? xr("achievements:earned") : (0, Sr.d)(Zr.code, Wr.unlockedAt);
+       return (0, Er.jsxs)("button", {
+         type: "button",
+         className: Vr()("AchievementCabinetTier", (0, Dr.d)(Wr.difficulty), {
+           Locked: Rr,
+           Next: or
+         }),
+         onClick: mr,
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L645-L649` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L412-L432) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L645-L649)

```diff
-     function ls(ss, ws) {
-       return ss < ws ? function(ss) {
-         var ws;
-         return null !== (ws = ns[ss]) && void 0 !== ws ? ws : null
-       }(ss) : null
+     function vr(rr) {
+       let {
+         text: Wr
+       } = rr;
+       return (0, Er.jsx)(Ur.e, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, Er.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: Wr
+         }),
+         children: (0, Er.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": Wr,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L654-L655` → after: `L436-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L436-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L436-L468) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L654-L655)

```diff
-       var ws;
-       return null !== (ws = ss.baf2CoreOpen) && void 0 !== ws ? ws : cs
+       let {
+         badge: Wr,
+         snapshot: or,
+         save: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, dr.v)(), [gr, nr] = (0, mr.useState)(!1), Sr = (0, cr.d)(), [Br, zr] = (0, mr.useState)(null), Dr = rr => (0, Xr.c)(Wr, rr), pr = or.showcase.some(Dr), Kr = !pr && or.showcase.length >= Zr.f;
+       return (0, Er.jsxs)(Er.Fragment, {
+         children: [(0, Er.jsx)(Ur.e, {
+           tooltipInner: Vr("achievements:showcaseFull"),
+           hideTooltip: !Kr,
+           children: (0, Er.jsxs)(Nr.cb, {
+             className: "AchievementCabinetDetailAction",
+             active: pr,
+             disabled: Kr || gr || Sr,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L660` → after: `L472-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L472-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L472-L519) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L660)

```diff
-       return gs.includes(ss)
+       let {
+         groups: Wr,
+         rarities: or,
+         picked: mr,
+         onPick: xr,
+         dragProps: Vr
+       } = rr;
+       const {
+         t: Zr,
+         selectedLanguage: Rr
+       } = (0, dr.v)();
+       return (0, Er.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, Er.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, Er.jsx)("span", {
+ ... (32 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L662-L664` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L521-L523) · [Before (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L662-L664)

```diff
-     const Ds = (ss, ws) => ws.map((ws => [ws, [ss]])),
-       ys = Object.fromEntries([...Ds("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ds("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ds("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator",  … [truncated]
-     new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);
+     var qr = or(42405),
+       Hr = or(42362),
+       ur = or(42417);
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L667-L668` → after: `L526-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L526-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L526-L586) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L667-L668)

```diff
-       var ws;
-       return null !== (ws = ys[ss]) && void 0 !== ws ? ws : ["Workbench"]
+       let {
+         snapshot: Wr,
+         sets: or,
+         onPick: xr,
+         onCreatorGames: Zr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, dr.v)(), Xr = (0, ur.d)(Wr), nr = (0, mr.useRef)(null), Br = `${or.map((rr=>rr.scope)).join()}/${Xr.length>0}`, {
+         before: Nr,
+         after: Ur
+       } = (0, gr.g)(nr, "x", Br), zr = (rr, Wr) => {
+         const or = nr.current,
+           mr = rr * or.clientWidth * .75,
+           xr = (0, gr.d)(or, "x", or.scrollLeft + mr),
+           Vr = rr < 0 ? or.firstElementChild : or.lastElementChild;
+ ... (45 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L672` → after: `L590-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L590-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L590-L608) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L672)

```diff
-       return Fs(ss)[0]
+       let {
+         direction: Wr,
+         onClick: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, dr.v)();
+       return (0, Er.jsx)("button", {
+         type: "button",
+         className: Vr()("AchievementSetPickerArrow", Wr < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": mr(Wr < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: rr => {
+           or(Wr, rr.currentTarget)
+         },
+         children: (0, Er.jsx)(Rr.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L679` → after: `L612-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L612-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L612-L645) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L679)

```diff
-       return "on" === ss
+       let {
+         name: Wr,
+         count: or,
+         toClaim: mr = 0,
+         mastered: xr,
+         onClick: Zr
+       } = rr;
+       const {
+         t: Rr,
+         selectedLanguage: gr
+       } = (0, dr.v)(), Xr = Rr("achievements:toClaim", {
+         count: mr.toLocaleString(gr.code)
+       });
+       return (0, Er.jsxs)("div", {
+         ...(0, Nr.lb)({
+           focusOnClick: !1
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L683-L688` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L648-L667) · [Before (L683-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L683-L688)

```diff
-     function Hs(ss, ws) {
-       for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
-       return {
-         baf2RxAt: [ss[0], ss[1], ss[2]],
-         baf2RxVerb: ws,
-         baf2RxArgs: us
+     function yr(rr, Wr, or) {
+       const mr = [...rr];
+       return or < mr.length ? [mr[Wr], mr[or]] = [mr[or], mr[Wr]] : mr.push(...mr.splice(Wr, 1)), mr
+     }
+ 
+     function ir(rr, Wr, or) {
+       let mr;
+       if ("shelf" === Wr.from) {
+         if (null === Wr.badge.face.unlockedAt || "off" === or) return null;
+         mr = function(rr, Wr, or) {
+           const mr = rr.findIndex((rr => (0, Xr.c)(Wr, rr))),
+             xr = [...rr];
+           return -1 !== mr ? (xr[mr] = Wr.face.key, yr(xr, mr, or)) : (or < xr.length ? xr[or] = Wr.face.key : xr.push(Wr.face.key), xr)
+         }(rr, Wr.badge, or)
+       } else {
+         if (Wr.index < 0 || Wr.index >= rr.length) return null;
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L691-L692` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L671) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L691-L692)

```diff
-     const Ts = 2,
-       hs = 4,
+     const Pr = 400,
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L694-L713` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L673-L677) · [Before (L694-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L694-L713)

```diff
-       ts = 16,
-       Rs = 32,
-       Ws = 64,
-       Vs = 128,
-       Ls = 256,
-       ps = 512;
-     var vs = Gs(418);
-     const Ys = "Mob Farm",
-       as = {
-         Pig: 1,
-         Cow: 1,
-         Sheep: 1,
-         Deer: 1,
-         Stag: 1,
-         "Draugr Zombie": 2,
-         "Draugr Skeleton": 2,
- ... (4 more removed lines; see GitHub link above)
+       rW = 24,
+       WW = 48,
+       oW = .84,
+       mW = 50,
+       xW = "data-achievement-drop",
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L715-L717` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L679) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L715-L717)

```diff
-         1: 20,
-         2: 60,
-         3: 120
+         phase: "idle"
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L719-L724` → after: `L681-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L681-L683) · [Before (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L719-L724)

```diff
-       Xs = "Caged ",
-       As = " Spawner Block";
- 
-     function ds(ss) {
-       return `lifeform:${(0,vs.Oe)(ss)}`
-     }
+       ZW = {
+         type: "none"
+       };
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L726-L734` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L685-L688) · [Before (L726-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L726-L734)

```diff
-     function is(ss) {
-       if (!ss) return null;
-       if (ss.startsWith(Xs)) {
-         const ws = ss.slice(6);
-         return fs.includes(ws) ? ws : null
-       }
-       if (ss.endsWith(As)) {
-         const ws = ss.slice(0, -14);
-         return void 0 !== as[ws] ? ws : null
+     function dW(rr, Wr) {
+       return {
+         state: rr,
+         effect: Wr
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L740` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L693-L697) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L740)

```diff
-       return !0 === ss.mobFarm
+       return dW(VW, "dragging" === rr.phase ? {
+         type: "cancel"
+       } : "pending" === rr.phase ? {
+         type: "release"
+       } : ZW)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L743-L752` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L700-L701) · [Before (L743-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L743-L752)

```diff
-     function ww(ss, ws) {
-       return Ns[as[ws]] * ss.opMs / 1e3
-     }
-     const Gw = new Map;
-     const uw = "baf2IslandsRequest",
-       nw = "baf2CoopRequest";
- 
-     function Ew(ss) {
-       const ws = ns.findIndex((ws => ws.unlocks.includes(ss)));
-       return ws < 0 ? 1 : ws + 1
+     function gW(rr, Wr, or) {
+       return Math.hypot(Wr - rr.startX, or - rr.startY) > jr
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L756` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L705) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L756)

```diff
-       return Math.floor(ss).toLocaleString("en-US")
+       return String(rr)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L758-L759` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L707-L709) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L758-L759)

```diff
-     var Kw = Gs(42391);
-     const jw = "baf2TerminalRequest";
+     var nW = or(11425);
+     const SW = 600,
+       EW = 150;
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L762-L768` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L712-L713) · [Before (L762-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L762-L768)

```diff
-       const Gs = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : ws;
-       return Math.min(ws, Gs)
-     }
-     const ow = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];
- 
-     function Zw(ss) {
-       return [0, 1, 2, 3].map((ws => 0 !== (ss & 1 << ws)))
+       var or, mr, xr;
+       return "off" === (xr = null === (or = document.elementFromPoint(rr, Wr)) || void 0 === or || null === (mr = or.closest(`[${xW}]`)) || void 0 === mr ? void 0 : mr.getAttribute(xW)) || "row" === xr ? xr : null !== xr && void 0 !== xr && /^\d+$/.test(xr) ? Number(xr) : null
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L772-L782` → after: `L717-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L717-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L717-L725) · [Before (L772-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L772-L782)

```diff
-       const ws = [];
-       for (let Gs = 8; Gs + 2 < ss.length; Gs += 3) ws.push([ss[Gs], ss[Gs + 1], ss[Gs + 2]]);
-       return {
-         focus: [ss[0], ss[1], ss[2]],
-         lasers: Zw(ss[3]),
-         open: Zw(ss[4]),
-         live: Zw(ss[5]),
-         on: 1 === ss[6],
-         state: ow[ss[7]],
-         blockers: ws
-       }
+       const Wr = new AbortController;
+       window.addEventListener("click", (or => {
+         or.target instanceof Node && rr.contains(or.target) && (or.preventDefault(), or.stopPropagation()), Wr.abort()
+       }), {
+         capture: !0,
+         signal: Wr.signal
+       }), setTimeout((() => {
+         Wr.abort()
+       }), SW)
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L814-L930` → after: `L728-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L728-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L728-L735) · [Before (L814-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L814-L930)

```diff
-     function Mw(ss) {
-       return {
-         input: kw,
-         inputAmount: 1,
-         output: ss,
-         outputAmount: 1
-       }
-     }
-     const lw = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Sy … [truncated]
-       Cw = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
-       mw = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
-       gw = function(ss, ws) {
-         return {
-           input: ss,
-           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           output: ws,
- ... (101 more removed lines; see GitHub link above)
+     function UW(rr, Wr, or, mr, xr, Vr, Zr) {
+       let dr, Rr = VW,
+         gr = 0,
+         Xr = 0,
+         nr = null,
+         Sr = {
+           x: rr.clientX,
+           y: rr.clientY
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L932-L939` → after: `L737-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L737-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L737-L754) · [Before (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L932-L939)

```diff
-         "Tree Cutter": {
-           kind: "Tree Cutter",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           treeCutter: !0
+         Er = !1,
+         Br = !1;
+       const Nr = new AbortController,
+         Ur = rr.target instanceof Node && rr.target !== Wr ? rr.target : null;
+       null === Ur || void 0 === Ur || Ur.addEventListener("touchmove", xr, {
+         passive: !1,
+         signal: Nr.signal
+       });
+       const zr = () => {
+           if (null === nr) return null;
+           const rr = (Wr = Sr.x, or = Sr.y, mr = nr.height, {
+             x: Wr,
+             y: or - rW - mr / 2
+           });
+           var Wr, or, mr;
+           nr.moveTo(rr.x, rr.y);
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L941-L949` → after: `L756-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L756-L760) · [Before (L941-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L941-L949)

```diff
-         "Volt Engine": {
-           kind: "Volt Engine",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [],
-           recipes: [],
-           fuels: ["Voltite Cell"],
-           powerMade: 400
+         Dr = (rr, Wr) => {
+           Sr = {
+             x: rr,
+             y: Wr
+           }, Vr().over(or, zr())
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L951-L958` → after: `L762-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L762-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L762-L774) · [Before (L951-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L951-L958)

```diff
-         "Deep Drill": {
-           kind: "Deep Drill",
-           opMs: 1e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [0, 1, 2],
-           recipes: [],
-           powerPerOp: 24
+         pr = rr => {
+           const Wr = rr - Xr;
+           if (Xr = rr, gr = requestAnimationFrame(pr), null === mr || !Er || Br) return;
+           const or = mr.getBoundingClientRect(),
+             xr = mr.scrollTop;
+           mr.scrollTop += function(rr, Wr, or, mr) {
+             const xr = Math.min(WW, (or - Wr) / 3);
+             if (xr <= 0) return 0;
+             const Vr = rr < Wr + xr ? -(Wr + xr - rr) : rr > or - xr ? rr - (or - xr) : 0;
+             if (0 === Vr) return 0;
+             const Zr = Math.ceil(oW * Math.min(mr, mW) * Math.min(1, Math.abs(Vr) / xr));
+             return Math.sign(Vr) * Zr
+           }(Sr.y, or.top, or.bottom, Wr), mr.scrollTop !== xr && Dr(Sr.x, Sr.y)
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L960-L973` → after: `L776-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L776-L778) · [Before (L960-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L960-L973)

```diff
-         "Shatter Mill": {
-           kind: "Shatter Mill",
-           opMs: 1e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [gw("Raw Iron", "Iron Grit", 3, 1, {
-             item: "Gold Grit",
-             chance: .05
-           }), gw("Raw Copper", "Copper Grit", 3, 1, {
-             item: "Iron Grit",
-             chance: .1
-           }), gw("Raw Gold", "Gold Grit", 3), gw("Raw Voltite", "Voltite Dust", 3), gw("Messy Stone", "Sand", 2), gw("Gravel", "Sand", 2), gw("Moonstone", "Moonstone Dust", 6), gw("Raw Uranium", "Uranium Grit", 3), rw("Mossy Messy Stone", "Sand", 2), ...Dw],
-           powerPerOp: 24
+         Kr = rr => {
+           var or;
+           clearTimeout(dr), cancelAnimationFrame(gr), Nr.abort(), null === (or = nr) || void 0 === or || or.remove(), nr = null, rr && NW(Wr), Zr()
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L975-L983` → after: `L780-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L780-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L780-L825) · [Before (L975-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L975-L983)

```diff
-         "Sky Tap": {
-           kind: "Sky Tap",
-           opMs: 12e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [0, 1, 2],
-           recipes: [],
-           powerPerOp: 72,
-           table: xw
+         Lr = rr => {
+           switch (rr.type) {
+             case "none":
+               return;
+             case "wait":
+               return void(dr = setTimeout((() => {
+                 lr({
+                   type: "hold"
+                 })
+               }), Pr));
+             case "release":
+               return void Kr(!1);
+             case "pickUp":
+               return nW.f.play("badgePickedUp"), nr = function(rr) {
+                 var Wr, or;
+                 const mr = null !== (Wr = rr.querySelector(".AchievementIcon")) && void 0 !== Wr ? Wr : rr,
+ ... (30 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L985-L992` → after: `L827-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L827-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L827-L898) · [Before (L985-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L985-L992)

```diff
-         "Crystal Vat": {
-           kind: "Crystal Vat",
-           opMs: 12e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [gw("Coal", "Diamond", 1, 24), gw("Voltite Dust", "Moonstone", 1, 12)],
-           powerPerOp: 1200
+         lr = rr => {
+           const Wr = function(rr, Wr) {
+             switch (Wr.type) {
+               case "press": {
+                 if ("idle" !== rr.phase) return dW(rr, ZW);
+                 const {
+                   pointerId: or,
+                   x: mr,
+                   y: xr
+                 } = Wr;
+                 return dW({
+                   phase: "pending",
+                   pointerId: or,
+                   startX: mr,
+                   startY: xr,
+                   x: mr,
+ ... (56 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L994-L1002` → after: `L900-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L900-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L900-L1030) · [Before (L994-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L994-L1002)

```diff
-         Recycler: {
-           kind: "Recycler",
-           opMs: 6e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           powerPerOp: 48,
-           recycles: !0
+         {
+           signal: Qr
+         } = Nr;
+       return window.addEventListener("pointerdown", (rr => {
+         lr({
+           type: "pointerDown",
+           pointerId: rr.pointerId
+         })
+       }), {
+         capture: !0,
+         signal: Qr
+       }), window.addEventListener("pointermove", (rr => {
+         lr({
+           type: "move",
+           pointerId: rr.pointerId,
+           x: rr.clientX,
+ ... (115 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1004-L1012` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1032-L1034) · [Before (L1004-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1004-L1012)

```diff
-         "Crop Harvester": {
-           kind: "Crop Harvester",
-           opMs: 2e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           powerPerOp: 16,
-           field: !0
+         drop: (or, mr) => {
+           const xr = null === mr ? null : ir(rr, or, mr);
+           nr(), null !== xr && (null === Wr || void 0 === Wr || Wr(xr))
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1014-L1022` → after: `L1036-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1036-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1036-L1107) · [Before (L1014-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1014-L1022)

```diff
-         "Mob Farm": {
-           kind: "Mob Farm",
-           opMs: 12e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3, 4, 5, 6],
-           recipes: [],
-           powerPerOp: 240,
-           mobFarm: !0
+         cancel: nr
+       }), Er = rr.join("\n"), {
+         cancel: Br
+       } = Sr;
+       (0, mr.useEffect)((() => {
+         Br(), clearTimeout(Xr.current), Vr(null), dr(null)
+       }), [Er, Br]);
+       const Nr = Wr => null === xr ? null : ir(rr, xr, Wr),
+         Ur = rr => ({
+           [xW]: XW(rr),
+           onDragOver: Wr => {
+             Wr.stopPropagation(), null !== Nr(rr) ? (Wr.preventDefault(), Wr.dataTransfer.dropEffect = "move", dr(rr)) : dr(null)
+           },
+           onDragLeave: Wr => {
+             (function(rr) {
+               const {
+ ... (56 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1024-L1080` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1109) · [Before (L1024-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1024-L1080)

```diff
-         ...Kw.g
-       },
-       Fw = {
-         Crusher: [gw("Spent Pellet", "Glow Dust"), gw("Wheat Seeds", "Biomass"), gw("Wheat", "Biomass"), gw("Dead Bush", "Biomass"), gw("Dusk Moss", "Biomass"), gw("Rotten Flesh", "Biomass"), gw("Bone", "Biomass", 2)],
-         "Shatter Mill": [gw("Spent Pellet", "Glow Dust"), gw("Wheat Seeds", "Biomass"), gw("Wheat", "Biomass"), gw("Dead Bush", "Biomass"), gw("Dusk Moss", "Biomass"), gw("Rotten Flesh", "Biomass"), gw("Bone", "Biomass", 2), ...vs.kd.map((ss => gw(ss, "Biomass")))],
-         Smelter: [gw("Biomass", "Fertiliser", 2)],
-         Press: [gw("Coal", "Graphite", 1, 4)]
-       },
-       zw = "Power Coupler",
-       Ow = "Advanced Coupler",
-       Iw = "Nova Coupler",
-       ew = [{
-         item: zw,
-         level: 1,
-         divisor: 2,
-         powerPerS: 8
- ... (41 more removed lines; see GitHub link above)
+         off: () => null === Wr ? {} : Ur("off")
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1084-L1085` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1112-L1114) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1084-L1085)

```diff
-     const hw = new Map;
-     const Sw = new Map;
+     const DW = "(max-width: 600px)",
+       pW = .6,
+       KW = 120;
```

#### 46. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1088-L1094` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1117) · [Before (L1088-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1088-L1094)

```diff
-       if (null === ws || (Gs = ws, !Qw.includes(Gs))) return ss;
-       var Gs;
-       let us = Sw.get(ws);
-       return us || (us = {
-         ...ss,
-         recipes: [Mw(ws)]
-       }, Sw.set(ws, us)), us
+       return Wr.offsetHeight + (parseFloat(getComputedStyle(rr).rowGap) || 0)
```

#### 47. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1098-L1108` → after: `L1121-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1121-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1121-L1148) · [Before (L1098-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1098-L1108)

```diff
-       return !0 === ss.synth
-     }
-     const Ww = (ss, ws, Gs, us) => ({
-         output: ss,
-         outputAmount: ws,
-         tier: Gs,
-         inputs: us.map((ss => {
-           let [ws, Gs] = ss;
-           return {
-             item: ws,
-             amount: Gs
+       let {
+         snapshot: Wr,
+         context: or,
+         openOnKey: xr = null
+       } = rr;
+       const {
+         t: Nr,
+         selectedLanguage: Ur
+       } = (0, dr.v)(), [zr, Dr] = (0, mr.useState)(null), pr = (0, mr.useRef)(new Map), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(null), lr = (0, mr.useRef)(null), Qr = (0, mr.useRef)(null), Fr = (0, mr.useRef)(null), ar = (0, hr.s)(Wr.shown.sets), Cr = (0, mr.useMemo)((() = … [truncated]
+         const [or, xr] = (0, mr.useState)(null), Vr = Wr && !1 !== or, {
+           cabinet: Zr,
+           column: dr,
+           showcase: Rr,
+           shelves: gr
+         } = rr;
+         (0, mr.useLayoutEffect)((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1111-L1227` → after: `L1179-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1179-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1179-L1237) · [Before (L1111-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1111-L1227)

```diff
-       }),
-       Vw = Object.fromEntries([Ww("Conveyor Belt", 4, 1, [
-         ["Iron Bar", 2]
-       ]), Ww("Motor", 1, 2, [
-         ["Iron Plate", 2],
-         ["Copper Wire", 6],
-         ["Iron Bar", 1]
-       ]), Ww("Splitter", 2, 2, [
-         ["Conveyor Belt", 2],
-         ["Iron Plate", 1]
-       ]), Ww("Logic Board", 1, 3, [
-         ["Gold Plate", 1],
-         ["Copper Wire", 6],
-         ["Glass", 1]
-       ]), Ww("Machine Hull", 1, 3, [
-         ["Steel Bar", 4],
- ... (101 more removed lines; see GitHub link above)
+       } : null, Lr), Ir = (0, mr.useMemo)((() => Cr.map((rr => ({
+         set: rr,
+         badges: (0, Xr.z)(Wr, rr, ar),
+         mastered: (0, Hr.z)(Wr, rr, ar).mastered,
+         retiresAtMs: (0, hr.o)(rr)
+       })))), [Wr, Cr, ar]), vr = (0, mr.useMemo)((() => [...Ir, ...Or].flatMap((rr => rr.badges))), [Ir, Or]), [Mr] = (0, mr.useState)((() => null !== xr && (0, Xr.k)(vr, xr) ? xr : null)), [ur, Yr] = (0, mr.useState)((() => {
+         const rr = null === Mr ? null : (0, Xr.k)(vr, Mr);
+         return null === Mr || null === rr || rr.face.key === Mr ? null : {
+           badgeKey: rr.key,
+           tierKey: Mr
+         }
+       })), [sr, yr] = (0, mr.useState)(null !== Mr), [ir, Pr] = (0, mr.useState)((() => ({
+         withRecord: Wr.hasRecord,
+         key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
+       })));
+       !ir.withRecord && Wr.hasRecord && Pr({
+ ... (43 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1229-L1230` → after: `L1239-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1239-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1239-L1278) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1229-L1230)

```diff
-               recipes: [...ns, ...ws]
-             }, hw.set(ss.kind, Gs)
+               type: "button",
+               onClick: rr => {
+                 WW(mr.key, wr ? null : rr.currentTarget)
+               },
+               children: (0, Er.jsx)(nr.c, {
+                 scope: mr.scope,
+                 id: mr.id,
+                 locked: !1
+               })
+             }, or) : (0, Er.jsx)("span", {
+               ...Zr
+             }, or)
+           })), (0, Er.jsx)("span", {
+             className: "AchievementCabinetShowcaseLabel",
+             children: Nr("achievements:showcaseLabel")
+           })]
+ ... (24 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1232-L1253` → after: `L1280-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1280-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1280-L1369) · [Before (L1232-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1232-L1253)

```diff
-           return Gs
-         }(Gs)), Gs.synth) return tw(Gs, ws.taught);
-       if (ws.coupled && Gs.couplable) return Tw(Gs, ws.level);
-       const us = Gs.inputSlots && null !== ws.taught ? Vw[ws.taught] : void 0;
-       if (!us) return Gs;
-       const ns = `${ss}|${us.output}`;
-       let cs = Lw.get(ns);
-       return cs || (cs = {
-         ...Gs,
-         bench: us
-       }, Lw.set(ns, cs)), cs
-     }
-     const vw = ["Diamond", "Moonstone"];
- 
-     function Yw(ss) {
-       return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !vw.includes(ss))))
- ... (6 more removed lines; see GitHub link above)
+         }), (0, Er.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, Er.jsxs)("div", {
+             ...er.off(),
+             ref: lr,
+             className: "AchievementCabinetShelvesColumn",
+             children: [wr && oW, (0, Er.jsxs)("div", {
+               ref: Lr,
+               className: Vr()("AchievementCabinetShelves", {
+                 MoreBelow: kr
+               }),
+               children: [!wr && oW, Ir.map((rr => {
+                 let {
+                   set: mr,
+                   badges: xr,
+                   mastered: Vr,
+ ... (74 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1257` → after: `L1386-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1386-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1386-L1397) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1257)

```diff
-       return !0 === ss.treeCutter
+       const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)(null);
+       return {
+         claiming: Wr === rr,
+         failed: xr === rr,
+         send: Wr => {
+           or(rr), Vr(null), Wr().catch((Wr => {
+             console.warn("Couldn't claim achievements", Wr), Vr(rr)
+           })).finally((() => {
+             or((Wr => Wr === rr ? null : Wr))
+           }))
+         }
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1262-L1291` → after: `L1401-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1401-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1401-L1429) · [Before (L1262-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1262-L1291)

```diff
-       var ws, Gs;
-       return null !== (ws = null === (Gs = ss.fuels) || void 0 === Gs ? void 0 : Gs.some((ss => Xw.includes(ss)))) && void 0 !== ws && ws
-     }
-     const dw = {
-         Coal: 32e3,
-         Charcoal: 32e3,
-         ...Object.fromEntries(vs.kd.map((ss => [ss, 8e3]))),
-         ...Object.fromEntries(vs.Sd.map((ss => [ss, 2e3]))),
-         "Voltite Cell": 12e4
-       },
-       iw = {
-         "Coal Deposit": "Coal",
-         "Iron Deposit": "Raw Iron",
-         "Stone Deposit": "Messy Stone",
-         "Copper Deposit": "Raw Copper",
-         "Gold Deposit": "Raw Gold",
- ... (14 more removed lines; see GitHub link above)
+       let {
+         badge: Wr,
+         claims: or,
+         className: mr,
+         failedClassName: Xr
+       } = rr;
+       const {
+         t: nr,
+         selectedLanguage: Sr
+       } = (0, xr.v)(), Er = gr(Wr.key), Br = (0, Zr.m)(Wr);
+       return Br ? Br.here ? (0, Rr.jsxs)(Rr.Fragment, {
+         children: [(0, Rr.jsx)(Vr.n, {
+           className: mr,
+           disabled: Er.claiming,
+           onClick: () => {
+             Er.send((() => or.claim(Br.keys)))
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1295` → after: `L1433-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1433-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1433-L1461) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1295)

```diff
-       return !0 !== ss.nuclear || Ks()
+       let {
+         snapshot: Wr,
+         claims: or,
+         className: mr,
+         failedClassName: Zr
+       } = rr;
+       const {
+         t: dr,
+         selectedLanguage: Xr
+       } = (0, xr.v)(), nr = gr("all"), Sr = Wr.claimable.length;
+       return 0 === Sr ? null : (0, Rr.jsxs)(Rr.Fragment, {
+         children: [(0, Rr.jsx)(Vr.n, {
+           className: mr,
+           disabled: nr.claiming,
+           analyticsClick: {
+             id: "achievements.claim_all",
+ ... (13 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1297-L1344` → after: `L1463-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1463-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1463-L1477) · [Before (L1297-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1297-L1344)

```diff
-     var nG = Gs(405);
-     var cG = Gs(11944),
-       EG = Gs(11870),
-       JG = Gs(11953),
-       KG = Gs(11940);
-     const jG = "Reactor Controller",
-       bG = "Reactor Port",
-       oG = "Battery Cell",
-       ZG = ["fuel", "water", "waste"],
-       UG = {
-         fuel: bG,
-         water: "Reactor Port|meta|rot1|Water",
-         waste: "Reactor Port|meta|rot1|Waste"
-       },
-       PG = {
-         1: [0, 0, 1],
- ... (32 more removed lines; see GitHub link above)
+   },
+   42405: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Er,
+       d: () => nr
+     });
+     or(42408);
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1329),
+       Zr = or(40013),
+       dr = or(42388),
+       Rr = or(40026),
+       gr = or(42417),
+       Xr = or(1425);
```

#### 55. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1346-L1347` → after: `L1479-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1479-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1479-L1487) · [Before (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1346-L1347)

```diff
-     function mG(ss) {
-       return CG.includes(gG(ss))
+     function nr() {
+       const {
+         t: rr
+       } = (0, Vr.v)();
+       return (0, Xr.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: rr("achievements:unverifiedHint"),
+         children: rr("achievements:unverified")
+       })
```

#### 56. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1351-L1352` → after: `L1491-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1491-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1491-L1525) · [Before (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1351-L1352)

```diff
-       const ws = ss.indexOf("|");
-       return ws < 0 ? ss : ss.slice(0, ws)
+       let {
+         snapshot: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Vr.v)(), Zr = mr.code, dr = (0, gr.d)(Wr);
+       return (0, Xr.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, Xr.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === dr.length ? or("achievements:creatorGamesEmpty") : or("achievements:creatorGamesNotice")
+         }), dr.map((rr => (0, Xr.jsxs)("section", {
+           className: xr()("AchievementCreatorGame", {
+             Current: rr.current
+           }),
+ ... (19 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1356` → after: `L1529-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1529-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1529-L1543) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1356)

```diff
-       return gG(ss) === jG ? "reactor" : null
+       let {
+         snapshot: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Vr.v)();
+       return 0 === (0, gr.d)(Wr).length ? null : (0, Xr.jsxs)("section", {
+         className: "AchievementCreatorGamesSection",
+         children: [(0, Xr.jsx)("h3", {
+           className: "AchievementCreatorGamesSectionTitle",
+           children: or("achievements:creatorGames")
+         }), (0, Xr.jsx)(Sr, {
+           snapshot: Wr
+         })]
+       })
```

#### 58. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1360` → after: `L1547-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1547-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1547-L1583) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1360)

```diff
-       return gG(ss) !== bG ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
+       let {
+         view: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Vr.v)(), gr = null === Wr.unlockedAt;
+       return (0, Xr.jsxs)("div", {
+         className: xr()("AchievementRow", {
+           Locked: gr
+         }),
+         children: [(0, Xr.jsx)(Zr.c, {
+           className: "AchievementRowIcon",
+           scope: Wr.scope,
+           id: Wr.id,
+           locked: gr
+ ... (21 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1364-L1385` → after: `L1599-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1599-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1599-L1644) · [Before (L1364-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1364-L1385)

```diff
-       const ws = DG(ss);
-       return null === ws ? null : OG(UG[ZG[(ZG.indexOf(ws) + 1) % ZG.length]], function(ss) {
-         return ss.includes(FG)
-       }(ss))
-     }
-     const FG = "|meta|rot1|Formed",
-       zG = new Set([qG, kG, bG]);
- 
-     function OG(ss, ws) {
-       var Gs;
-       const us = gG(ss);
-       if (!zG.has(us)) return ss;
-       if (us !== bG) return ws ? us + FG : us;
-       const ns = null !== (Gs = DG(ss)) && void 0 !== Gs ? Gs : "fuel";
-       return ws ? "fuel" === ns ? us + FG : `${us}${FG}|${"water"===ns?"Water":"Waste"}` : UG[ns]
-     }
- ... (6 more removed lines; see GitHub link above)
+       let {
+         level: Wr,
+         totalXp: or,
+         wide: mr = !1
+       } = rr;
+       const {
+         t: Xr,
+         selectedLanguage: nr
+       } = (0, Zr.v)();
+       if (!Vr.d) return null;
+       const Sr = nr.code,
+         Er = (0, Rr.T)(Xr, Sr, Wr);
+       let Br;
+       return mr ? Br = Er : void 0 !== or && (Br = Xr("achievements:xp", {
+         xp: or.toLocaleString(Sr)
+       })), (0, gr.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1387-L1389` → after: `L1646-L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1646-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1646-L1679) · [Before (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1387-L1389)

```diff
- 
-     function eG(ss) {
-       return xG[ss]
+   },
+   42433: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Rr
+     });
+     const mr = 64;
+     var xr = or(1793),
+       Vr = or(1270),
+       Zr = or(4859),
+       dr = or(40036);
+     async function Rr(rr) {
+       const Wr = await Vr.userContextManager.getCurrentUserContext(),
+         or = [];
+       try {
+         for (let Vr = 0; Vr < rr.length; Vr += mr) {
+           const dr = {
+ ... (18 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1393-L1394` → after: `L1695-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1695-L1696) · [Before (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1393-L1394)

```diff
-       var ws;
-       return null !== (ws = PG[ss]) && void 0 !== ws ? ws : PG[1]
+       dr = rr;
+       for (const Wr of Rr) Wr()
```

#### 62. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1397-L1399` → after: `L1699-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1699-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1699-L1708) · [Before (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1397-L1399)

```diff
-     function HG(ss) {
-       const [ws, , Gs] = BG(ss);
-       return [Gs, 0, -ws]
+     function Xr() {
+       const [rr, Wr] = (0, mr.useState)(dr > 0);
+       return (0, mr.useEffect)((() => {
+         const rr = () => {
+           Wr(dr > 0)
+         };
+         return rr(), Rr.add(rr), () => {
+           Rr.delete(rr)
+         }
+       }), []), rr
```

#### 63. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1401-L1410` → after: `L1710-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1710-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1710-L1721) · [Before (L1401-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1401-L1410)

```diff
- 
-     function TG(ss, ws, Gs, us, ns, cs) {
-       return {
-         ctrl: [ss[0], ss[1], ss[2]],
-         rot: PG[ws] ? ws : 1,
-         w: Gs,
-         h: us,
-         d: ns,
-         cu: cs[0],
-         cv: cs[1]
+     async function nr(rr) {
+       gr(dr + 1);
+       try {
+         const Wr = {
+             achKeys: [...rr]
+           },
+           or = await xr.e.makeSocialApiRequest("/social/set-achievement-showcase", await Vr.userContextManager.getCurrentUserContext(), Wr, {
+             retries: 0
+           });
+         return (0, Zr.d)(), or.achShowcase
+       } finally {
+         gr(dr - 1)
```

#### 64. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1415-L1436` → after: `L1733-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1733-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1733-L1738) · [Before (L1415-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1415-L1436)

```diff
-       return "reactor" === ss ? [Math.floor((ws - 1) / 2), 0] : [0, 0]
-     }
- 
-     function SG(ss, ws, Gs, us, ns) {
-       let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
-       if (Gs === ss.w && us === ss.h && ns === ss.d && cs === ss.rot) return ss;
-       const [Es] = hG(ws, ss.w);
-       if (ss.cu === Es && ss.cv <= 1) return TG(ss.ctrl, cs, Gs, us, ns, hG(ws, Gs));
-       const Ks = (ss, ws) => Math.max(1, Math.min(ws, ss));
-       return TG(ss.ctrl, cs, Gs, us, ns, [Ks(ss.cu, Gs - 2), 0 === ss.cv ? 0 : Ks(ss.cv, us - 2)])
-     }
-     const tG = 11,
-       RG = 2 * tG + 1;
-     new Uint8Array(RG * RG * RG);
- 
-     function WG(ss) {
- ... (6 more removed lines; see GitHub link above)
+       let or = 0;
+       for (const Vr in rr.unlocks) {
+         var xr;
+         (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
+       }
+       return or
```

#### 65. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1440-L1482` → after: `L1742-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1742-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1742-L1783) · [Before (L1440-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1440-L1482)

```diff
-       return ss.cv * ss.d * ss.w + ss.cu
-     }
- 
-     function pG(ss, ws) {
-       const Gs = ws % ss.w,
-         us = Math.floor(ws / ss.w) % ss.d;
-       return [Gs, Math.floor(ws / (ss.w * ss.d)), us]
-     }
- 
-     function vG(ss, ws) {
-       const [Gs, us, ns] = pG(ss, ws), cs = VG(ss), Es = BG(ss.rot), Ks = HG(ss.rot);
-       return [cs[0] + Ks[0] * Gs - Es[0] * ns, cs[1] + us, cs[2] + Ks[2] * Gs - Es[2] * ns]
-     }
- 
-     function YG(ss, ws) {
-       const Gs = VG(ss),
- ... (27 more removed lines; see GitHub link above)
+       const {
+         creatorSet: Wr
+       } = rr, or = [];
+       if (Wr) {
+         const {
+           scope: Vr,
+           name: Zr
+         } = Wr.game, dr = Wr.achievements.map((Wr => {
+           const or = (0, mr.f)(Vr, Wr.id),
+             xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
+             Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
+           return {
+             key: or,
+             scope: Vr,
+             id: Wr.id,
+             title: Wr.title,
+ ... (26 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1486-L1487` → after: `L1787-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1787-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1787-L1793) · [Before (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1486-L1487)

```diff
-       const Gs = gG(ws);
-       return "reactor" === ss && Gs === jG ? qG : Gs
+       const or = (0, mr.k)(Wr);
+       if (!or || !(0, mr.j)(or.scope)) return null;
+       const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
+       return Zr ? {
+         ...Zr,
+         gameName: xr.name
+       } : null
```

#### 67. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1490-L1492` → after: `L1807-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1807-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1807-L1835) · [Before (L1490-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1490-L1492)

```diff
-     function AG(ss, ws, Gs) {
-       const us = "ctrl" === ws ? gG(Gs) : XG(ss, Gs);
-       return ("reactor" === ss ? QG : MG)[ws].includes(us) ? "ok" : "Air" === us ? "missing" : IG(ss, Gs) ? "wrong" : "blocked"
+     function Rr() {
+       const {
+         userContext: rr,
+         isUserContextUpdating: Wr
+       } = (0, Vr.d)(), [or, Rr] = (0, mr.useState)(null);
+       return (0, mr.useEffect)((() => {
+         if (Wr) return;
+         let or = !0;
+         return Rr(null),
+           function(rr, Wr) {
+             var or;
+             if ((null === (or = dr) || void 0 === or ? void 0 : or.userContext) === rr && Wr - dr.requestedAtMs < Zr) return dr.response;
+             const mr = xr.e.makeSocialApiRequest("/social/get-friends-achievements", rr, {}),
+               Vr = {
+                 userContext: rr,
+                 response: mr,
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1496-L1499` → after: `L1840-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1840-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1840-L1844) · [Before (L1496-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1496-L1499)

```diff
-       return "battery" === ss ? oG : "inside" === ws ? null : function(ss, ws) {
-         if ("inside" === ws || "ctrl" === ws || "battery" === ss) return null;
-         return "edge" === ws ? qG : kG
-       }(ss, ws)
+       if (gr) return gr(Wr);
+       const or = {
+         achKey: Wr
+       };
+       return xr.e.makeSocialApiRequest("/social/get-achievement-friends", rr, or).then((rr => rr.achFriends))
```

#### 69. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1502-L1520` → after: `L1860-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1860-L1861) · [Before (L1502-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1502-L1520)

```diff
-         LASER_DRAW: 5e3,
-         FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
-         NOVA_FOCUS: 48e4,
-         NOVA_SA: 16,
-         NOVA_GD: 4,
-         SA_CAP: 128,
-         GD_CAP: 32,
-         OUT_CAP: 16,
-         MIN_SPOTS: 2,
-         LASER_D: 3,
-         RESERVE_MIN: 8e3,
-         RESERVE_CAP_SHARE: .5,
-         SHORT_BACKOFF_MS: 5e3,
-         BEAM_OFF_MS: 7e3,
-         HIT_MS: 250,
-         HIT_HP: 10,
- ... (3 more removed lines; see GitHub link above)
+         saveShowcase: dr.c,
+         claim: Zr.b
```

#### 70. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1522-L1570` → after: `L1863-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1863-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1863-L1865) · [Before (L1522-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1522-L1570)

```diff
-       su = "Collider",
-       wu = "Laser",
-       Gu = "Star Alloy",
-       uu = "Glow Dust",
-       nu = [su, "_Collider Focus"];
- 
-     function cu(ss) {
-       return nu.indexOf(gG(ss))
-     }
- 
-     function Eu(ss) {
-       return gG(ss) === wu
-     }
- 
-     function Ju(ss) {
-       return [
- ... (33 more removed lines; see GitHub link above)
+       Xr = {
+         achAll: !0
+       };
```

#### 71. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1573-L16604` → after: `L1868-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1868-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1868-L1872) · [Before (L1573-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L1573-L16604)

```diff
-       return function(ss, ws, Gs, us) {
-         return [0, 1, 2, 3].map((ns => {
-           for (let cs = 1; cs <= iG.LASER_D; cs++) {
-             const Es = ju(ss, ns, cs);
-             if (ou([Es[0], Es[2]], ws, Gs) || !us(Es)) return !1
-           }
-           return !0
-         }))
-       }(Ju(ss)[1], ws.spawnXZ, ws.coreXZ, (ss => ss[1] >= cG.s && ss[1] < cG.s + cG.v && ss[0] >= ws.minXZ[0] && ss[0] <= ws.maxXZ[0] && ss[2] >= ws.minXZ[1] && ss[2] <= ws.maxXZ[1]))
-     }
-     const Uu = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];
- 
-     function Pu(ss) {
-       return Math.max(48 + 16 * ss, Ms(ss).machineAllowance)
-     }
-     const xu = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];
- ... (15016 more removed lines; see GitHub link above)
+       const [or, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(rr);
+       (0, mr.useEffect)((() => {
+         dr.current = rr
+       }), [rr]);
+       const gr = (0, mr.useMemo)((() => {
```

#### 72. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L16606-L16658` → after: `L1874-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1874-L1878) · [Before (L16606-L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L16606-L16658)

```diff
-         this.api = ss, this.project = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.projectWorldPosToScreenPos) && void 0 !== Gs ? Gs : null, this.queued || this.SP || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
-         this.SP = !0;
-         for (const ss of this.moved.keys()) ss.style.transform = "";
-         this.moved.clear();
-         for (const ss of this.sideLabels.keys()) ss.style.transform = "";
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.ZC)
-       }
-       clear() {
-         for (const cs of this.moved.keys()) cs.isConnected || this.moved.delete(cs);
-         for (const cs of this.sideLabels.keys()) cs.isConnected || this.sideLabels.delete(cs);
-         if (0 === this.arrows.length) return;
-         const ss = performance.now(),
-           ws = ss - this.refreshedAt > 1e3;
-         ws && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
- ... (37 more removed lines; see GitHub link above)
+         if (null === rr || void 0 === rr || !rr.achView || !rr.achAll) return null;
+         const mr = (null === or || void 0 === or ? void 0 : or.over) === rr ? or : null,
+           Zr = null === (Wr = rr.achOwnClaimable) || void 0 === Wr ? void 0 : Wr.filter((rr => !(null !== mr && void 0 !== mr && mr.claimed.includes(rr))));
+         let dr;
+         if (Zr && rr.achOwnAll) dr = function(rr, Wr, or) {
```

#### 73. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L16660-L16832` → after: `L1880-L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1880-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1880-L1906) · [Before (L16660-L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L16660-L16832)

```diff
-           this.barsStale = !1;
-           const ws = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
-           this.bars = ws && ws.width > 0 && ws.height > 0 ? {
-             left: ws.left,
-             top: ws.top,
-             right: ws.right,
-             bottom: ws.bottom
-           } : null
-         }
-         return this.bars
-       }
-       toastBox(ss) {
-         var ws;
-         const Gs = null !== (ws = this.toasts[0]) && void 0 !== ws ? ws : null;
-         if (Gs !== this.toastEl || ss && Gs) {
-           this.toastEl = Gs;
- ... (157 more removed lines; see GitHub link above)
+           const xr = {
+             ...Wr.achClaims
+           };
+           for (const Vr of Object.keys(Wr.achUnlocks)) Object.hasOwn(xr, Vr) || or.includes(Vr) || (xr[Vr] = 0);
+           return (0, Vr.e)({
+             hasRecord: (null !== (mr = rr.achView.achXp) && void 0 !== mr ? mr : 0) > 0 || Object.keys(Wr.achUnlocks).length > 0,
+             releasedScopes: rr.achReleasedScopes,
+             scopes: [],
+             rewardScopes: [],
+             unlocks: Wr.achUnlocks,
+             claims: xr,
+             counters: Wr.achCounters,
+             showcase: rr.achView.achShowcase,
+             creatorGames: [],
+             creatorSet: null,
+             companions: {}
+ ... (11 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L16834-L17038` → after: `L1908-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1908-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1908-L1911) · [Before (L16834-L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L16834-L17038)

```diff
-               stepsAway: us - ss
-             })
-         }
-         return Gs
-       }(ss, ws)))
-     }
- 
-     function ek() {
-       return (0, gn.y)(Oc(Object.keys(ys), rc)), () => {
-         (0, gn.y)([])
-       }
-     }
- 
-     function Bk(ss, ws, Gs) {
-       var us, ns;
-       const cs = ss.getTargetedBlock();
- ... (189 more removed lines; see GitHub link above)
+               hasRecord: rr.xp > 0 || Object.keys(rr.unlocks).length > 0,
+               claims: or,
+               unclaimed: Wr,
+               claimable: mr
```

#### 75. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17040-L17080` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1913) · [Before (L17040-L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17040-L17080)

```diff
-           }(Qs, Ts, ws) : bw.line(ss, ws),
-           version: () => bw.version() + Ts.version()
-         }, (ss => lP(Ws.all(), ss, (ss => bP(Qs, ss)))), (() => Ds.get().tier)),
-         Zw = new Kx,
-         Uw = new Gk,
-         xw = new Kk,
-         qw = Kk.blade(),
-         kw = new kk,
-         Qw = new IU,
-         Mw = new mk,
-         Cw = new Uk,
-         mw = new Zk;
-       let gw = -1 / 0,
-         rw = -1 / 0,
-         Dw = -1 / 0;
-       const Fw = () => {
- ... (25 more removed lines; see GitHub link above)
+           }(Wr, Zr) : Wr
```

#### 76. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17082-L17253` → after: `L1915-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1915-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1915-L1931) · [Before (L17082-L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17082-L17253)

```diff
-         "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ls(), Ks.set(ss), null === ss && zs.release()
-       }
- 
-       function Iw() {
-         (0, En.p)(), Ow(null)
-       }
-       let ew = new Set,
-         Bw = !1;
-       const Hw = {
-         onCreate: ss => {
-           Qs = ss, Qs.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const ws of lw) {
- ... (156 more removed lines; see GitHub link above)
+         return null !== mr && void 0 !== mr && mr.showcase ? {
+           ...dr,
+           showcase: mr.showcase
+         } : dr
+       }), [rr, or]);
+       if (!Wr) return {
+         snapshot: gr,
+         saveShowcase: null,
+         claims: null
+       };
+       const Xr = rr => {
+           const Wr = dr.current;
+           Wr && Zr((or => rr((null === or || void 0 === or ? void 0 : or.over) === Wr ? or : {
+             over: Wr,
+             showcase: null,
+             claimed: []
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17255-L17265` → after: `L1933-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1933-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1933-L1939) · [Before (L17255-L17265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17255-L17265)

```diff
-         onAfterRender: (ss, ws) => {
-           var Gs, us, ns;
-           try {
-             ks.onAfterRender(ws)
-           } catch (os) {
-             console.error("Error drawing BAF2 belt items", os)
-           }
-           try {
-             kw.onAfterRender(Qs, cs)
-           } catch (os) {
-             console.error("Error drawing BAF2 jet flames", os)
+         nr = async rr => {
+           if (rr.length > 0) {
+             const or = await Wr.claim(rr);
+             Xr((rr => ({
+               ...rr,
+               claimed: [...rr.claimed, ...or]
+             })))
```

#### 78. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17267-L17318` → after: `L1941-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1941-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1941-L1949) · [Before (L17267-L17318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17267-L17318)

```diff
-           Bw || (Bw = !0, Ms.send("baf2ClientReady", null));
-           const Es = Qs.getPositionView(cs);
-           xs.onAfterRender(ws, Es, Ps), Ts.onAfterRender(ws, Es, Ps, qs), Zs.run(Ps), Zw.onAfterRender(Qs, Es), Uw.onAfterRender(Qs, Es), hs.onAfterRender(Qs, Es), Vs.onAfterRender(Qs, Es), Ls.onAfterRender(Qs, cs, Es), As.onAfterRender(Qs, cs, Es), ww.onAfterRender(Qs, cs), Gw.o … [truncated]
-           const bs = Qs.getTargetedBlock();
-           ow.onAfterRender(Qs, cs, null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.nGs) && void 0 !== Gs ? Gs : 0, null !== (us = null === bs || void 0 === bs ? void 0 : bs.position) && void 0 !== us ? us : null), Mw.onAfterRender(Qs, ws), es.onMining(function(ss, ws) {
-             var Gs, us;
-             const ns = ss.getMiningBlock();
-             if (!ns) return null;
-             const cs = (0, Os.e)(ss.getBlockId(ns[0], ns[1], ns[2])),
-               Es = null !== (Gs = null === (us = ss.Lcs(ws)) || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null,
-               Ks = ss.getItemStat(ws, cs.split("|")[0], "harvestLevel");
-             return {
-               block: cs,
-               x: ns[0],
-               y: ns[1],
-               z: ns[2],
- ... (36 more removed lines; see GitHub link above)
+         };
+       return {
+         snapshot: gr,
+         saveShowcase: async rr => {
+           const or = await Wr.saveShowcase(rr);
+           Xr((rr => ({
+             ...rr,
+             showcase: or
+           })))
```

#### 79. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17320-L17503` → after: `L1951-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1951-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1951-L1953) · [Before (L17320-L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17320-L17503)

```diff
-         onReceivedMessageFromServer: (ss, ws) => {
-           if ("baf2MachineStatus" === ss) {
-             var Gs, us, ns, os, Zs, Us, Ps, qs, ls, Cs, ms, rs, Fs, Os, Is, es;
-             const ss = ws,
-               cs = ss.baf2MachineTaught;
-             Es.set(ss.baf2MachinePos, {
-               status: ss.baf2MachineStatus,
-               power: null !== (Gs = ss.baf2MachinePower) && void 0 !== Gs ? Gs : null,
-               opLeftMs: null !== (us = ss.baf2MachineOpLeftMs) && void 0 !== us ? us : null,
-               dug: ss.baf2MachineYield ? {
-                 item: ss.baf2MachineYield,
-                 name: gs([ss.baf2MachineYield])[ss.baf2MachineYield]
-               } : null,
-               powerCap: null !== (ns = ss.baf2MachinePowerCap) && void 0 !== ns ? ns : null,
-               powerRates: null !== (os = ss.baf2MachinePowerRates) && void 0 !== os ? os : null,
-               coupled: !0 === ss.baf2MachineCoupled,
- ... (168 more removed lines; see GitHub link above)
+         claims: {
+           claim: nr,
+           claimAll: () => {
```

#### 80. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17505-L17512` → after: `L1955-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1955-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/314.js#L1955-L1956) · [Before (L17505-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/314.js#L17505-L17512)

```diff
-             const ss = ws;
-             ss.baf2TransferOn ? (Ow({
-               kind: "transfer",
-               transfer: ss,
-               arrivedAtMs: Date.now()
-             }), (0, En.I)()) : "transfer" === (null === (ww = Ks.get()) || void 0 === ww ? void 0 : ww.kind) && (0, En.p)()
-           } else "baf2IslandLeft" === ss ? (zs.dropHeld(), null !== Ks.get() && Iw(), "inventory" === Jn.e.get("openInGameMenuName") && (0, Kn.c)()) : "baf2Arc" === ss ? xw.Ek(Qs, ws) : "baf2Blade" === ss ? qw.onBlade(Qs, ws) : "baf2JetFlame" === ss ? kw.Ek(Qs, ws) : "baf2GearPow … [truncated]
-           var Ew, Jw, jw, bw, ow
+             return nr(null !== (rr = null === gr || void 0 === gr ? void 0 : gr.claimable) && void 0 !== rr ? rr : [])
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L675` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/315.js#L4-L675)

```diff
-   57493: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs
-     });
-     var us = Gs(44614),
-       ns = Gs(57497);
-     class cs {
-       constructor(ss, ws) {
-         let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = Gs, this.qbs = [], this._maxBlockCapacity = ws || 64, this._selectionContent = new us.c(1024), this._creationFunc = ss
-       }
-       update(ss, ws, Gs) {
-         ns.e._CreateBlocks(ss, ws, Gs, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       xJs(ss) {
-         for (let ws = 0; ws < this.blocks.length; ws++) {
- ... (656 more removed lines; see GitHub link above)
+   42446: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       BloxdInformation: () => Er
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L677-L899` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/315.js#L8-L39) · [Before (L677-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/315.js#L677-L899)

```diff
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
-       Es = Gs(44772),
-       Ks = Gs(57455),
-       bs = Gs(44736),
-       os = Gs(41135);
-     let Zs = (() => {
-         var ss;
-         let ws, Gs, bs, os, Zs, Us, Ps, xs, qs = Ks.d,
-           ks = [],
-           Qs = [],
-           Ms = [],
-           ls = [],
-           Cs = [],
-           ms = [],
- ... (207 more removed lines; see GitHub link above)
+     var mr = or(1329),
+       xr = or(68),
+       Vr = or(103),
+       Zr = or(1733),
+       dr = or(773),
+       Rr = or(1644),
+       gr = or(1425);
+     const Xr = (0, xr.lazy)((() => Promise.all([or.e(158), or.e(681)]).then((() => or(8748))))),
+       nr = (0, xr.lazy)((() => or.e(161).then((() => or(8771)))));
+ 
+     function Sr() {
+       return (0, gr.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, gr.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L901-L2423` → after: `L41-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L41-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/315.js#L41-L79) · [Before (L901-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/315.js#L901-L2423)

```diff
-         })(), ss
-       })(),
-       Us = !1;
-     Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_1", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.DirectionalLight", Zs))
-   },
-   42765: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns,
-       f: () => cs,
-       j: () => Es,
-       n: () => Ks
-     });
-     var us = Gs(41193);
-     class ns {
-       constructor(ss, ws, Gs) {
-         this.gradient = ss, this.color1 = ws, this.color2 = Gs
- ... (1507 more removed lines; see GitHub link above)
+         }), (0, gr.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, gr.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, gr.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L2898-L4221` → after: `L83-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L83-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/315.js#L83-L121) · [Before (L2898-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/315.js#L2898-L4221)

```diff
-     function Ew(ss, ws) {
-       us.n.GetCurrentGradient(ws._ratio, ws._velocityGradients, ((ws, Gs, us) => {
-         ws !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = Gs.getFactor(), ss._properties.currentVelocityGradient = ws), ss._properties.directionScale *= (0, xs.Lerp)(ss._propertie … [truncated]
-       }))
-     }
- 
-     function Jw(ss, ws) {
-       us.n.GetCurrentGradient(ws._ratio, ws._limitVelocityGradients, ((Gs, us, ns) => {
-         Gs !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = us.getFactor(), ss._properties.currentLimitVelocityGradient = Gs);
-         const cs = (0, xs.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, ns);
-         ss.direction.length() > cs && ss.direction.scaleInPlace(ws.limitVelocityDamping)
-       }))
-     }
- 
-     function Kw(ss) {
-       ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
- ... (1308 more removed lines; see GitHub link above)
+     function Er() {
+       const {
+         t: rr
+       } = (0, mr.v)(), [Wr, or] = (0, xr.useState)("partnersAndCredits"), Er = {
+         partnersAndCredits: {
+           title: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits"),
+           content: (0, gr.jsxs)(gr.Fragment, {
+             children: [(0, gr.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits")
+             }), Vr.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: rr("homePage:bloxdIngameRules"),
+           content: (0, gr.jsxs)(gr.Fragment, {
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4223-L4267` → after: `L123-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L123-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/315.js#L123-L151) · [Before (L4223-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/315.js#L4223-L4267)

```diff
-         const Es = this.serialize(Gs),
-           Ks = !1 === Gs && this.particleTexture ? this.particleTexture.clone() : null;
-         Ks && (Es.textureName = void 0);
-         const bs = Nw.Parse(Es, this._scene || this._engine, this._rootUrl);
-         return bs.name = ss, bs.customShader = ns, bs._customWrappers = us, Ks && (bs.particleTexture = Ks), void 0 === ws && (ws = this.emitter), this.noiseTexture && (bs.noiseTexture = this.noiseTexture.clone()), bs.emitter = ws, this.preventAutoStart || bs.start(), bs
-       }
-     }
-     Nw.BILLBOARDMODE_Y = 2, Nw.BILLBOARDMODE_ALL = 7, Nw.BILLBOARDMODE_STRETCHED = 8, Nw.BILLBOARDMODE_STRETCHED_LOCAL = 9;
-     let Xw = !1;
-     Xw || (Xw = !0, tw._ParseParticleSystem = Nw.Parse)
-   },
-   57531: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       SkyMaterial: () => Cs,
-       _MaxColorValueForRenderTarget: () => ls
-     });
- ... (29 more removed lines; see GitHub link above)
+       };
+       return (0, gr.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, gr.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(Er).map((mr => (0, gr.jsx)(Zr.cb, {
+             active: Wr === mr,
+             onClick: () => {
+               or(mr)
+             },
+             children: rr(Er[mr].title)
+           }, mr))), Vr.featureFlags.usePartnerLinks && (0, gr.jsx)(gr.Fragment, {
+             children: (0, gr.jsxs)(Zr.cb, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/316.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/316.js#L4-L8)

```diff
-   45530: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Es,
-       e: () => Zs,
-       i: () => os
+   42450: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       blankPhotoCode: () => Rr,
+       reportBlankPhoto: () => gr
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L27` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/316.js#L9-L16) · [Before (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/316.js#L10-L27)

```diff
-     var us, ns = Gs(41124),
-       cs = Gs(41092);
-     ! function(ss) {
-       ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
-     }(us || (us = {}));
-     class Es {
-       static Interpolate(ss, ws, Gs, us, ns) {
-         if (0 === ss) return 0;
-         const cs = 1 - 3 * us + 3 * ws,
-           Es = 3 * us - 6 * ws,
-           Ks = 3 * ws;
-         let bs = ss;
-         for (let os = 0; os < 5; os++) {
-           const ws = bs * bs;
-           bs -= (cs * (ws * bs) + Es * ws + Ks * bs - ss) * (1 / (3 * cs * ws + 2 * Es * bs + Ks)), bs = Math.min(1, Math.max(0, bs))
-         }
- ... (2 more removed lines; see GitHub link above)
+     var mr = or(2136),
+       xr = or(1443),
+       Vr = or(103),
+       Zr = or(917),
+       dr = or(6194);
+ 
+     function Rr(rr, Wr, or, mr, xr) {
+       return `${rr}-${Wr}-${null===or?"noloss":or>=mr?"loss_photo":`loss_${(0,dr.h)(mr-or)}`}-${xr}`
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L29-L58` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/316.js#L18-L24) · [Before (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/316.js#L29-L58)

```diff
-     class Ks {
-       constructor(ss) {
-         this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
-       }
-       degrees() {
-         return 180 * this._radians / Math.PI
-       }
-       radians() {
-         return this._radians
-       }
-       static BetweenTwoPoints(ss, ws) {
-         const Gs = ws.subtract(ss),
-           us = Math.atan2(Gs.y, Gs.x);
-         return new Ks(us)
-       }
-       static BetweenTwoVectors(ss, ws) {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function gr(rr, Wr, or, dr) {
+       var gr, Xr;
+       const nr = (0, Vr.getOperatingSystem)(),
+         Sr = "ios" === nr ? `ios_${(0,Zr.e)()}` : nr,
+         Er = Rr(null !== (gr = null === (Xr = (0, xr.Y)().gameRender()) || void 0 === Xr ? void 0 : Xr.renderer) && void 0 !== gr ? gr : "unknown", Sr, dr, or, Wr);
+       (0, mr.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${rr} times on ${(0,Vr.getBrowserName)()}, then ${Wr}`), Er)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L70` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L4-L70)

```diff
-   42842: (ss, ws, Gs) => {
-     var us = {
-       "./cape_cow_cream.png": 30504,
-       "./cape_cow_normal.png": 30509,
-       "./cape_creator_level1.png": 30518,
-       "./cape_creator_level2.png": 30525,
-       "./cape_creator_level3.png": 30534,
-       "./cape_gift.png": 30537,
-       "./cape_none.png": 30545,
-       "./cape_pig.png": 30550,
-       "./cape_sheep.png": 30555,
-       "./cape_super.png": 30564,
-       "./cape_super_inverted.png": 30568,
-       "./cape_youtuber.png": 30573
-     };
- 
- ... (51 more removed lines; see GitHub link above)
+   42463: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       LobbyManageView: () => pW
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L72-L310` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L8-L14) · [Before (L72-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L72-L310)

```diff
-     const us = 130,
-       ns = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (223 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1776),
+       Vr = or(40804),
+       Zr = or(3967),
+       dr = or(3971),
+       Rr = or(3951),
+       gr = or(40329);
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L312-L322` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L16-L27) · [Before (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L312-L322)

```diff
-     function bs(ss, ws) {
-       return ss.bobAmplitude * Math.sin(2 * Math.PI * ss.bobHz * ws)
-     }
- 
-     function os(ss, ws) {
-       let Gs = cs.e;
-       for (const Ks of Es) {
-         const Es = ss[Ks];
-         if (void 0 === Es) continue;
-         const bs = (0, us.b)(cs.c[Ks], Es);
-         void 0 !== bs && bs > Gs && !Zs((0, us.b)(ns.h[Ks], Es), ws) && (Gs = bs)
+     function Xr() {
+       const [rr, Wr] = (0, mr.useState)(new Map);
+       return {
+         get: Wr => rr.get(Wr),
+         hold: (0, mr.useCallback)(((rr, or, mr) => {
+           Wr((Wr => new Map(Wr).set(rr, or))), mr.then((() => {
+             Wr((Wr => {
+               const or = new Map(Wr);
+               return or.delete(rr), or
+             }))
+           }))
+         }), [])
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L327-L333` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L47-L52) · [Before (L327-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L327-L333)

```diff
-     function Zs(ss, ws) {
-       var Gs;
-       const us = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== Gs ? Gs : [];
-       return us.length > 0 && us.every((ss => {
-         var Gs, us;
-         return null !== (Gs = null === (us = ss.hideOnArmourPartsEquip) || void 0 === us ? void 0 : us.some(ws)) && void 0 !== Gs && Gs
-       }))
+     function Ar(rr, Wr, or) {
+       return Wr.map((Wr => {
+         if ("string" === typeof Wr) return Wr;
+         const mr = "str" in Wr ? Wr.str : Wr;
+         return "string" === typeof mr ? mr : "entityName" in mr ? mr.entityName : "translationKey" in mr ? rr(mr.translationKey, (0, Er.n)(mr.params, or)) : ""
+       })).join("")
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L337-L478` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L56-L58) · [Before (L337-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L337-L478)

```diff
-       const [cs, Es, Ks] = Gs;
-       ss[0] = ws[0] + cs * ns + Ks * us, ss[1] = ws[1] + Es, ss[2] = ws[2] - cs * us + Ks * ns
-     }
-   },
-   42909: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Es
-     });
-     var us = Gs(431),
-       ns = Gs.n(us);
-     const cs = [0, 0, 0];
- 
-     function Es(ss, ws, Gs, us, Es, Ks) {
-       const bs = us ? ss.cameraRotationOffset : ns().ZERO;
-       ns().set(cs, Es[0], Es[1], 0), ns().zq(cs, cs, ns().ZERO, ss.ro + ss.Tq[2] + bs[2]), ns().yq(cs, cs, ns().ZERO, Gs + ss.Tq[0] + bs[0]), ns().Fq(cs, cs, ns().ZERO, ws + ss.Tq[1] + bs[1]), ns().add(Ks, Ks, cs)
-     }
- ... (126 more removed lines; see GitHub link above)
+       return xr - mr < 6e4 ? rr(`${or}JustNow`) : rr(or, {
+         time: (0, Cr.hb)((0, Er.l)(Wr, or), mr, xr)
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L482-L486` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L65-L75) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L482-L486)

```diff
-       (0, Qs.d)((() => {
-         ys(ss) ? (0, cs.n)().load().catch((ss => {
-           console.warn("Failed to prefetch the Lite renderer.", ss)
-         })) : Fs(ss)
-       }))
+       let {
+         status: Wr
+       } = rr;
+       return (0, kr.jsx)("span", {
+         className: Sr()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !Wr.ok
+         }),
+         children: (0, kr.jsx)(wr.d, {
+           text: Wr.text
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L499-L500` → after: `L79-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L79-L115) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L499-L500)

```diff
-       var ws;
-       return null !== (ws = ss.parentElement) && void 0 !== ws ? ws : ss
+       let {
+         names: Wr,
+         cap: or,
+         filterFrom: xr,
+         moreLabel: Vr,
+         reveal: Zr = null,
+         renderRow: dr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, Er.v)(), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(""), Nr = gr || null !== Zr && Wr.indexOf(Zr) >= or, zr = (Nr || Wr.length <= or) && null !== xr && Wr.length > xr, Dr = nr.trim().toLowerCase();
+       let pr = Nr ? Wr : Wr.slice(0, or);
+       return zr && "" !== Dr && (pr = pr.filter((rr => rr.toLowerCase().includes(Dr)))), (0, kr.jsxs)(kr.Fragment, {
+         children: [zr && (0, kr.jsx)(Or.e, {
+           className: "LobbyManageFilter",
+           placeholderText: Rr("lobbyManage:findName"),
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L518-L519` → after: `L119-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L119-L165) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L518-L519)

```diff
-       let ws = 0;
-       return ss > 5 && (ws = .12 * Math.min(ss - 5, 15), ss > 20 && (ws += .01 * (ss - 20))), 1.4 + ws
+       let {
+         value: Wr,
+         placeholder: or,
+         ariaLabel: xr,
+         maxLength: Vr,
+         wide: Zr = !1,
+         onSave: dr
+       } = rr;
+       const Rr = (0, mr.useRef)(null),
+         [gr, Xr] = (0, mr.useState)(0),
+         nr = (0, mr.useRef)(!0),
+         Er = (0, mr.useRef)(null),
+         Br = (0, mr.useRef)({
+           value: Wr,
+           onSave: dr
+         });
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L521-L539` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L167-L173) · [Before (L521-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L521-L539)

```diff
-   },
-   42900: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       A: () => ks,
-       c: () => Ks,
-       e: () => bs,
-       i: () => Es,
-       m: () => Qs,
-       q: () => qs,
-       r: () => os,
-       v: () => Us,
-       x: () => Zs
-     });
-     var us = Gs(41090),
-       ns = Gs(41331),
-       cs = Gs(42909);
- ... (3 more removed lines; see GitHub link above)
+     const Gr = ["mod", "coOwner"],
+       tr = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L542-L550` → after: `L176-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L176-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L176-L383) · [Before (L542-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L542-L550)

```diff
-       return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
-     }
- 
-     function Zs(ss, ws) {
-       return null !== ss && void 0 !== ss ? ss : ws
-     }
- 
-     function Us(ss, ws, Gs) {
-       return ws && !Gs ? Math.max(1, ss / bs) : 1
+       var Wr, or, Vr;
+       let {
+         name: Zr,
+         place: dr,
+         openedIn: Rr,
+         isYou: gr,
+         manage: nr,
+         hiddenNames: Sr,
+         zIndex: Nr
+       } = rr;
+       const {
+         t: Ur,
+         selectedLanguage: zr
+       } = (0, Er.v)(), [Dr, pr] = (0, mr.useState)(null), {
+         state: Cr
+       } = nr, wr = `player:${Zr}`, Or = (0, Lr.j)(dr, null !== Cr.gamemodes), cr = nr.statusOf(wr), br = nr.isPending(wr), er = Xr(), Ir = Date.now(), vr = rr => {
+ ... (192 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L556-L612` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L387-L392) · [Before (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L556-L612)

```diff
-       const ws = ss.camera,
-         Gs = Math.min(ws.nws, ws.Pws),
-         us = 0 !== Gs ? ws.lws() : ss.JF.Gws(ws.sws).Cws,
-         ns = Gs * ss.bloxd.gws(ss.FY),
-         Es = ws.Bws();
-       for (let cs = 0; cs < 3; cs++) xs[cs] = us[cs] - Es[cs] * ns;
-       return (0, cs.d)(ws, ws.heading, ws.pitch, 0 !== Gs, ss.Vo.Vws().Lws, xs), xs
-     }
- 
-     function ks(ss, ws, Gs, ns) {
-       const cs = ss.JF.Jcs(Gs),
-         Es = cs.offset;
-       Es[0] = Es[1] = Es[2] = 0;
-       const Ks = ss.JF.Jcs(ws);
-       if (ns || !Ks || !cs.mesh.isEnabled() || !cs.mesh.isVisible) return 1;
-       const bs = ss.JF.Gws(Gs).Cws,
- ... (41 more removed lines; see GitHub link above)
+       var Wr, or, xr, Vr;
+       let {
+         manage: Zr,
+         focusRequest: dr,
+         onFocused: Rr
+       } = rr;
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L614-L617` → after: `L394-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L394-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L394-L509) · [Before (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L614-L617)

```diff
-         mesh: Gs,
-         offset: us
-       } = ss.JF.Jcs(ws), cs = ss.JF.Gws(ws).Cws, Es = cs[0] + us[0], Ks = cs[1] + us[1], bs = cs[2] + us[2];
-       (0, ns.o)(Gs, Es, Ks, bs)
+         t: gr
+       } = (0, Er.v)(), Xr = (0, pr.j)("players"), nr = (0, pr.j)("hiddenPlayerNames"), Sr = (0, mr.useRef)(null), {
+         state: Nr
+       } = Zr, zr = null === Xr.localId ? null : null !== (Wr = null === (or = Xr.byId[Xr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, [Dr] = (0, mr.useState)((() => (0, Lr.u)(Nr, zr))), lr = (0, Lr.n)(Dr, Nr, zr), [Qr, Fr] = (0, mr.useState)(!1), a … [truncated]
+       (0, mr.useEffect)((() => {
+         var rr, Wr;
+         if (null === dr) return;
+         const or = null === (rr = Sr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-lobby-manage-row="${CSS.escape(dr.name)}"]`);
+         null === or || void 0 === or || or.scrollIntoView({
+           block: "center"
+         }), null === or || void 0 === or || null === (Wr = or.querySelector(".ProfilePreview")) || void 0 === Wr || Wr.focus({
+           preventScroll: !0
+         }), Rr(dr.seq)
+       }), [null === dr || void 0 === dr ? void 0 : dr.seq]);
+       const Ar = rr => (Wr, or) => (0, kr.jsx)(er, {
+         name: Wr,
+ ... (100 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L619-L628` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L511-L519) · [Before (L619-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L619-L628)

```diff
-   },
-   42840: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ps
-     });
-     var us = Gs(41199),
-       ns = Gs(41302),
-       cs = Gs(41289),
-       Es = Gs(41210),
-       Ks = Gs(41203);
+     var vr = or(6364),
+       Mr = or(1928),
+       Jr = or(40553),
+       qr = or(40574),
+       Hr = or(40566),
+       ur = or(40559),
+       Tr = or(2694),
+       Yr = or(40589),
+       sr = or(40593);
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L631-L648` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L522-L524) · [Before (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L631-L648)

```diff
-       return `\n\t\t\t\t${(0,Ks.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ks.I)(ss, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ks.I)(ss, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, Ks.p)(ss, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
-     }
- 
-     function os(ss, ws) {
-       let Gs = (0, Ks.Gb)(ss, "skele" + (ws - 1));
-       for (let ns = ws - 2; ns >= 0; ns--) Gs = (0, Ks.sb)(ss, `boneIdx == ${ns}`, (0, Ks.Gb)(ss, `skele${ns}`), Gs);
- ... (2 more removed lines; see GitHub link above)
+       const Wr = new Set;
+       for (const or of rr) Wr.add(or.toLowerCase());
+       return Wr
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L652-L659` → after: `L528-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L528-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L528-L558) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L652-L659)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ks.p)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
-     }
-     const Us = {
-         x: 0,
-         y: 0,
-         z: 0,
-         Zo(ss, ws) {
-           return this.x = ss[ws], this.y = ss[ws + 1], this.z = ss[ws + 2], this
+       var Wr, or;
+       let {
+         state: xr,
+         lobbyName: Vr,
+         listed: Zr,
+         isListed: dr,
+         hK: Rr,
+         mw: gr,
+         statusOf: Xr
+       } = rr;
+       const {
+         t: nr,
+         selectedLanguage: Sr
+       } = (0, Er.v)(), Br = (0, Mr.k)(), Nr = (0, pr.j)("players"), zr = null === Nr.localId ? null : null !== (Wr = null === (or = Nr.byId[Nr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, Dr = (0, mr.useMemo)((() => (0, ur.h)(Br.friends, Vr, xr.her … [truncated]
+         let {
+           refused: Wr,
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L661-L692` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L560-L577) · [Before (L661-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L661-L692)

```diff
-       },
-       Ps = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (ss, ws) => ({
-           ...(0, us.e)("CAPE"),
-           BLOXD_CAPE_BONES: `${ss}`,
-           BLOXD_CAPE_MAX_Y: (0, ns.sb)(ws)
-         }),
-         getUniforms(ss) {
-           return (0, cs.b)(function(ss) {
-             const ws = [];
-             for (let Gs = 0; Gs < ss; Gs++) ws.push({
-               name: `skele${Gs}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+       }({
+         refused: xr.refused.map((rr => rr.name)),
+         listed: Zr,
+         here: xr.here.map((rr => rr.name)),
+         friends: Dr.flatMap((rr => "here" === rr.place ? [] : [rr.friend.name])),
+         excluded: [...null === zr ? [] : [zr], ...[...xr.here, ...xr.away].flatMap((rr => "none" === rr.role || (0, ur.k)(Zr, rr.name) ? [] : [rr.name]))]
+       }), [lr] = (0, mr.useState)(Lr), [ar, Cr] = (0, mr.useState)([]), Ar = function(rr, Wr, or) {
+         const mr = yr(or),
+           xr = yr([...or, ...rr.refused, ...rr.listed, ...rr.suggested]),
+           Vr = or => [...rr[or].filter((rr => !mr.has(rr.toLowerCase()))), ...Wr[or].filter((rr => {
+             const Wr = rr.toLowerCase();
+             return !xr.has(Wr) && (xr.add(Wr), !0)
+           }))];
+         return {
+           added: [...or],
+           refused: Vr("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L694-L866` → after: `L579-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L579-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L579-L601) · [Before (L694-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L694-L866)

```diff
-       };
-     (0, Es.m)(Ps)
-   },
-   42740: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Zs,
-       g: () => Us
-     });
-     var us = Gs(41199),
-       ns = Gs(41289),
-       cs = Gs(41203),
-       Es = Gs(41210);
-     const Ks = "bloxdTextLodBias",
-       bs = [{
-         name: Ks,
-         type: "float"
- ... (157 more removed lines; see GitHub link above)
+       }(lr, Lr, ar), wr = (rr, Wr) => {
+         var or, mr;
+         const Vr = rr.toLowerCase(),
+           Zr = Kr.get(Vr),
+           gr = xr.here.find((rr => rr.name.toLowerCase() === Vr)),
+           Er = xr.refused.find((rr => rr.name.toLowerCase() === Vr)),
+           Br = null !== (or = null === Xr || void 0 === Xr ? void 0 : Xr(rr)) && void 0 !== or ? or : null;
+         let Nr = null;
+         Br ? Nr = (0, kr.jsx)(hr, {
+           status: Br
+         }) : Er ? Nr = fr(nr, Sr.code, "lobbyManage:triedToJoinAgo", Er.at, Date.now()) : Zr && gr ? Nr = nr("lobbyManage:friendHere") : Zr ? Nr = "online" === Zr.place ? nr("lobbyManage:friendOnline") : nr("lobbyManage:friend") : gr && (Nr = nr("lobbyManage:hereStatus"));
+         let Ur = null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.friend) && void 0 !== mr ? mr : (0, Fr.e)(rr, null);
+         return !Zr && null !== gr && void 0 !== gr && gr.id && (Ur = (0, Qr.g)(gr.id, gr.name).playerSocialPreview), (0, kr.jsx)(Yr.b, {
+           playerSocialPreview: Ur,
+           isFriend: void 0 !== Zr,
+           hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L868-L872` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L603-L616) · [Before (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L868-L872)

```diff
-           const us = (0, Is.o)(ss.action, es.e.get("isTouchScreen")),
-             ns = (0, Is.n)(ss.action);
-           null === us && null === ns && console.warn(`No key binding found for action: ${ss.action}`), ss = {
-             str: null !== us && void 0 !== us ? us : (0, Is.k)(ns),
-             style: ss.style
+         }, Vr)
+       }, Or = [...Ar.added, ...Ar.refused];
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, kr.jsx)(Ur.c, {
+           label: nr("worldSocial:whitelist"),
+           meta: Zr.length
+         }), (0, kr.jsx)(sr.c, {
+           label: nr("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: nr("socialBar:enterPlayerName"),
+           onSubmit: async rr => {
+             const Wr = await gr(rr);
+             return Wr.ok && Cr((Wr => [rr, ...Wr])), Wr
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L874-L906` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L618-L638) · [Before (L874-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L874-L906)

```diff
-         }
-         let Ks;
-         return Ks = "string" !== typeof ss && "str" in ss ? ss : {
-             str: ss
-           }, null !== (Gs = Ks.style) && void 0 !== Gs && Gs.fontSize ? Ks.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ks.style ? Ks.style.fontSize = `${ws}px` : Ks.style = {
-             fontSize: `${ws}px`
-           },
-           function(ss) {
-             if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
-             const ws = ns.f.get().getCurrentLanguageCode(),
-               Gs = (0, us.u)(ss.str.params, Fs.b.shown),
-               cs = (0, us.x)(ws, ss.str.translationKey, Gs);
-             if (cs.every((ss => "string" === typeof ss))) return [ss];
-             return cs.map((ws => "string" === typeof ws ? {
-               str: ws,
-               style: ss.style
- ... (17 more removed lines; see GitHub link above)
+         }), Or.length > 0 && (0, kr.jsx)("div", {
+           className: "PlayerRows",
+           children: Or.map(((rr, Wr) => wr(rr, Or.length - Wr)))
+         }), (0, kr.jsx)(cr, {
+           names: Ar.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: nr("lobbyManage:allOnWhitelist", {
+             count: Ar.listed.length
+           }),
+           renderRow: wr
+         }), (0, kr.jsx)(cr, {
+           names: Ar.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: nr("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L910` → after: `L642-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L642-L702) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L910)

```diff
-       return ss && void 0 !== ss.str
+       let {
+         manage: Wr,
+         listing: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Er.v)(), Vr = (rr, or) => ((0, xr.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: rr
+       }), Wr.send({
+         type: "setListing",
+         field: rr,
+         value: or
+       }, `listing:${rr}`)), Zr = rr => {
+         const or = Wr.statusOf(`listing:${rr}`);
+         return or && !or.ok && (0, kr.jsx)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L914` → after: `L706-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L706-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L706-L747) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L914)

```diff
-       return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
+       let {
+         value: Wr,
+         ariaLabel: or,
+         onSave: xr
+       } = rr;
+       const Vr = (0, mr.useRef)(null),
+         Zr = (0, mr.useRef)({
+           value: Wr,
+           onSave: xr
+         });
+       Zr.current = {
+         value: Wr,
+         onSave: xr
+       };
+       const dr = (0, mr.useRef)(null),
+         Rr = (0, mr.useRef)(!1),
+ ... (26 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L918` → after: `L751-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L751-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L751-L765) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L918)

```diff
-       return ss && "object" === typeof ss && "mainRGB" in ss
+       let {
+         manage: Wr
+       } = rr;
+       const {
+         lobbyName: or,
+         shownLobbyName: mr
+       } = (0, pr.j)("connectedGame");
+       return Wr.state.you.canSetVisibility && null !== or ? (0, kr.jsx)(oW, {
+         manage: Wr,
+         lobbyName: or,
+         worldCode: null !== mr && void 0 !== mr ? mr : or
+       }, or) : (0, kr.jsx)(mW, {
+         manage: Wr,
+         lobbyName: null !== or && void 0 !== or ? or : ""
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L922-L924` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L769) · [Before (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L922-L924)

```diff
-       var ws, Gs;
-       const us = null !== (ws = Ns(ss) ? null === (Gs = ss.style) || void 0 === Gs ? void 0 : Gs.fontSize : void 0) && void 0 !== ws ? ws : `${ps.DEFAULT_FONT_SIZE}px`;
-       return vs.text(Number(us.replace("px", "")))
+       return rr.map((rr => rr.toLowerCase())).sort().join(",")
```

#### 24. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L929-L930` → after: `L774-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L774-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L774-L911) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L929-L930)

```diff
-       const Gs = null !== (ws = Object.hasOwn(Ws.e, ss) ? Ws.e[ss] : null) && void 0 !== ws ? ws : (0, bs.c)(ss, (0, bs.j)(ss));
-       return Gs || console.warn(`Unknown rank icon "${ss}" \u2014 not in the bundled Font Awesome subset.`), Gs
+       let {
+         manage: or,
+         lobbyName: Vr,
+         worldCode: Zr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Er.v)(), {
+         settings: Rr,
+         loading: gr,
+         change: Xr,
+         retry: nr,
+         refresh: Sr
+       } = (0, Jr.f)(Vr), Br = (0, Mr.k)(), {
+         state: zr
+       } = or, Dr = (0, mr.useRef)(Rr);
+ ... (122 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L934` → after: `L915-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L915-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L915-L982) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L934)

```diff
-       return As(ss) ? "" : ww(ss)
+       var Wr;
+       let {
+         manage: or,
+         lobbyName: mr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), {
+         state: Zr
+       } = or, dr = Xr(), Rr = null !== (Wr = Zr.whitelist) && void 0 !== Wr ? Wr : [];
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, kr.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, kr.jsx)(Ur.c, {
+             label: Vr("worldSocial:whoCanJoin")
+ ... (52 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L938-L952` → after: `L1099-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1099-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1099-L1108) · [Before (L938-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L938-L952)

```diff
-       if (!Ns(ss)) return "";
-       if ("string" === typeof ss.str) return ss.str;
-       if ("translationKey" in ss.str) {
-         const ws = ns.f.get().getCurrentLanguageCode(),
-           Gs = (0, us.u)(ss.str.params, Fs.b.shown);
-         return (0, us.z)(ws, ss.str.translationKey, Gs)
-       }
-       return "entityName" in ss.str ? (0, ys.g)(ss.str.entityName, Fs.b.shown) : ""
-     }
- 
-     function Gw(ss, ws) {
-       if ((0, Ds.H)(ss) || 0 === ss.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
+       let {
+         names: Wr,
+         pending: or,
+         onAction: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), Zr = (0, mr.useRef)(null), [dr, Rr] = (0, mr.useState)(""), gr = () => {
+         const rr = dr.trim();
+         "" !== rr && (xr(rr, "add"), Zr.current && (Zr.current.value = ""), Rr(""))
```

#### 27. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L954-L975` → after: `L1110-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1110-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1110-L1148) · [Before (L954-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L954-L975)

```diff
-       let Gs = 0;
-       for (const Es of ss) {
-         const ss = Pw(Es);
-         Gs = Math.max(Gs, ss)
-       }
-       const us = Gs + ps.VERTICAL_PADDING,
-         ns = [];
-       let cs = 0;
-       cs += Ew(void 0, ss[0]);
-       for (let Es = 0; Es < ss.length; Es++) {
-         const Gs = ss[Es],
-           us = {
-             x: cs,
-             width: 0
-           };
-         cs += uw(Gs, ws), cs += Ew(Gs, ss[Es + 1]), us.width = cs - us.x, ns.push(us)
- ... (6 more removed lines; see GitHub link above)
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [Wr.map((rr => (0, kr.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, kr.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: rr
+           }), (0, kr.jsx)(Kr.g, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: Vr("lobbyManage:removeName", {
+               name: rr
+             }),
+             disabled: or,
+             onClick: () => {
+               xr(rr, "remove")
+             },
+ ... (23 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L979-L989` → after: `L1159-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1159-L1176) · [Before (L979-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L979-L989)

```diff
-       if (Xs(ss)) return Pw(ss);
-       if (As(ss)) return ss.icon === Es.o ? Ks.d + ps.HORIZONTAL_PADDING : function(ss) {
-         const ws = is(ss);
-         if (!ws) return Ys;
-         const [Gs, us] = ws.icon;
-         return Ys * (Gs / us)
-       }(ss.icon) + ps.HORIZONTAL_PADDING;
-       const Gs = ds(ss);
-       return function(ss, ws, Gs) {
-         return Gs.font = ws, Gs.measureText(ss).width
-       }(ww(ss), Gs, ws)
+       return gW.map((or => {
+         let {
+           group: mr,
+           title: xr
+         } = or;
+         const Vr = rr.filter((rr => rr.group === mr && void 0 === rr.parent)).map((or => {
+           const mr = !0 === Wr(or) ? rr.filter((rr => rr.parent === or.key)) : [];
+           return {
+             rule: or,
+             children: mr
+           }
+         }));
+         return {
+           group: mr,
+           title: xr,
+           items: Vr
+ ... (2 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L993-L1015` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1180-L1191) · [Before (L993-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L993-L1015)

```diff
-       return Ns(ss) || Xs(ss)
-     }
- 
-     function Ew(ss, ws) {
-       const Gs = nw(ss),
-         us = nw(ws);
-       return void 0 === ss && !us || !Gs && void 0 === ws ? 0 : Gs !== us ? .5 * ps.HORIZONTAL_PADDING : 0
-     }
-     let Jw;
- 
-     function Kw() {
-       return Jw ??= document.createElement("canvas").getContext("2d"), Jw
-     }
-     const jw = () => 0;
- 
-     function bw(ss, ws, Gs, us, ns) {
- ... (7 more removed lines; see GitHub link above)
+       return rr.flatMap((rr => {
+         let {
+           items: Wr
+         } = rr;
+         return Wr.flatMap((rr => {
+           let {
+             rule: Wr,
+             children: or
+           } = rr;
+           return [Wr, ...or]
+         }))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1018-L1035` → after: `L1194-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1194-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1194-L1262) · [Before (L1018-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1018-L1035)

```diff
-     function ow(ss, ws, Gs, us, ns, bs) {
-       var xs;
-       let qs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : jw;
-       if (Xs(ss)) {
-         const us = Pw(ss);
-         return function(ss, ws, Gs, us, ns) {
-           var Es;
-           let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jw;
-           const bs = (0, Ps.j)(ns);
-           Gs += ps.VERTICAL_PADDING / 2;
-           const xs = Ks(),
-             qs = (0, Bs.l)(ss.icon),
-             ks = (0, Rs.f)(ss.icon);
-           if (ks) {
-             var Qs;
-             const ns = null !== (Qs = (0, cs.$b)(ss.style)) && void 0 !== Qs ? Qs : "white";
- ... (2 more removed lines; see GitHub link above)
+     function SW(rr) {
+       let {
+         manage: Wr,
+         rowsShown: or
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), Zr = (0, pr.j)("hiddenPlayerNames"), {
+         rules: dr
+       } = Wr.state, Rr = Xr(), gr = rr => {
+         const Wr = Rr.get(rr.key);
+         return void 0 === Wr ? rr.value : Wr
+       }, nr = XW(dr, gr), [Sr] = (0, mr.useState)((() => nW(nr).map((rr => rr.key)))), Br = or === 1 / 0 ? null : new Set(Sr.slice(0, or)), Nr = rr => null === Br || Br.has(rr.key), {
+         hold: zr
+       } = Rr, Dr = (0, mr.useCallback)(((rr, or) => {
+         (0, xr.reportAnalyticsClick)({
+ ... (53 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1037-L1039` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1264-L1265) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1037-L1039)

```diff
-                 width: Ks,
-                 height: bs,
-                 path: os
+                 rule: Wr,
+                 children: or
```

#### 32. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1041-L1159` → after: `L1267-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1267-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1267-L1274) · [Before (L1041-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1041-L1159)

```diff
-               const Zs = ns / Math.max(Ks, bs);
-               Ss(ss, new Path2D(os), Gs + (ns - Ks * Zs) / 2, us + (ns - bs * Zs) / 2, Zs, cs, "black", Es)
-             }(bs, ks, ws, Gs, us, ns, ps.TEXT_SHADOW_WIDTH)
-           }
-           const Ms = ss => {
-             if (xs === Ks())
-               if (bs.imageSmoothingEnabled = qs, qs && ss.width > ss.height) {
-                 const ns = us * ss.height / ss.width;
-                 bs.drawImage(ss, ws, Gs + (us - ns) / 2, us, ns)
-               } else bs.drawImage(ss, ws, Gs, us, us)
-           };
-           if (Ls[ss.icon]) return void Ms(Ls[ss.icon]);
-           if (Vs[ss.icon]) {
-             const ws = Vs[ss.icon];
-             if (ws.complete) return void Ms(ws)
-           }
- ... (103 more removed lines; see GitHub link above)
+               return 0 === or.length ? Lr(Wr) : (0, kr.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [Lr(Wr), or.filter(Nr).map(Lr)]
+               }, Wr.key)
+             }))]
+           }, Wr)
+         }))
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1161` → after: `L1276-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1276-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1276-L1320) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1161)

```diff
-     const Uw = ["Gun"];
+     const EW = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+ ... (29 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1164-L1169` → after: `L1323-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1323-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1323-L1336) · [Before (L1164-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1164-L1169)

```diff
-       if (Ns(ss) || Xs(ss)) {
-         var ws, Gs;
-         const us = null !== (ws = null === (Gs = ss.style) || void 0 === Gs ? void 0 : Gs.fontSize) && void 0 !== ws ? ws : `${ps.DEFAULT_FONT_SIZE}px`;
-         return Number(us.replace("px", "")) || ps.DEFAULT_FONT_SIZE
-       }
-       return ps.DEFAULT_FONT_SIZE
+       let {
+         page: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Er.v)(), mr = EW[Wr];
+       return (0, kr.jsxs)(kr.Fragment, {
+         children: [(0, kr.jsx)(Br.e, {
+           name: mr.icon
+         }), " ", (0, kr.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: or(mr.title)
+         })]
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1172-L1190` → after: `L1339-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1339-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1339-L1340) · [Before (L1172-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1172-L1190)

```diff
-     function xw(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Es = ss.Vo.RY(),
-         Ks = (0, ms.h)(ss, `${Gs}Tex`, us, ns, {
-           mipped: xs.g.nearestLinearMipLinear,
-           unmipped: xs.g.nearestLinearMipNearest
-         }),
-         bs = (0, qs.u)(ss.Vo, Gs, (0, ks.g)({
-           width: 1,
-           height: 1
-         }));
-       bs.metadata = new ss.Vo.xq, bs.metadata[Qs.H] = !0, bs.billboardMode = Ms.b.BILLBOARDMODE_ALL, bs.renderingGroupId = ls.c;
-       const os = ss.JF.add([0, 0, 0], 1, 1, bs, [0, 0, 0]);
-       let Zs;
- ... (3 more removed lines; see GitHub link above)
+     function zW(rr) {
+       var Wr;
```

#### 36. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1192-L1200` → after: `L1342-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1342-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1342-L1363) · [Before (L1192-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1192-L1200)

```diff
-         mirror: Us
-       } = (0, gs.c)({
-         name: `${Gs}Mat`,
-         Zq: Es,
-         sets: {
-           specularColor: [0, 0, 0],
-           ambientColor: [1.3, 1.3, 1.3],
-           emissiveColor: [1, 1, 1],
-           ...(0, ms.k)(Ks)
+         t: or
+       } = (0, Er.v)(), {
+         pages: Vr,
+         landing: Zr
+       } = rr, Rr = (0, mr.useRef)(null), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)(null), nr = (0, mr.useRef)(new Map), [Br, Nr] = (0, mr.useState)(null), pr = (0, mr.useRef)(Br), Kr = (0, mr.useRef)(0), [Lr, lr] = (0, mr.useState)(Vr[0]), Qr = null !== Br && void 0 !== Br ? … [truncated]
+         const Wr = nW(XW(rr.manage.state.rules, (rr => rr.value)));
+         return Math.max(1, Math.ceil(Wr.length / BW))
+       })), Ar = ar.flatMap((rr => "rules" === rr ? Array(Cr).fill(rr) : [rr])), fr = function(rr, Wr) {
+         const [or, xr] = (0, mr.useState)(rr), Vr = or >= Wr;
+         return Vr && or !== 1 / 0 && xr(1 / 0), (0, mr.useLayoutEffect)((() => {
+           if (Vr) return;
+           let rr = !0;
+           return (0, Dr.f)().then((() => {
+             rr && xr((rr => rr + 1))
+           })), () => {
+             rr = !1
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1202-L1208` → after: `L1365-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1365-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1365-L1367) · [Before (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1202-L1208)

```diff
-         features: ws => {
-           (0, ms.d)(ws, "planes"), Zs = (0, rs.e)(ws, ss.Vo, cs ? {
-             x: 1,
-             y: 1,
-             z: 1,
-             w: 1
-           } : void 0)
+         tr = () => {
+           var rr, Wr;
+           Rr.current.style.scrollPaddingTop = `${null!==(rr=null===(Wr=Xr.current)||void 0===Wr?void 0:Wr.offsetHeight)&&void 0!==rr?rr:0}px`
```

#### 38. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1210-L1251` → after: `L1369-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1369-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1369-L1491) · [Before (L1210-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1210-L1251)

```diff
-         unrendered: !0,
-         freeze: !0
-       });
-       return bs.material = Us, cs ? ss.JF.Jcs(os).yos = !1 : (0, Cs.g)(bs), bs.VY.add((() => {
-         Us.dispose(!1, !0)
-       })), {
-         planeEId: os,
-         plane: bs,
-         texture: Ks,
-         lightState: Zs
-       }
-     }
- 
-     function qw(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (26 more removed lines; see GitHub link above)
+         er = rr => {
+           const Wr = Rr.current,
+             or = nr.current.get(rr);
+           if (void 0 === or) return;
+           const mr = document.activeElement,
+             xr = br.current,
+             Vr = null === xr ? null : or.querySelector(`[data-lobby-manage-row="${CSS.escape(xr.name)}"]`);
+           tr(), mr instanceof HTMLElement && null !== Vr && void 0 !== Vr && Vr.contains(mr) ? mr.scrollIntoView({
+             block: "center"
+           }) : null === or.previousElementSibling ? Wr.scrollTop = 0 : or.scrollIntoView({
+             block: "start"
+           }), Kr.current = Wr.scrollTop
+         },
+         Ir = rr => {
+           (0, xr.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+ ... (107 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1256-L1266` → after: `L1496-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1496-L1498) · [Before (L1256-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1256-L1266)

```diff
-       (0, us.P)(ss, !0, !ss.sampler.noMipmap)
-     }
- 
-     function bs(ss) {
-       return {
-         diffuseTexture: ss,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: ns.n.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: ns.b.premultiplied,
-         forceDepthWrite: !0
+       return void 0 === (null === rr || void 0 === rr ? void 0 : rr.page) ? null : {
+         page: rr.page,
+         seq: rr.seq
```

#### 40. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1284` → after: `L1503-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/317.js#L1503-L1556) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/317.js#L1284)

```diff
-       return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
+       let {
+         leaderboard: Wr
+       } = rr;
+       const or = function() {
+           const rr = (0, Rr.n)("lobbyManage"),
+             [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0),
+             [xr] = (0, mr.useState)((() => new gr.b(or)));
+           return (0, mr.useEffect)((() => {
+             const rr = xr.nextDeadline();
+             if (null === rr) return;
+             const Wr = setTimeout((() => {
+               xr.expire(Date.now()), or()
+             }), Math.max(0, rr - Date.now()));
+             return () => {
+               clearTimeout(Wr)
+             }
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L4-L6)

```diff
-   43802: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       default: () => YG
+   43270: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => nr,
+       g: () => mr,
+       h: () => gr,
+       j: () => xr,
+       m: () => Zr,
+       p: () => dr,
+       r: () => Rr
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L182` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L14-L21) · [Before (L8-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L8-L182)

```diff
-     const us = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var ns = Gs(67),
-       cs = Gs(3925),
-       Es = Gs(1294),
-       Ks = Gs.n(Es),
-       bs = Gs(22),
-       os = Gs(1675),
-       Zs = Gs(41),
-       Us = Gs(1389),
-       Ps = Gs(40404),
-       xs = Gs(1730),
-       qs = Gs(25);
-     var ks = Gs(42516),
-       Qs = Gs(42514);
-     const Ms = 2 * Math.PI * 17;
- 
- ... (159 more removed lines; see GitHub link above)
+     const mr = 1.001,
+       xr = .501,
+       Vr = .025,
+       Zr = .75,
+       dr = .375,
+       Rr = 1 - (1 - Zr) / (1 - dr);
+     const gr = .08,
+       Xr = 4;
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L185-L489` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L24-L33) · [Before (L185-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L185-L489)

```diff
-       return new es((ss => ({
-         opacity: .5 + .5 * ss
-       })), 5e3)
-     }
-     class Hs {
-       constructor() {
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(ss, ws, Gs) {
-         var us, ns;
-         this.forgetOldRoundTrips(ss);
-         const cs = ss - this.lastPressAt;
-         if (this.lastPressAt = ss, cs < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || Gs || ss < this.cooldownUntil || null === ws) return 0;
-         const Es = Math.max(0, ws.awaySpeed) * ((null !== (us = this.averageRoundTrip) && void 0 !== us ? us : 300) / 1e3);
-         return ws.oU + Es > 5 ? 0 : (this.state = "predicted", this.predictedAt = ss, 500 + (null !== (ns = this.averageRoundTrip) && void 0 !== ns ? ns : 0))
-       }
- ... (289 more removed lines; see GitHub link above)
+       const rr = xr,
+         Wr = Vr,
+         or = rr - Wr / 2,
+         mr = (2 * rr - 2 * Wr) / (2 * Xr - 1),
+         Zr = [];
+       for (const xr of [-or, or])
+         for (const Vr of [-or, or])
+           for (let or = 0; or < Xr; or++) {
+             const dr = -rr + Wr + mr * (2 * or + .5);
+             Zr.push([mr, Wr, Wr, dr, xr, Vr]), Zr.push([Wr, mr, Wr, xr, dr, Vr]), Zr.push([Wr, Wr, mr, xr, Vr, dr])
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L491-L559` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L35-L38) · [Before (L491-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L491-L559)

```diff
-         }), [Es, ls, Qs]), (0, ns.useEffect)((() => {
-           !rs || qs || ms.current || (ms.current = !0, Zs.f.setItem(vs, ks + 1))
-         }), [rs, qs, ks]), (0, ns.useEffect)((() => {
-           !Qs && ls && Es && gs && (ws.tips.show("give"), Zs.f.setItem(vs, ks + 1), Ms(!0))
-         }), [Qs, ls, Es, gs, ws, ks]), (0, Ps.k)(rs ? "secretSanta" : null, qs, (() => {
-           Ms(!0)
-         })), rs ? (0, ps.jsxs)("div", {
-           className: Ks()("ControlsTutorialDiv", {
-             Covered: qs
-           }),
-           children: [(0, ps.jsx)(Ps.g, {}), (0, ps.jsx)(Ps.d, {
-             header: "Jump",
-             noaAction: "jump"
-           }), (0, ps.jsx)(Ps.d, {
-             header: cs("secretSantaHud:givePresent"),
-             noaAction: "alt-fire"
- ... (53 more removed lines; see GitHub link above)
+       for (const xr of [-or, or])
+         for (const rr of [-or, or])
+           for (const mr of [-or, or]) Zr.push([Wr, Wr, Wr, xr, rr, mr]);
+       return Zr
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L561-L717` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L40-L60) · [Before (L561-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L561-L717)

```diff
-     var sw = Gs(838);
- 
-     function ww(ss, ws, Gs) {
-       const us = Gs[0] - ss[0],
-         ns = Gs[2] - ss[2],
-         cs = Math.hypot(ws[0], ws[2]);
-       let Es = ss[1];
-       const Ks = cs > 0 ? (us * ws[0] + ns * ws[2]) / cs : 0;
-       Ks > 0 && (Es += ws[1] / cs * Ks), Es = Math.max(Gs[1], Math.min(Gs[1] + 1.8, Es));
-       const bs = [us, Es - ss[1], ns],
-         os = Math.hypot(bs[0], bs[1], bs[2]),
-         Zs = Math.hypot(ws[0], ws[1], ws[2]);
-       if (0 === os || 0 === Zs) return 0;
-       const Us = (bs[0] * ws[0] + bs[1] * ws[1] + bs[2] * ws[2]) / (os * Zs);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, Us))) / Math.PI
-     }
- ... (141 more removed lines; see GitHub link above)
+   },
+   43308: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Sr,
+       C: () => Nr,
+       D: () => zr,
+       E: () => xr,
+       b: () => Xr,
+       d: () => Rr,
+       g: () => pr,
+       h: () => gr,
+       i: () => dr,
+       l: () => Zr,
+       o: () => Vr,
+       r: () => Er,
+       u: () => lr,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L720-L739` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L63) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L720-L739)

```diff
-       let {
-         endsAt: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Us.B)(), us = (0, jw.k)(ws);
-       return us <= 0 ? null : (0, ps.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, ps.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, ps.jsx)(fs.e, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", Gs("secretSantaHud:naughty")]
-         }), (0, ps.jsx)("span", {
-           children: Gs("secretSantaHud:naughtyWait", {
- ... (4 more removed lines; see GitHub link above)
+       return Math.floor(rr).toLocaleString("en-US")
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L741-L754` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L65-L71) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L741-L754)

```diff
-     const Zw = "user-magnifying-glass",
-       Uw = "eyes",
-       Pw = "tree-christmas",
-       xw = {
-         gingerbreadLane: "gingerbread-man",
-         toyRow: "teddy-bear",
-         iceRink: "ice-skate",
-         carousel: "horse-saddle",
-         greatTree: "tree-christmas",
-         cocoaCorner: "mug-hot",
-         lanternWalk: "lamp-street",
-         marketGate: "archway",
-         santasGrotto: "hat-santa"
-       };
+     const Vr = 2e3,
+       Zr = .005,
+       dr = .001,
+       Rr = 2,
+       gr = "Fluid Tank",
+       Xr = "Coolant Mixer",
+       nr = 144;
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L757-L784` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L74-L85) · [Before (L757-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L757-L784)

```diff
-       return ss && xw[ss] || "snowflake"
-     }
-     const kw = "SecretSantaDistrictBanner",
-       Qw = {
-         animationDuration: "2200ms"
-       },
-       Mw = (0, ns.memo)((function(ss) {
-         let {
-           controller: ws
-         } = ss;
-         const {
-           t: Gs
-         } = (0, Us.B)(), us = (0, xs.k)(gs, ws.district.getBanner());
-         return us ? (0, ps.jsxs)("div", {
-           className: Ks()(kw, `District-${us.key}`),
-           style: Qw,
- ... (12 more removed lines; see GitHub link above)
+       const Wr = rr.split("|")[0];
+       return (0, mr.h)(Wr) ? Wr === mr.b ? "cryo" : "water" : null
+     }
+     const Er = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       Br = 63;
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L787-L799` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L88-L105) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L787-L799)

```diff
-       let {
-         scarf: ws,
-         className: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Us.B)();
-       return (0, ps.jsxs)("span", {
-         className: Ks()("SecretSantaScarf", `Scarf-${ws}`, Gs),
-         children: [(0, ps.jsx)("span", {
-           className: "SecretSantaScarfSwatch"
-         }), us(`secretSantaHud:scarfName_${ws}`)]
-       })
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const or = Wr ? function(rr, Wr, or) {
+         const mr = Er.findIndex((mr => {
+           let [xr, Vr, Zr] = mr;
+           return xr === rr && Vr === Wr && Zr === or
+         }));
+         return mr < 0 ? 0 : 1 << mr
+       }(Wr[0], Wr[1], Wr[2]) : 0;
+       return "maker" === rr ? {
+         kind: rr,
+         faces: or
+       } : "user" === rr ? {
+         kind: rr,
+         faces: Br & ~or
+       } : {
+         kind: rr,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L809-L824` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L109) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L809-L824)

```diff
-       let {
-         hat: ws,
-         className: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Us.B)();
-       return (0, ps.jsxs)("span", {
-         className: Ks()("SecretSantaHat", `Hat-${ws}`, Gs),
-         children: [(0, ps.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: Dw[ws],
-           alt: "",
-           draggable: !1
-         }), us(`secretSantaHud:hatName_${ws}`)]
-       })
+       return "pipe" === rr || "tank" === rr || "maker" === rr
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L827-L861` → after: `L112-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L112-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L112-L132) · [Before (L827-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L827-L861)

```diff
-     function Fw(ss) {
-       let {
-         scarf: ws,
-         hat: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, Us.B)();
-       return (0, ps.jsx)(ps.Fragment, {
-         children: zw(us("secretSantaHud:lookName", {
-           scarf: mw,
-           hat: gw
-         }), (0, ps.jsx)(rw, {
-           scarf: ws
-         }), (0, ps.jsx)(yw, {
-           hat: Gs
- ... (19 more removed lines; see GitHub link above)
+     function zr(rr, Wr, or) {
+       return 0 !== (rr.faces & 1 << or) && 0 !== (Wr.faces & 1 << (1 ^ or)) && (Ur(rr.kind) || Ur(Wr.kind))
+     }
+     const Dr = (rr, Wr, or, mr) => ({
+         input: rr,
+         inputAmount: mr,
+         output: Wr,
+         outputAmount: or
+       }),
+       pr = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+           outputSlots: [],
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L863-L865` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L134-L142) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L863-L865)

```diff
-         catchUp: {
-           icon: Zw,
-           text: "secretSantaHud:catchUpNote"
+         Centrifuge: {
+           kind: "Centrifuge",
+           opMs: 12e3,
+           inputSlot: 0,
+           fuelSlot: null,
+           outputSlots: [1, 2, 3],
+           recipes: [Dr("Uranium Grit", "Uranium Pellet", 1, 12), Dr("Spent Pellet", "Plutonium Pellet", 1, 4)],
+           powerPerOp: 600,
+           waterPerOp: 24
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L867-L978` → after: `L144-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L144-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L144-L166) · [Before (L867-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L867-L978)

```diff
-         lit: {
-           icon: Pw,
-           text: "secretSantaHud:targetLit"
-         }
-       },
-       Iw = (0, ns.memo)((function(ss) {
-         var ws, Gs, us;
-         let {
-           controller: cs,
-           market: Es,
-           hint: bs,
-           nextHintAt: os,
-           pulse: Zs,
-           rush: Ps
-         } = ss;
-         const {
- ... (96 more removed lines; see GitHub link above)
+         Synthesizer: {
+           kind: "Synthesizer",
+           opMs: 6e3,
+           inputSlot: 0,
+           fuelSlot: null,
+           outputSlots: [1, 2, 3],
+           recipes: [],
+           powerPerOp: 120,
+           waterPerOp: 12,
+           synth: !0
+         },
+         "Coolant Mixer": {
+           kind: "Coolant Mixer",
+           opMs: 12e3,
+           inputSlot: 0,
+           fuelSlot: null,
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L980-L1140` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L168) · [Before (L980-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L980-L1140)

```diff
-       }), [Ks]);
-       return (0, ps.jsxs)(ps.Fragment, {
-         children: [(0, ps.jsx)("div", {
-           ref: bs,
-           className: "SecretSantaClueCountdown",
-           "aria-hidden": "true",
-           children: os && os.width > 8 && os.height > 8 && (0, ps.jsx)("svg", {
-             viewBox: `0 0 ${os.width} ${os.height}`,
-             children: (0, ps.jsx)("path", {
-               ref: ws.bindCountdown,
-               d: `M${os.width/2} 2H${os.width-2}V${os.height-2}H2V2Z`,
-               pathLength: 1,
-               strokeWidth: 4,
-               style: {
-                 strokeDasharray: 1,
-                 strokeDashoffset: 1
- ... (145 more removed lines; see GitHub link above)
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1142-L1151` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L170-L171) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1142-L1151)

```diff
-     function Vw(ss) {
-       let {
-         on: ws
-       } = ss;
-       return (0, ps.jsx)("span", {
-         className: Ks()("SecretSantaTreeLightString", {
-           On: ws
-         }),
-         "aria-hidden": "true"
-       })
+     function Kr(rr, Wr) {
+       return 1e3 * (null !== Wr && void 0 !== Wr ? Wr : 0) / rr.opMs
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1291-L1295` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L175-L177) · [Before (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1291-L1295)

```diff
-       const [ws, Gs] = Cs(ss);
-       return {
-         left: `${ws}%`,
-         top: `${Gs}%`
-       }
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const or = Kr(pr["Coolant Mixer"], nr) * Wr;
+       return rr <= 0 ? 0 : Math.ceil(rr / or - 1e-9)
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1299` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L208-L209) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1299)

```diff
-       return Math.min(91, Math.max(9, ss))
+       let [Wr, or] = rr;
+       return [-or, Wr]
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1302-L1312` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L212-L213) · [Before (L1302-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1302-L1312)

```diff
-     function Yw(ss) {
-       let {
-         bells: ws
-       } = ss;
-       return (0, ps.jsx)("div", {
-         className: Ks()("SecretSantaFrost", `Bells-${ws}`),
-         "aria-hidden": "true",
-         children: (0, ps.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+     function nr(rr, Wr) {
+       return rr[0] === Wr[0] && rr[1] === Wr[1]
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1315-L1333` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L216-L242) · [Before (L1315-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1315-L1333)

```diff
-     function aw(ss) {
-       let {
-         bells: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Us.B)();
-       return (0, ps.jsxs)("span", {
-         className: Ks()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ws}`),
-         children: [(0, ps.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, ps.jsx)(fs.e, {
-             name: "bell"
-           })
-         }), " ", Gs(2 === ws ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
- ... (3 more removed lines; see GitHub link above)
+     function Sr(rr, Wr) {
+       return rr[0] * Wr[0] + rr[1] * Wr[1] === 0
+     }
+     const Er = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var Br = or(11927);
+ 
+     function Nr(rr, Wr, or, mr, xr) {
+       return Wr < Br.s || Wr >= Br.s + Br.v || Math.floor(rr / Br.B) === Math.floor(mr / Br.B) && Math.floor(or / Br.B) === Math.floor(xr / Br.B)
+     }
+     const Ur = "Splitter",
+       zr = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1337-L1379` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L246) · [Before (L1337-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1337-L1379)

```diff
-       let {
-         controller: us
-       } = ss;
-       const ns = (0, xs.k)(Ts, us.getView());
-       return (0, ps.jsxs)(ps.Fragment, {
-         children: [ns.shown && (0, ps.jsx)(Yw, {
-           bells: ns.bells
-         }), (0, ps.jsx)("div", {
-           ref: us.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, ps.jsx)(bw, {
-           controller: us,
-           naughtyEndsAt: ns.naughtyEndsAt
-         }), ns.shown && (0, ps.jsxs)(ps.Fragment, {
-           children: [(0, ps.jsx)(GG, {
- ... (27 more removed lines; see GitHub link above)
+       return null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : ""
```

#### 21. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1383-L1426` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L250) · [Before (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1383-L1426)

```diff
-       let {
-         controller: ws,
-         market: Gs,
-         hint: us,
-         pulse: cs,
-         treeLightsOn: Es,
-         rush: bs,
-         santaDistricts: os
-       } = ss;
-       const {
-         t: Zs
-       } = (0, Us.B)(), [Ps, xs] = (0, ns.useState)(null);
-       (0, Xs.r)(Ps, dw);
-       const qs = bs ? os : fw;
-       return (0, ps.jsx)("div", {
-         ref: xs,
- ... (28 more removed lines; see GitHub link above)
+       return lr(rr) === Br.i && (0, Br.S)(mr.g[rr].name)
```

#### 22. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1430-L1443` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L262-L266) · [Before (L1430-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1430-L1443)

```diff
-       const ws = () => {
-         const ws = ss.getBoundingClientRect();
-         let Gs = 0;
-         for (const ss of wG()) ss.left < ws.right && ss.right > ws.left && (Gs = Math.max(Gs, ss.bottom));
-         const us = (0, Xs.j)(ws.left, ws.right, Gs);
-         iw(ss, "--ss-map-top", Gs + 6), iw(ss, "--ss-map-bottom", null === us ? null : (0, Xs.g)(ss) - us + 6)
-       };
-       ws();
-       const Gs = sG(ws);
-       return {
-         layout: ws,
-         clear: () => {
-           Gs(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
-         }
+       var Wr, or;
+       const xr = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
+       return (null === xr || void 0 === xr ? void 0 : xr.rootName) !== ar.i ? null : {
+         rot: null !== (or = xr.rot) && void 0 !== or ? or : 1,
+         half: (0, ar.d)(xr.rootName, xr.metaStr)
```

#### 23. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1447-L1464` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L270-L271) · [Before (L1447-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1447-L1464)

```diff
-     function iw(ss, ws, Gs) {
-       const us = null === Gs ? "" : `${Math.ceil(Gs)}px`;
-       ss.style.getPropertyValue(ws) !== us && ss.style.setProperty(ws, us)
-     }
- 
-     function sG(ss) {
-       const ws = document.querySelector(`.${Jw.i}`),
-         Gs = new ResizeObserver(ss);
-       for (const cs of [document.querySelector(`.${Jw.g}`), ws]) cs && Gs.observe(cs);
-       const us = new MutationObserver(ss),
-         ns = null === ws || void 0 === ws ? void 0 : ws.querySelector(".TopRightElementsRight");
-       return ns && us.observe(ns, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
- ... (2 more removed lines; see GitHub link above)
+     function fr(rr, Wr, or, mr) {
+       return Ar(rr(Wr, or, mr))
```

#### 24. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1467-L1470` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L274-L275) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1467-L1470)

```diff
-     function wG() {
-       const ss = `.${Jw.i}`,
-         ws = document.querySelectorAll(`.${Jw.g}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
-       return Array.from(ws, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
+     function wr(rr, Wr) {
+       return null !== Wr ? (0, ar.b)(ar.i, rr, Wr) : 1 === rr ? ar.i : `${ar.i}|meta|rot${rr}`
```

#### 25. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1587` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L278) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1587)

```diff
-     function uG(ss) {
+     function Or(rr, Wr, or, mr, xr) {
```

#### 26. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1589-L1590` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L280-L281) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1589-L1590)

```diff
-         endsAt: ws,
-         rush: Gs
+         rot: Vr,
+         half: Zr
```

#### 27. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1592-L1608` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L283-L284) · [Before (L1592-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1592-L1608)

```diff
-       const us = (0, jw.k)(ws);
-       return 0 === ws ? (0, ps.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, ps.jsxs)("span", {
-         className: Ks()("SecretSantaClock", {
-           Rush: Gs,
-           Urgent: us <= 30
-         }),
-         children: [(0, ps.jsx)(fs.e, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
-         }), (0, ps.jsx)("span", {
-           className: "SecretSantaClockBeat",
-           children: (0, jw.d)(us)
-         }, Gs ? us : void 0)]
- ... (1 more removed lines; see GitHub link above)
+       const [dr, Rr] = (0, ar.h)(Vr, Zr), gr = fr(rr, Wr + dr, or, mr + Rr);
+       return null !== gr && gr.rot === Vr && gr.half === ar.j[Zr]
```

#### 28. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1610-L1838` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L286-L290) · [Before (L1610-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1610-L1838)

```diff
-     const nG = (0, ns.memo)((function(ss) {
-       let {
-         status: ws,
-         bells: Gs,
-         treeLitAt: us
-       } = ss;
-       const {
-         t: ns
-       } = (0, Us.B)(), cs = Math.min(2, Math.max(0, ws.santaStatusHunters)), Es = ws.santaStatusScarf, Ks = (0, ps.jsx)(Fw, {
-         scarf: Es,
-         hat: ws.santaStatusHat
-       });
-       let bs = (0, ps.jsx)("span", {
-         children: zw(ns("secretSantaHud:youWearLook", {
-           look: mw
-         }), Ks)
- ... (213 more removed lines; see GitHub link above)
+     var kr = or(11965);
+     var hr = or(43300);
+     const cr = [new class {
+       constructor() {
+         this.reshapeOffsets = Er
```

#### 29. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1840-L1853` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L292-L294) · [Before (L1840-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1840-L1853)

```diff
-     }
-     class OG {
-       constructor(ss, ws) {
-         this.api = ss, this.localPlayerId = ws, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, kG.isMobile)() ? .6 : 1, ss.preloadSounds([QG, rG, MG])
+       handles(rr) {
+         var Wr;
+         return "Stairs" === (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.model)
```

#### 30. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1855-L1856` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L296-L297) · [Before (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1855-L1856)

```diff
-       reset() {
-         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
+       affects(rr) {
+         return this.handles(rr)
```

#### 31. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1858-L1860` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L299-L303) · [Before (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1858-L1860)

```diff
-       receiveHint(ss) {
-         const ws = this.hint;
-         this.hint = ss, "none" !== ss.santaHintState && (ws && ws.santaHintContract === ss.santaHintContract ? null === ws.santaHintScarf && null !== ss.santaHintScarf ? this.play(CG) : null === ws.santaHintHat && null !== ss.santaHintHat && this.play(mG) : this.play(lG))
+       shape(rr, Wr, or, xr, Vr) {
+         const Zr = this.stairsOf(Vr),
+           dr = this.cornerAt(rr, Wr, or, xr, Zr),
+           gr = Zr.half === Rr.b.top ? "top" : "bot";
+         return (0, mr.i)(`${mr.g[Vr].meta.rootName}|meta|rot${Zr.rot}|${gr}${null===dr?"":`|${dr}`}`)
```

#### 32. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1862-L1870` → after: `L305-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L305-L312) · [Before (L1862-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1862-L1870)

```diff
-       receiveStatus(ss) {
-         (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(gG), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown;
-         const ws = !0 === ss.santaStatusRush;
-         if (ws !== this.rush) {
-           if (this.rush = ws, ws) {
-             const [ss, ws] = yG;
-             this.api.playSound(this.localPlayerId, rG, ss, ws), this.play(FG)
-           }
-           this.setBells(this.bells)
+       stairsOf(rr) {
+         const {
+           rot: Wr,
+           halfblockPlacement: or
+         } = mr.g[rr].meta;
+         return {
+           rot: Wr,
+           half: or
```

#### 33. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1873-L1885` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L315-L317) · [Before (L1873-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1873-L1885)

```diff
-       wrapStarted() {
-         this.api.playSound(this.localPlayerId, MG, .5, 1.2)
-       }
-       setBells(ss) {
-         this.bells = ss;
-         const ws = DG[ss],
-           [Gs, us] = this.rush ? [1.25, 1.2] : [1, 1];
-         this.layers.forEach(((ss, ns) => {
-           var cs;
-           const [Es, Ks] = null !== (cs = ws[ns]) && void 0 !== cs ? cs : [0, 1], bs = Math.min(1, Es * Gs), os = Ks * us;
-           var Zs;
-           (0 === bs && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = bs, bs > 0 && os !== ss.rate) && (ss.rate = os, null === (Zs = ss.sound) || void 0 === Zs || Zs.rate(os))
-         }))
+       stairsAt(rr, Wr, or, mr) {
+         const xr = rr(Wr, or, mr);
+         return this.handles(xr) ? this.stairsOf(xr) : null
```

#### 34. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1887` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L319) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1887)

```diff
-       receiveFx(ss) {
+       cornerAt(rr, Wr, or, mr, xr) {
```

#### 35. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1889-L1890` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L321-L322) · [Before (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1889-L1890)

```diff
-           santaFxKind: ws,
-           santaFxAt: Gs
+           rot: Vr,
+           half: Zr
```

#### 36. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1892-L1900` → after: `L324-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L324-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L324-L333) · [Before (L1892-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1892-L1900)

```diff
-         if (this.api.particlesEnabled())
-           if ("caughtSanta" === ws) Gs && this.burst(xG(Gs));
-           else if ("toTunnel" === ws) this.later(300, (() => {
-           const [ss, ws, Gs] = this.ahead();
-           this.burst([qG([ss, ws - 1, Gs], 36)])
-         }));
-         else {
-           const [ss, ws, Gs] = this.ahead();
-           this.burst(xG([ss, ws - .6, Gs], .8))
+         const dr = gr[Vr],
+           Rr = xr => {
+             let [dr, Rr] = xr;
+             const gr = this.stairsAt(rr, Wr + dr, or, mr + Rr);
+             return null !== gr && gr.rot === Vr && gr.half === Zr
+           },
+           Er = this.stairsAt(rr, Wr + dr[0], or, mr + dr[1]);
+         if (null !== Er && Er.half === Zr) {
+           const rr = gr[Er.rot];
+           if (Sr(dr, rr) && !Rr([-rr[0], -rr[1]])) return nr(rr, Xr(dr)) ? "outerLeft" : "outerRight"
```

#### 37. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1902-L1918` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L335-L338) · [Before (L1902-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1902-L1918)

```diff
-       }
-       frame(ss) {
-         const {
-           cameraPosition: ws,
-           cameraDirection: Gs
-         } = ss;
-         this.camera[0] = ws[0], this.camera[1] = ws[1], this.camera[2] = ws[2], this.look[0] = Gs[0], this.look[1] = Gs[1], this.look[2] = Gs[2];
-         const us = performance.now(),
-           ns = Math.min(.1, (us - (this.lastFrameAt || us)) / 1e3);
-         this.lastFrameAt = us;
-         for (const Es of this.layers) {
-           if (0 === Es.volume && 0 === Es.target && !Es.sound) continue;
-           Es.target > 0 && !Es.sound && (Es.sound = this.api.playSound(this.localPlayerId, rG, 0, Es.rate, void 0, !0));
-           const ss = (Es.target > Es.volume ? 3 : 1.2) * ns;
-           var cs;
-           if (Es.volume = Es.target > Es.volume ? Math.min(Es.target, Es.volume + ss) : Math.max(Es.target, Es.volume - ss), Es.volume <= 0 && 0 === Es.target) this.silence(Es);
- ... (1 more removed lines; see GitHub link above)
+         const Br = this.stairsAt(rr, Wr - dr[0], or, mr - dr[1]);
+         if (null !== Br && Br.half === Zr) {
+           const rr = gr[Br.rot];
+           if (Sr(dr, rr) && !Rr(rr)) return nr(rr, Xr(dr)) ? "innerLeft" : "innerRight"
```

#### 38. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1921-L1924` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L342-L344) · [Before (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1921-L1924)

```diff
-       dispose() {
-         for (const ss of this.timers) window.clearTimeout(ss);
-         this.timers.clear();
-         for (const ss of this.layers) ss.target = 0, this.silence(ss)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = Vr, this.rootIds = new Set(xr.d.map((rr => (0, mr.i)(rr))))
```

#### 39. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1926` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L346) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1926)

```diff
-       silence(ss) {
+       handles(rr) {
```

#### 40. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1928-L1945` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L348-L349) · [Before (L1928-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1928-L1945)

```diff
-         null === (ws = ss.sound) || void 0 === ws || ws.stop(), ss.sound = null, ss.volume = 0
-       }
-       stopLater(ss) {
-         const ws = ss.sound,
-           Gs = window.setTimeout((() => {
-             this.timers.delete(Gs), ss.sound === ws && 0 === ss.target && this.silence(ss)
-           }), ss.volume / 1.2 * 1e3 + 150);
-         this.timers.add(Gs)
-       }
-       ahead() {
-         const [ss, ws, Gs] = this.camera, [us, ns, cs] = this.look;
-         return [ss + 1.8 * us, ws + 1.8 * ns - .35, Gs + 1.8 * cs]
-       }
-       later(ss, ws) {
-         const Gs = window.setTimeout((() => {
-           this.timers.delete(Gs), ws()
- ... (2 more removed lines; see GitHub link above)
+         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
+         return void 0 !== or && this.rootIds.has(or.rootId)
```

#### 41. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1947-L1953` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L351-L352) · [Before (L1947-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1947-L1953)

```diff
-       play(ss) {
-         for (const [ws, Gs, us] of ss) 0 === ws ? this.api.playSound(this.localPlayerId, QG, Gs, us) : this.later(ws, (() => {
-           this.api.playSound(this.localPlayerId, QG, Gs, us)
-         }))
-       }
-       burst(ss) {
-         for (const ws of ss) this.api.playParticleEffect(zG(ws, this.particleShare))
+       affects(rr) {
+         return this.handles(rr)
```

#### 42. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1955-L1958` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L354-L355) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1955-L1958)

```diff
-     }
-     class IG {
-       constructor(ss) {
-         this.api = ss, this.wait = null
+       placedBy(rr) {
+         return mr.g[rr].meta.rootName === xr.k ? null : xr.k
```

#### 43. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1960-L2011` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L357-L369) · [Before (L1960-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L1960-L2011)

```diff
-       Wo(ss) {
-         const ws = performance.now();
-         this.wait = {
-           min: ss.santaFlyoverMin,
-           max: ss.santaFlyoverMax,
-           start: ss.santaFlyoverStart,
-           until: ws + ss.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: ws
-         }
-       }
-       frame(ss) {
-         const ws = this.wait;
-         if (!ws) return;
-         const Gs = performance.now(),
- ... (36 more removed lines; see GitHub link above)
+       shape(rr, Wr, or, Vr, Zr) {
+         const {
+           rootId: dr,
+           rootName: Rr,
+           rot: gr
+         } = mr.g[Zr].meta;
+         let Xr = 0;
+         return xr.p[gr].forEach(((xr, Zr) => {
+           var Rr;
+           let [nr, Sr, Er] = xr;
+           const Br = null === (Rr = mr.g[rr(Wr + nr, or + Sr, Vr + Er)]) || void 0 === Rr ? void 0 : Rr.meta;
+           (null === Br || void 0 === Br ? void 0 : Br.rootId) === dr && Br.rot === gr && (Xr |= 1 << Zr)
+         })), (0, mr.i)((0, xr.c)(Rr, gr, Xr))
```

#### 44. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2013-L2014` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L371-L373) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.Qo()
+     }, ...Zr.b.map((rr => new dr.e(rr))), new class {
+       constructor() {
+         this.reshapeOffsets = Lr
```

#### 45. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2016-L2017` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L375-L377) · [Before (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2016-L2017)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+       handles(rr) {
+         const Wr = lr(rr);
+         return Dr.has(Wr) || Wr === Br.i
```

#### 46. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2019-L2038` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L379-L381) · [Before (L2019-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2019-L2038)

```diff
-       Qo() {
-         var ss, ws, Gs;
-         const us = (0, BG.cb)().gameRender(),
-           ns = null !== (ss = null === us || void 0 === us ? void 0 : us.backing) && void 0 !== ss ? ss : null === us || void 0 === us ? void 0 : us.canvas,
-           cs = null !== (ws = null === ns || void 0 === ns ? void 0 : ns.width) && void 0 !== ws ? ws : 0,
-           Es = null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.height) && void 0 !== Gs ? Gs : 0;
-         if (cs <= 0 || Es <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const Ks = window.innerWidth / window.innerHeight,
-           bs = (0, eG.h)(cs, Es),
-           os = this.sent;
-         if (os && Math.abs(Ks / os.aspect - 1) < .02 && Math.abs(bs / os.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: Ks,
-           tagScale: bs
-         };
-         const Zs = {
- ... (4 more removed lines; see GitHub link above)
+       affects(rr) {
+         const Wr = lr(rr);
+         return pr.has(Wr) || Kr.has(Wr) || Wr === Ur || Wr === Br.i || void 0 !== Br.d[Wr]
```

#### 47. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2040-L2058` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L383) · [Before (L2040-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2040-L2058)

```diff
-     }
-     var TG = Gs(43660),
-       hG = Gs(43669),
-       SG = Gs(40508);
-     const tG = [{
-         icon: "user-secret",
-         title: "secretSantaHud:introHideTitle",
-         line: "secretSantaHud:introHide"
-       }, {
-         icon: "gift",
-         title: "secretSantaHud:introFindTitle",
-         line: "secretSantaHud:introFind"
-       }, {
-         icon: "eyes",
-         title: "secretSantaHud:introWatchTitle",
-         line: "secretSantaHud:introWatch",
- ... (3 more removed lines; see GitHub link above)
+       shape(rr, Wr, or, xr, Vr, Zr) {
```

#### 48. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2060-L2103` → after: `L385-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L385-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L385-L419) · [Before (L2060-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2060-L2103)

```diff
-           t: ss
-         } = (0, Us.B)();
-         return (0, ps.jsxs)("div", {
-           className: "SecretSantaIntroSteps",
-           children: [tG.map((ws => {
-             let {
-               icon: Gs,
-               title: us,
-               line: ns,
-               points: cs
-             } = ws;
-             return (0, ps.jsxs)("div", {
-               className: "SecretSantaIntroStep",
-               children: [(0, ps.jsx)("span", {
-                 className: "SecretSantaIntroBadge",
-                 children: (0, ps.jsx)(fs.e, {
- ... (28 more removed lines; see GitHub link above)
+           rootName: dr,
+           rot: Rr
+         } = mr.g[Vr].meta;
+         return dr === Br.i ? Zr ? Vr : function(rr, Wr, or, xr, Vr) {
+           const [Zr, dr] = Br.e[Vr - 1];
+           for (let Rr = 1; Rr <= Br.H; Rr++) {
+             const [gr, Xr] = [Wr - Zr * Rr, xr - dr * Rr], nr = rr(gr, or, Xr);
+             if (lr(nr) === Br.i && mr.g[nr].meta.rot === Vr && Nr(Wr, or, xr, gr, Xr)) return (0, mr.i)((0, Br._)(Vr, !Qr(nr)))
+           }
+           return (0, mr.i)((0, Br._)(Vr, !1))
+         }(rr, Wr, or, xr, Rr) : (0, mr.i)((0, Br.L)(dr, Rr, function(rr, Wr, or, xr, Vr) {
+           const [Zr, dr] = Br.e[Vr - 1], Rr = (Vr, Zr) => function(rr, Wr, or) {
+             var xr;
+             const Vr = null === (xr = mr.g[rr]) || void 0 === xr ? void 0 : xr.meta;
+             if (!Vr) return !1;
+             const Zr = Vr.rootName,
+ ... (19 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2105-L2110` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L421) · [Before (L2105-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2105-L2110)

```diff
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ss => {
-           this.element = ss, this.drawn = -1, this.drawnClosable = !1
-         }
-       }
-       isFirstMatches() {
-         return this.introCount() < 3
+         this.reshapeOffsets = Cr, this.rootId = (0, mr.i)(ar.i)
```

#### 50. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2112-L2134` → after: `L423-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L423-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L423-L443) · [Before (L2112-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2112-L2134)

```diff
-       receiveFlyover(ss) {
-         this.armedUntil = performance.now() + ss + 3e3
-       }
-       close() {
-         const ss = performance.now();
-         this.closable(ss) && this.fadeOut(ss, 1)
-       }
-       frame(ss) {
-         const ws = performance.now(),
-           Gs = this.snowAlpha(ws);
-         if ("off" === this.stage) {
-           if (!(Gs >= 1 && (!ss || ws < this.armedUntil))) return void this.draw(0);
-           this.setStage("hold", ws)
-         }
-         const us = Math.min(1, (ws - this.stageAt) / 300);
-         if ("hold" === this.stage) {
- ... (7 more removed lines; see GitHub link above)
+       handles(rr) {
+         var Wr;
+         return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId) === this.rootId
+       }
+       affects(rr) {
+         return this.handles(rr)
+       }
+       shape(rr, Wr, or, xr, Vr, Zr, dr) {
+         const Rr = Ar(Vr);
+         return Zr ? (0, mr.i)(wr(Rr.rot, this.reshapedHalf(rr, Wr, or, xr, Rr))) : (0, mr.i)(wr(Rr.rot, dr ? null : this.placedHalf(rr, Wr, or, xr, Rr.rot)))
+       }
+       placedHalf(rr, Wr, or, mr, xr) {
+         const [Vr, Zr] = Fr.b[xr];
+         for (const [dr, Rr] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2136-L2140` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L445) · [Before (L2136-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2136-L2140)

```diff
-         const ns = this.outFrom * (1 - (ws - this.stageAt) / 200);
-         ns <= 0 && this.setStage("off", ws), this.draw(Math.max(0, ns))
-       }
-       closable(ss) {
-         return "intro" === this.stage && ss - this.stageAt >= 1e3
+         return null
```

#### 52. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2142-L2147` → after: `L447-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L447-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L447-L453) · [Before (L2142-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2142-L2147)

```diff
-       setStage(ss, ws) {
-         this.stage = ss, this.stageAt = ws, this.drawClosable(!1)
-       }
-       startIntro(ss, ws) {
-         const Gs = this.introCount();
-         Zs.f.setItem(WG, Gs + 1), this.introUntil = ss + (Gs < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * ws
+       reshapedHalf(rr, Wr, or, mr, xr) {
+         if (null !== xr.half && Or(rr, Wr, or, mr, xr)) return xr.half;
+         for (const Vr of ["right", "left"]) {
+           const [Zr, dr] = (0, ar.h)(xr.rot, Vr), Rr = fr(rr, Wr + Zr, or, mr + dr);
+           if (null !== Rr && Rr.rot === xr.rot && Rr.half === ar.j[Vr]) return Vr
+         }
+         return null
```

#### 53. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2149-L2150` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L455-L457) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2149-L2150)

```diff
-       fadeOut(ss, ws) {
-         this.outFrom = Math.max(0, ws), this.setStage("out", ss)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 54. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2152` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L459) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2152)

```diff
-       introCount() {
+       handles(rr) {
```

#### 55. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2154-L2162` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L461-L462) · [Before (L2154-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2154-L2162)

```diff
-         return null !== (ss = Zs.f.getItem(WG)) && void 0 !== ss ? ss : 0
-       }
-       snowAlpha(ss) {
-         var ws, Gs, us, ns;
-         (null === (ws = this.fade) || void 0 === ws || !ws.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${SG.c}]`));
-         const cs = null === (Gs = this.fade) || void 0 === Gs ? void 0 : Gs.style;
-         if (!cs || "none" === cs.display) return 0;
-         const Es = null !== (us = null === (ns = cs.backgroundColor.match(/\d+/g)) || void 0 === ns ? void 0 : ns.slice(0, 3).map(Number)) && void 0 !== us ? us : [];
-         return 3 === Es.length && Es.every((ss => ss >= 200)) && Number(cs.opacity) || 0
+         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId;
+         return void 0 !== or && !0 === mr.g[or].connectedTexture
```

#### 56. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2164-L2166` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L464-L465) · [Before (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2164-L2166)

```diff
-       draw(ss) {
-         const ws = Math.round(100 * ss) / 100;
-         this.element && ws !== this.drawn && (this.drawn = ws, this.element.style.opacity = String(ws), this.element.style.display = ws > 0 ? "flex" : "none")
+       affects() {
+         return !1
```

#### 57. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2168-L2169` → after: `L467-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L467-L473) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2168-L2169)

```diff
-       drawClosable(ss) {
-         this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
+       shape(rr, Wr, or, xr, Vr, Zr, dr) {
+         if (Zr) return Vr;
+         const {
+           rootId: Rr,
+           rootName: gr
+         } = mr.g[Vr].meta;
+         return dr ? (0, mr.i)((0, kr.e)(gr)) : Rr
```

#### 58. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2213` → after: `L486-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L486-L490) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2213)

```diff
-       document.body.classList.toggle("SecretSantaPodium", ss)
+       for (const mr of cr) {
+         var Wr, or;
+         if (mr.handles(rr)) return null !== (Wr = null === (or = mr.placedBy) || void 0 === or ? void 0 : or.call(mr, rr)) && void 0 !== Wr ? Wr : null
+       }
+       return null
```

#### 59. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2215-L2261` → after: `L492-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L492-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L492-L510) · [Before (L2215-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2215-L2261)

```diff
-     const YG = function(ss, ws, Gs, us) {
-       let {
-         localPlayerId: Es
-       } = us;
-       const Ks = new Vs((() => {
-           var ss;
-           null === (ss = Ps) || void 0 === ss || ss.wrapStarted()
-         })),
-         bs = new VG,
-         os = [0, 0, 0];
-       let Zs = null,
-         Us = null,
-         Ps = null,
-         xs = null,
-         qs = null,
-         ks = null,
- ... (31 more removed lines; see GitHub link above)
+   },
+   43300: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => ar,
+       f: () => Kr,
+       h: () => pr
+     });
+     var mr = or(11845),
+       xr = or(11863),
+       Vr = or(11934),
+       Zr = or(43308),
+       dr = or(11927);
+     const Rr = (0, Zr.C)("pipe"),
+       gr = (0, Zr.C)("tank"),
+       Xr = (0, Zr.C)("port"),
+       nr = "Reactor Port";
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2263-L2297` → after: `L512-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L512-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L512-L595) · [Before (L2263-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2263-L2297)

```diff
-         onCreate: ss => {
-           Zs = ss, document.body.classList.add(pG), Ps = new OG(ss, Es), xs = new TG.d(ss, hG.g), qs = new IG(ss), ks = new HG(ss);
-           const ws = new nw(ss, (ws => {
-             const Gs = {
-               santaGiveTarget: ws
-             };
-             ss.sendMessageToServer("secretSantaGive", Gs), ls(ws)
-           }));
-           Qs = ws, Us = (0, cs.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(Xw, {
-             controller: Ks
-           }), (0, ns.createElement)(ds, {
-             controller: Ks,
-             aim: ws
-           }), (0, ns.createElement)(Ys, {
-             controller: Ks
-           }), (0, ns.createElement)(LG, {
- ... (19 more removed lines; see GitHub link above)
+         makers: new Set(Wr),
+         roots: mr
+       }
+     }
+     const Er = {
+         water: Sr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Zr.b]),
+         cryo: Sr(!1, [Zr.b], [])
+       },
+       Br = new Set([...Er.water.roots, ...Er.cryo.roots]),
+       Nr = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+ ... (68 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2299-L2330` → after: `L597-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L597-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L597-L635) · [Before (L2299-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2299-L2330)

```diff
-           if ("secretSantaHint" === ss) Ks.receiveHint(ws), null === (Gs = Ps) || void 0 === Gs || Gs.receiveHint(ws);
-           else if ("secretSantaStatus" === ss) {
-             var us;
-             Ks.receiveStatus(ws), null === (us = Ps) || void 0 === us || us.receiveStatus(ws)
-           } else if ("secretSantaWrap" === ss) {
-             Ms && Cs(Ms, null);
-             const {
-               santaWrapMs: ss,
-               santaWrapDone: Gs
-             } = ws;
-             Ks.receiveWrap(ss, Gs)
-           } else if ("secretSantaMarket" === ss) {
-             var ns;
-             null === (ns = Ps) || void 0 === ns || ns.reset(), Ks.receiveMarket(ws)
-           } else if ("secretSantaBells" === ss) {
-             var cs;
- ... (16 more removed lines; see GitHub link above)
+           return null !== (Wr = Qr.get(rr)) && void 0 !== Wr ? Wr : null
+         }(Nr)) && void 0 !== nr ? nr : 0) > 0
+       }))
+     }
+     class ar {
+       constructor() {
+         this.reshapeOffsets = Ur
+       }
+       handles(rr) {
+         return null !== Kr(rr)
+       }
+       affects(rr) {
+         var Wr, or;
+         return Br.has(null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : "")
+       }
+       placedBy(rr) {
+ ... (23 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2332-L2334` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L637-L639) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2332-L2334)

```diff
-             if (vG(ss), !ss) null === (xs = ks) || void 0 === xs || xs.resend()
-           }
-         }
+             return !0 === (null === (Wr = lr(rr)) || void 0 === Wr ? void 0 : Wr.full)
+           }(Er) : Fr(rr, Wr, or, xr, Br, Nr);
+         return (0, mr.i)((0, Vr.k)(Br, Nr, pr))
```

#### 63. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2338` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L643) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2338)

```diff
-   42924: (ss, ws, Gs) => {
+   43087: (rr, Wr, or) => {
```

#### 64. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2340` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L645) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2340)

```diff
-       d: () => Ks,
+       e: () => mr,
```

#### 65. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2343-L2350` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L648-L667) · [Before (L2343-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2343-L2350)

```diff
-     const us = 1400,
-       ns = .45;
- 
-     function cs(ss, ws) {
-       const Gs = Math.max(ss, ws);
-       return Gs < us ? Math.pow(us / Gs, ns) : 1
-     }
-     const Es = .9;
+     const mr = ["Chest", "Loot Chest", "Moonstone Chest"],
+       xr = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2352-L2355` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/318.js#L669-L670) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/318.js#L2352-L2355)

```diff
-     function Ks(ss, ws, Gs, us, ns, cs) {
-       if (!(ns > 0 && ns < cs && ws > 0)) return ss;
-       const Ks = 2 * Gs * us * (ns / cs);
-       return Ks > 0 ? Math.min(ss, Es * Ks / ws) : ss
+     function Vr(rr) {
+       return xr.find((Wr => Wr.exactMatch ? rr === Wr.name : rr.includes(Wr.name)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   43157: (ss, ws, Gs) => {
+   43383: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L6-L7)

```diff
-       c: () => Ks,
-       g: () => cs
+       e: () => Lr,
+       h: () => pr
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L10` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L9-L19) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L9-L10)

```diff
-     var us = Gs(3436);
-     let ns = null;
+     var mr = or(41414),
+       xr = or(41421),
+       Vr = or(41203),
+       Zr = or(41374),
+       dr = or(41405),
+       Rr = or(41402),
+       gr = or(41263),
+       Xr = or(41274),
+       nr = or(41523),
+       Sr = or(41603),
+       Er = or(41474);
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L12-L37` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L21-L32) · [Before (L12-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L12-L37)

```diff
-     function cs(ss) {
-       return null !== ns && ss === ns
-     }
- 
-     function Es() {
-       this.Iss = !1, this.stopPropagation = !1, this.ess = !1, this.disabled = !1
-     }
-     class Ks {
-       constructor(ss, ws) {
-         this.version = "0.7.0";
-         var Gs = Object.assign({}, new Es, ws || {});
-         this.element = ss || document, this.Iss = !!Gs.Iss, this.stopPropagation = !!Gs.stopPropagation, this.ess = !!Gs.ess, this.disabled = !!Gs.disabled, this.filterEvents = (ss, ws) => !0, this.ignoreEvent = ss => !1, this.down = new us.EventEmitter, this.up = new us.EventEmi … [truncated]
-           dx: 0,
-           dy: 0,
-           Yns: 0,
-           Nns: 0,
- ... (10 more removed lines; see GitHub link above)
+     function Br(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const mr = Wr.width,
+         xr = Wr.height;
+       if (rr instanceof Float32Array) {
+         let Wr = rr.byteLength / rr.BYTES_PER_ELEMENT;
+         const or = new Uint8Array(Wr);
+         for (; --Wr >= 0;) {
+           let mr = rr[Wr];
+           mr < 0 ? mr = 0 : mr > 1 && (mr = 1), or[Wr] = 255 * mr
+         }
+         rr = or
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L44` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L34-L43) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L39-L44)

```diff
-       bind(ss) {
-         for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
-         Gs.forEach((ws => {
-           var Gs = this._keyBindmap[ws] || [];
-           Gs.includes(ss) || (Gs.push(ss), this._keyBindmap[ws] = Gs)
-         })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
+       const Vr = document.createElement("canvas");
+       Vr.width = mr, Vr.height = xr;
+       const Zr = Vr.getContext("2d");
+       if (!Zr) return null;
+       const dr = Zr.createImageData(mr, xr);
+       if (dr.data.set(rr), Zr.putImageData(dr, 0, 0), or) {
+         const rr = document.createElement("canvas");
+         rr.width = mr, rr.height = xr;
+         const Wr = rr.getContext("2d");
+         return Wr ? (Wr.translate(0, xr), Wr.scale(1, -1), Wr.drawImage(Vr, 0, 0), rr.toDataURL("image/png")) : null
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L46-L64` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L45) · [Before (L46-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L46-L64)

```diff
-       unbind(ss) {
-         for (var ws in this._keyBindmap) {
-           var Gs = this._keyBindmap[ws],
-             us = Gs.indexOf(ss);
-           us > -1 && Gs.splice(us, 1)
-         }
-       }
-       getBindings() {
-         var ss = {};
-         for (var ws in this._keyBindmap) {
-           this._keyBindmap[ws].forEach((Gs => {
-             ss[Gs] = ss[Gs] || [], ss[Gs].push(ws)
-           }))
-         }
-         return ss
-       }
- ... (3 more removed lines; see GitHub link above)
+       return Vr.toDataURL("image/png")
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L68` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L49-L54) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L68)

```diff
-       for (var ws in ss) ss[ws] = 0
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const mr = rr.getInternalTexture();
+       if (!mr) return null;
+       const xr = rr._readPixelsSync(Wr, or);
+       return xr ? Br(xr, rr.getSize(), mr.invertY) : null
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L71-L78` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/319.js#L538-L539) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/319.js#L71-L78)

```diff
-     function os(ss) {
-       window.addEventListener("keydown", Qs.bind(null, ss, !0), !1), window.addEventListener("keyup", Qs.bind(null, ss, !1), !1);
-       var ws = {
-         passive: !0
-       };
-       ss.element.addEventListener("touchstart", xs.bind(void 0, ss), {
-         passive: !1
-       }), ss.element.addEventListener("touchend", ks.bind(void 0, ss), ws), ss.element.addEventListener("mousedown", Ms.bind(null, ss, !0), ws), window.document.addEventListener("mouseup", Ms.bind(null, ss, !1), ws), ss.element.addEventListener("touchmove", ls.bind(null, ss), ws) … [truncated]
+     function Lr() {
+       Kr || (Kr = !0, (0, Rr.f)("BABYLON.Texture", pr), Dr.c._TextureParser = pr.Parse)
```
