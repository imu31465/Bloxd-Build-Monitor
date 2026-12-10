# Changed — Bundle Modifications Report (Part 018 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `18 / 73` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L736-L759` → after: `L303-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L303-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L303-L324) · [Before (L736-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L736-L759)

```diff
-         level: ws,
-         xpIntoLevel: ss - Zs(ws),
-         xpForNextLevel: os(ws)
-       }
-     }
-     const Ps = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       xs = {
- ... (8 more removed lines; see GitHub link above)
+         BZ: gr,
+         NZ: nr
+       }
+     }
+ 
+     function Br(rr, Wr, or, mr, Vr, Zr) {
+       return {
+         zZ: xr.c.computeShortestRotation(rr, or) / Vr,
+         DZ: xr.c.computeShortestRotation(Wr, mr) / Zr,
+         delta: xr.c.computeShortestRotation(Wr, or)
+       }
+     }
+ 
+     function Nr(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+       const Rr = Vr - Wr,
+         gr = Vr - mr,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L761-L770` → after: `L326-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L326-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L326-L370) · [Before (L761-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L761-L770)

```diff
- 
-     function qs(ss) {
-       return xs[function(ss) {
-         var ws;
-         return (null !== (ws = Ps.findLast((ws => {
-           let [, Gs] = ws;
-           return ss >= Gs
-         }))) && void 0 !== ws ? ws : Ps[0])[0]
-       }(ss)]
-     }
+       return {
+         BZ: gr,
+         NZ: nr
+       }
+     }
+ 
+     function Ur(rr) {
+       return zr("number" === typeof rr ? [rr, rr, rr] : rr)
+     }
+ 
+     function zr(rr) {
+       return [Dr(rr[0]), Dr(rr[1]), Dr(rr[2])]
+     }
+ 
+     function Dr(rr) {
+       return Number.isFinite(rr) ? Math.min(Zr.m, Math.max(-Zr.m, rr)) : rr
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L772` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L372) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L772)

```diff
-   40124: (ss, ws, Gs) => {
+   40212: (rr, Wr, or) => {
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L776-L778` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L376-L377) · [Before (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L776-L778)

```diff
-       j: () => Ps,
-       l: () => os,
-       m: () => xs
+       i: () => mr,
+       l: () => xr
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L780-L880` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L379-L390) · [Before (L780-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L780-L880)

```diff
-     var us = Gs(129),
-       ns = Gs(4079),
-       cs = Gs(4087),
-       Es = Gs(4077);
-     const Ks = 3,
-       bs = 64,
-       os = 20,
-       Zs = 64,
-       Us = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
- 
-     function Ps() {
-       return {
-         unlocks: (0, us.h)(),
-         claims: (0, us.h)(),
-         counters: (0, us.h)(),
- ... (85 more removed lines; see GitHub link above)
+     let mr = function(rr) {
+         return rr[rr.Linear = 0] = "Linear", rr[rr.CatmullRomSpline = 1] = "CatmullRomSpline", rr
+       }({}),
+       xr = function(rr) {
+         return rr[rr.NoLoop = 0] = "NoLoop", rr[rr.LoopOnLastFrame = 1] = "LoopOnLastFrame", rr[rr.HoldOnLastFrame = 2] = "HoldOnLastFrame", rr
+       }({}),
+       Vr = function(rr) {
+         return rr[rr.Movement = 0] = "Movement", rr[rr.Action = 1] = "Action", rr[rr.Emote = 2] = "Emote", rr[rr.Custom = 3] = "Custom", rr
+       }({}),
+       Zr = function(rr) {
+         return rr[rr.Start = 0] = "Start", rr[rr.Stop = 1] = "Stop", rr
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   40165: (ss, ws, Gs) => {
+   40228: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L6)

```diff
-       showInterestPopup: () => bs
+       settleGuestBackupConflict: () => Er
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L30` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L8-L34) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L8-L30)

```diff
-     Gs(6457);
-     var us = Gs(67),
-       ns = Gs(1618),
-       cs = Gs(6461),
-       Es = Gs(6045),
-       Ks = Gs(1481);
- 
-     function bs() {
-       const ss = {
-         saved: !1
-       };
-       return ns.NotificationProvider.showCustomPopup({
-         body: ws => (0, Ks.jsx)(os, {
-           onSave: Gs => {
-             ss.saved = !0, (0, Es.n)(Gs), ws()
-           },
- ... (7 more removed lines; see GitHub link above)
+     var mr = or(1323),
+       xr = or(2245),
+       Vr = or(1452),
+       Zr = or(2206),
+       dr = or(20),
+       Rr = or(2599),
+       gr = or(1343),
+       Xr = or(1070),
+       nr = or(1270),
+       Sr = or(2621);
+     async function Er() {
+       try {
+         await Zr.c;
+         const Wr = await nr.userContextManager.getCurrentUserContext(),
+           or = Xr.e.heldConflict();
+         if (null === or) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L32` → after: `L36-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L36-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L36-L57) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L32)

```diff
-       })
+         await async function(rr, Wr) {
+           if ("reason" in Wr) {
+             var or;
+             return "hasProgress" === Wr.reason && (null === (or = Xr.e.heldConflict()) || void 0 === or ? void 0 : or.pageAccountId) !== rr.pageAccountId ? void Nr("held", rr) : (await Xr.e.settle(), void Nr("hasProgress" === Wr.reason ? "pn" : Wr.reason, rr))
+           }
+           if (!Br(await nr.userContextManager.getCurrentUserContext(), rr)) return void Nr("held", rr);
+           const {
+             backup: mr
+           } = rr;
+           Nr("yielded", rr);
+           const {
+             gameAccountReleased: xr
+           } = Wr, Vr = await (0, Sr.g)(mr, {
+             leftKeepsGameAccount: !xr,
+             gameAccountReleased: xr
+           });
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L35` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L60) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L35)

```diff
-     function os(ss) {
+     function Br(rr, Wr) {
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L37-L38` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L62-L63) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L37-L38)

```diff
-         onSave: ws,
-         onSkip: Gs
+         whamm: or,
+         type: Vr
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L40-L45` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/288.js#L65-L78) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/288.js#L40-L45)

```diff
-       return (0, us.useEffect)((() => {
-         (0, Es.k)()
-       }), []), (0, Ks.jsx)(cs.d, {
-         onSave: ws,
-         onSkip: Gs,
-         padDefaultFocus: !0
+       return or === Wr.pageAccountId && null !== Vr && (Vr === mr.c.ANONYMOUS || (0, xr.c)(Vr)) && !(0, dr.h)(dr.d.get("gameState"))
+     }
+ 
+     function Nr(rr, Wr) {
+       let {
+         unread: or,
+         pageAccountId: mr,
+         backup: xr
+       } = Wr;
+       (0, Vr.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: rr,
+         unread: or ? "1" : "0",
+         page: mr,
+         backup: xr.accountId
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L4-L14)

```diff
-   40179: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Zw,
-       f: () => gw,
-       h: () => kw,
-       j: () => Pw,
-       k: () => Qw,
-       n: () => qw,
-       p: () => rw,
-       r: () => xw,
-       t: () => lw
+   42062: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       reportShaderPackCouldntRun: () => nr,
+       reportShaderPackFailedInGame: () => Sr,
+       reportShaderPackSession: () => Er
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L16-L153` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L10-L17) · [Before (L16-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L16-L153)

```diff
-     const us = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       ns = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       cs = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Es = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Ks = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       bs = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       os = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Zs = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Us = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       Ps = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       xs = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       qs = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       ks = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Qs = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Ms = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       ls = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var mr = or(684),
+       xr = or(852),
+       Vr = or(1780),
+       Zr = or(2136),
+       dr = or(1793),
+       Rr = or(40251),
+       gr = or(1135),
+       Xr = or(5189);
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L156` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L20) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L156)

```diff
-       return Uw(ss).group
+       (0, Zr.reportClientError)("matchmake_failed", rr, mr.m[mr.m.SHADER_PACK])
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L159-L164` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L23-L33) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L159-L164)

```diff
-     function xw(ss) {
-       return Uw(ss).file
-     }
- 
-     function qw(ss) {
-       return ow.has(ss)
+     function Sr() {
+       nr("shaderPack:failedToCompile"), Xr.shaderPackPage.loadActive().then((async rr => {
+         if (null !== rr && void 0 !== rr && rr.presetCopy) {
+           const {
+             turnOffFailedPreset: Wr
+           } = await or.e(170).then((() => or(8864)));
+           await Wr(rr.presetCopy)
+         }
+       })).catch((rr => {
+         console.error("Failed to turn off the shader pack preset", rr)
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L166-L168` → after: `L35-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L35-L45) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L166-L168)

```diff
- 
-     function kw(ss, ws) {
-       return Qw(ss).includes(ws)
+     async function Er(rr, Wr) {
+       var or;
+       const mr = null === (or = await Xr.shaderPackPage.preload()) || void 0 === or ? void 0 : or.listing,
+         Zr = (0, Rr.e)();
+       mr && null !== Zr && await dr.e.reportShaderPackSession(rr, {
+         packId: mr.packId,
+         sourceHash: mr.sourceHash,
+         game: (0, Vr.c)(Wr, xr.v, "other"),
+         playSessionId: Zr,
+         visitSessionId: (0, gr.getVisitSessionId)()
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L173` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L67-L69) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L171-L173)

```diff
-     function Qw(ss) {
-       if (!(ss in bw)) throw new Error(`Invalid sound group ${ss}`);
-       return Object.keys(bw[ss].sounds)
+     function Xr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
+       (0, Vr.h)(rr, dr)
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L177-L179` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L72-L73) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L177-L179)

```diff
-     function lw(ss) {
-       let ws = Mw.get(ss);
-       return void 0 === ws && (ws = [...ow.keys()].filter((ws => ws.startsWith(ss))), Mw.set(ss, ws)), ws
+     function nr() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).setItem(gr, !0)
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L184-L195` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L76-L78) · [Before (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L184-L195)

```diff
-     function gw(ss) {
-       const ws = lw(ss),
-         Gs = ws[Math.floor(Math.random() * ws.length)];
-       if (ws.length > 1) {
-         const ws = function(ss, ws) {
-           const Gs = `${ws}\n${ss}`;
-           let us = mw.get(Gs);
-           return void 0 === us && (us = lw(ss).filter((ss => ow.get(ss).group === ws)), mw.set(Gs, us)), us
-         }(ss, ow.get(Gs).group);
-         ws.length > 1 ? Cw.set(Gs, ws) : Cw.delete(Gs)
-       }
-       return Gs
+     function Sr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
+       return (0, Vr.b)(rr, dr)
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L199-L220` → after: `L82-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/289.js#L82-L101) · [Before (L199-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/289.js#L199-L220)

```diff
-       return Cw.get(ss)
-     }
-   },
-   40181: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us,
-       h: () => cs
-     });
-     const us = "__default",
-       ns = ["end", "stop", "playerror"];
- 
-     function cs(ss, ws) {
-       const Gs = () => {
-         if (function(ss) {
-             return "loaded" === ss.state() && !ss.playing() && !ss._playLock
-           }(ss)) {
- ... (6 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.j;
+       const or = (0, Vr.b)(Wr, dr),
+         Xr = function(rr) {
+           const Wr = rr.getItem(Rr);
+           return "string" !== typeof Wr ? null : Wr
+         }(Wr),
+         nr = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).getItem(gr)
+         }(Wr);
+       let Sr;
+       return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
+           const xr = (0, mr.Zb)(rr),
+             Vr = (0, mr.Zb)(Wr),
+             Zr = (0, mr.Ub)(rr),
+             dr = (0, mr.Ub)(Wr);
+           return !(xr !== Vr || !or) || xr === Vr && Zr === dr
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L85` → after: `L4-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L4-L603) · [Before (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L4-L85)

```diff
-   40299: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       PartyStripFigures: () => Qs
-     });
-     var us = Gs(67),
-       ns = Gs(6509),
-       cs = Gs(37396),
-       Es = Gs(40304),
-       Ks = Gs(40334),
-       bs = Gs(6493),
-       os = Gs(987),
-       Zs = Gs(39585),
-       Us = Gs(39601),
-       Ps = Gs(6501);
- 
-     function xs(ss) {
- ... (66 more removed lines; see GitHub link above)
+   42289: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr,
+       e: () => Zr
+     });
+     var mr = or(2336);
+     let xr = !1;
+ 
+     function Vr() {
+       xr = !0
+     }
+ 
+     function Zr() {
+       xr && (xr = !1, (0, mr.d)())
+     }
+   },
+ ... (584 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L87-L89` → after: `L605-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L605-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L605-L609) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L87-L89)

```diff
-         people: ws,
-         onShown: Gs,
-         onStills: os
+         deadEId: Wr,
+         killerEId: or,
+         killerLifeformType: mr,
+         withItem: xr,
+         killstreak: Vr
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L91-L111` → after: `L611-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L611-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L611-L728) · [Before (L91-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L91-L111)

```diff
-       const Zs = (0, us.useRef)(null),
-         Us = (0, us.useRef)(Gs);
-       Us.current = Gs;
-       const Ps = (0, us.useRef)(!1),
-         xs = (0, us.useRef)(null),
-         Qs = ws.map((ss => Object.entries((0, ns.l)(ss.cosmetics)))),
-         Ms = JSON.stringify(Qs),
-         ls = (0, us.useMemo)((() => {
-           const ss = Qs.map(((ss, ws) => ({
-             cosmetics: ss,
-             size: 0 === ws ? bs.h : bs.k,
-             Sy: null,
-             animation: Es.i,
-             lift: bs.e
-           })));
-           return {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         killer: Kr({
+           eId: or,
+           lifeformType: mr
+         }),
+         victim: Kr({
+           eId: Wr
+         }),
+         withItem: xr,
+         killstreak: Vr
+       }
+     }
+ 
+     function Nr(rr) {
+       let {
+         killer: Wr,
+ ... (102 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L126-L148` → after: `L732-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L732-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L732-L745) · [Before (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L126-L148)

```diff
-       }), [Cs, Ms]), (0, ks.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: Zs
-       })
-     }))
-   },
-   40334: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs
-     });
-     var us = Gs(67),
-       ns = Gs(5103);
- 
-     function cs(ss, ws, Gs) {
-       const cs = (0, us.useRef)(null),
-         {
- ... (7 more removed lines; see GitHub link above)
+       },
+       hr = {
+         localPos() {
+           const rr = (0, gr.i)();
+           if (null === rr) return fr;
+           const Wr = rr.api.apiView;
+           for (let or = 0; or < 3; or++) wr[or] = dr.q.localPos(Wr, 0, or);
+           return wr
+         },
+         targetedBlockPos() {
+           const rr = (0, gr.i)();
+           if (null === rr || dr.q.targetBlockId(rr.api.apiView, 0) === dr.od) return null;
+           for (let Wr = 0; Wr < 3; Wr++) Or[Wr] = dr.q.targetBlock(rr.api.apiView, 0, Wr);
+           return Or
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L150-L157` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L747-L749) · [Before (L150-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L150-L157)

```diff
-       }), [ss, ws]), (0, us.useEffect)((() => {
-         Es <= 0 || Ks <= 0 || cs.current.resize(Es, Ks)
-       }), [Es, Ks]), (0, us.useEffect)((() => {
-         cs.current.show(Gs)
-       }), [Gs])
-     }
-   },
-   40304: (ss, ws, Gs) => {
+       }
+   },
+   41939: (rr, Wr, or) => {
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L161-L164` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L753-L758) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L161-L164)

```diff
-       i: () => bs
-     });
-     var us = Gs(40317),
-       ns = Gs(40311);
+       g: () => dr
+     });
+     var mr = or(1398),
+       xr = or(41910);
+     const Vr = new TextDecoder,
+       Zr = new TextEncoder;
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L167-L174` → after: `L761-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L761-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L761-L767) · [Before (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L167-L174)

```diff
-       let [Gs, us, ns] = ss;
-       return [0, .5, 1].map((ss => ({
-         timeFraction: ss,
-         rotation: {
-           nu: "catmull-rom-spline",
-           point: [Gs, us, ns + (.5 === ss ? ws : 0)]
-         }
-       })))
+       const or = rr.queries.entityName(Wr);
+       if (or === xr.Tc) return;
+       const Zr = rr.memoryData(rr.scratch(), 4 + or, 4, "entity_name's answer");
+       if (!Zr) return;
+       const dr = Zr.getUint32(0, !0),
+         Rr = Vr.decode(new Uint8Array(Zr.buffer, Zr.byteOffset + 4, or));
+       return (0, mr.d)(Rr, !1, dr === xr._d ? null : dr)
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L178-L216` → after: `L771-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L771-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L771-L980) · [Before (L178-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L178-L216)

```diff
-       return {
-         iG: 3200,
-         loop: !0,
-         wu: {
-           Root: {
-             timeline: [0, .5, 1].map((ss => ({
-               timeFraction: ss,
-               position: {
-                 nu: "catmull-rom-spline",
-                 point: [0, .5 === ss ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ss => ({
-               timeFraction: ss,
- ... (23 more removed lines; see GitHub link above)
+       const mr = Zr.encode(or);
+       if (mr.length > xr.Ib) return !1;
+       const Vr = rr.memoryView(Uint8Array, rr.scratch(), mr.length, "has_effect's name");
+       return !!Vr && (Vr.set(mr), 1 === rr.queries.hasEffect(Wr, mr.length))
+     }
+ 
+     function gr(rr, Wr, or, mr) {
+       const Zr = rr.queries.blockData(Wr, or, mr);
+       if (Zr === xr.Tc) return;
+       const dr = rr.memoryView(Uint8Array, rr.scratch(), Zr, "block_data's answer");
+       return dr ? JSON.parse(Vr.decode(dr)) : void 0
+     }
+   },
+   41926: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Qr,
+ ... (194 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L221` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L985-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L985-L988) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L221)

```diff
-     const us = new WeakMap;
+     var mr = or(423),
+       xr = or(11931);
+     const Vr = new Set(xr.m),
+       Zr = new Map;
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L224-L229` → after: `L991-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L991-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/290.js#L991-L994) · [Before (L224-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/290.js#L224-L229)

```diff
-       return us.set(ss, ws), ss
-     }
- 
-     function cs(ss) {
-       var ws;
-       return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
+       let or = Zr.get(Wr);
+       void 0 === or && (or = new Map, Zr.set(Wr, or));
+       let xr = or.get(rr);
+       return void 0 === xr && (xr = `${rr}${(0,mr.x)(Wr)}`, or.set(rr, xr)), xr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L9` → after: `L4-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L4-L201) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L4-L9)

```diff
-   57018: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       PostMatchWinners: () => xs
-     });
-     var us = Gs(67),
-       ns = Gs(1294),
+   40329: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       c: () => Rr
+     });
+     var mr = or(1776),
+       xr = or(2347),
+       Vr = or(2321);
+     const Zr = 1e4;
+     let dr = 0;
+ 
+     function Rr(rr) {
+       const Wr = ++dr;
+       return new Promise((or => {
+         const dr = Wr => {
+             Rr(), clearTimeout(gr), !1 === (null === Wr || void 0 === Wr ? void 0 : Wr.ok) && (0, mr.reportAnalyticsClick)({
+ ... (182 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L19` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L203-L209) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L11-L19)

```diff
-       Es = Gs(37396),
-       Ks = Gs(40304),
-       bs = Gs(40334),
-       os = Gs(2365),
-       Zs = Gs(40642),
-       Us = Gs(40647),
-       Ps = Gs(1481);
-     const xs = (0, us.memo)((function(ss) {
-       var ws, Gs;
+       Zr = or(2016),
+       dr = or(1733),
+       Rr = or(1743),
+       gr = or(1644),
+       Xr = or(1425);
+ 
+     function nr(rr) {
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L21` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L211-L214) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L21)

```diff
-         view: ns
+         label: Wr,
+         icon: or,
+         placeholder: xr,
+         onSubmit: nr
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L23-L41` → after: `L216-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L216-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L216-L238) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L23-L41)

```diff
-       const xs = (0, os.f)("players"),
-         qs = (0, us.useRef)(null),
-         ks = ns.winners.slice(0, (0, Zs.s)(ns)),
-         Qs = ns.winners.length - ks.length,
-         Ms = (0, us.useMemo)((() => ks.map((ss => ({
-           cosmetics: (0, Zs.d)(ss, xs.byId),
-           size: 1.15,
-           Sy: null,
-           animation: Ks.i
-         })))), [ns.Qo]),
-         ls = (0, us.useMemo)((() => ({
-           figures: Ms,
-           shown: Ms.map((() => !0))
-         })), [Ms]);
-       return (0, bs.d)(qs, Es.f, ls), (0, Ps.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       const Sr = (0, mr.useRef)(null),
+         [Er, Br] = (0, mr.useState)(""),
+         [Nr, Ur] = (0, mr.useState)("Enter"),
+         [zr, Dr] = (0, mr.useState)(null);
+       (0, mr.useEffect)((() => {
+         if ("Success" !== Nr && "Error" !== Nr) return;
+         const rr = setTimeout((() => {
+           "Success" === Nr && Sr.current && (Sr.current.value = "", Br("")), Ur("Enter")
+         }), "Success" === Nr ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(rr)
+         }
+       }), [Nr]);
+       const pr = () => {
+         const rr = Er.trim();
+         "" !== rr && "Enter" === Nr && (Ur("Loading"), nr(rr).then((rr => {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L43-L64` → after: `L240-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L240-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L240-L265) · [Before (L43-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L43-L64)

```diff
-         children: [(0, Ps.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, Ps.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: qs
-           })
-         }), (0, Ps.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: ks.map((ss => (0, Ps.jsxs)("div", {
-             className: cs()("PostMatchWinnersName", {
-               IsLocal: ss.isLocal
-             }),
-             children: [(0, Ps.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ss.name
-             }), (0, Ps.jsx)(Us.b, {
- ... (6 more removed lines; see GitHub link above)
+         children: [(0, Xr.jsxs)("div", {
+           className: Vr()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Nr}`),
+           children: ["Loading" === Nr && (0, Xr.jsx)(Rr.d, {}), "Success" === Nr && (0, Xr.jsx)(gr.e, {
+             name: "check"
+           }), "Error" === Nr && zr]
+         }), (0, Xr.jsxs)("div", {
+           className: "PlayerSearch",
+           children: [(0, Xr.jsx)(Zr.e, {
+             className: "PlayerSearchInput",
+             domRef: Sr,
+             maxLength: 32,
+             placeholderText: xr,
+             ariaLabel: xr,
+             stopPropagation: !1,
+             onValueChange: rr => {
+               Br(rr)
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L67-L69` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L268-L270) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L67-L69)

```diff
-     }))
-   },
-   40334: (ss, ws, Gs) => {
+     }
+   },
+   40574: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L73-L74` → after: `L274-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L274-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L274-L676) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L73-L74)

```diff
-     var us = Gs(67),
-       ns = Gs(5103);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1329),
+       dr = or(1644),
+       Rr = or(1425);
+     const gr = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Xr = ["unlisted", "public", "whitelist", "private"];
+ 
+     function nr(rr) {
+       let {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L77-L85` → after: `L679-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L679-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L679-L719) · [Before (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L77-L85)

```diff
-       const cs = (0, us.useRef)(null),
-         {
-           width: Es,
-           height: Ks
-         } = (0, ns.e)(ss);
-       (0, us.useEffect)((() => {
-         const Gs = ws(ss.current);
-         return cs.current = Gs, () => {
-           Gs.close(), cs.current = null
+       const xr = [],
+         Vr = [],
+         Zr = [];
+       for (const dr of rr) !dr.isError && dr.name && ("inGame" === dr.location.status && dr.location.inLobbyName === Wr || mr(or, dr.name) ? Vr.push({
+         friend: dr,
+         place: "here"
+       }) : "offline" === dr.location.status ? Zr.push({
+         friend: dr,
+         place: "offline"
+       }) : xr.push({
+         friend: dr,
+         place: "online"
+       }));
+       return [...xr, ...Vr, ...Zr]
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L87-L94` → after: `L721-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L721-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L721-L732) · [Before (L87-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L87-L94)

```diff
-       }), [ss, ws]), (0, us.useEffect)((() => {
-         Es <= 0 || Ks <= 0 || cs.current.resize(Es, Ks)
-       }), [Es, Ks]), (0, us.useEffect)((() => {
-         cs.current.show(Gs)
-       }), [Gs])
-     }
-   },
-   40304: (ss, ws, Gs) => {
+       }
+       return {
+         ...rr,
+         whitelist: rr.whitelist.filter((rr => !mr(Wr, rr)))
+       }
+     }
+ 
+     function gr(rr, Wr) {
+       const or = [];
+       for (let mr = 0; mr < rr.length; mr += Wr) or.push(rr.slice(mr, mr + Wr));
+       return or
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L166` → after: `L735-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L735-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/291.js#L735-L763) · [Before (L97-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/291.js#L97-L166)

```diff
-       e: () => Us,
-       i: () => bs
-     });
-     var us = Gs(40317),
-       ns = Gs(40311);
- 
-     function cs(ss, ws) {
-       let [Gs, us, ns] = ss;
-       return [0, .5, 1].map((ss => ({
-         timeFraction: ss,
-         rotation: {
-           nu: "catmull-rom-spline",
-           point: [Gs, us, ns + (.5 === ss ? ws : 0)]
-         }
-       })))
-     }
- ... (54 more removed lines; see GitHub link above)
+       f: () => Vr,
+       h: () => xr,
+       k: () => mr,
+       l: () => gr,
+       o: () => Zr,
+       s: () => Rr
+     })
+   },
+   40804: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr
+     });
+     var mr = or(68),
+       xr = or(3951);
+ 
+     function Vr() {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L4-L8)

```diff
-   40322: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Ks,
-       c: () => Es,
-       d: () => ns
+   41191: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => gW
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L10-L55` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L8-L55) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L10-L55)

```diff
-     const us = 1024,
-       ns = 16,
-       cs = 36e4;
-     class Es {
-       constructor(ss) {
-         this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ss = 0; ss < this.boneCount; ss++)
-           if (0 !== this.touched[ss])
-             for (let ws = 3 * ss; ws < 3 * ss + 3; ws++) {
-               const ss = this.rotation[ws],
-                 Gs = this.position[ws],
-                 Es = this.scale[ws];
-               ss >= -36e4 && ss <= cs || (this.rotation[ws] = bs(ss, cs)), Gs >= -1024 && Gs <= us || (this.position[ws] = bs(Gs, us)), Es >= -ns && Es <= ns || (this.scale[ws] = bs(Es, ns, 1))
-             }
- ... (30 more removed lines; see GitHub link above)
+     or(8652);
+     var mr = or(68),
+       xr = or(41195),
+       Vr = or(41502),
+       Zr = or(41614),
+       dr = or(41660),
+       Rr = or(41667),
+       gr = or(41782),
+       Xr = or(41790),
+       nr = or(41374),
+       Sr = or(41457),
+       Er = or(41794),
+       Br = or(41805),
+       Nr = or(41816);
+ 
+     function Ur(rr) {
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L57-L63` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L57-L71) · [Before (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L57-L63)

```diff
-       clear() {
-         for (let ss = 0; ss < this.touchedCount; ss++) {
-           const ws = this.touchedBones[ss];
-           this.touched[ws] = 0, this.overrides[ws] = 0, this.boneWeight[ws] = 0;
-           for (let ss = 3 * ws; ss < 3 * ws + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
-         }
-         this.touchedCount = 0
+       const zr = [xr / 2, Vr / 2, Zr / 2],
+         Dr = Ur.reduce(((rr, Wr, or) => rr.concat(Wr * zr[or % 3])), []),
+         pr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Br.c.DEFAULTSIDE,
+         Kr = rr.faceUV || new Array(6),
+         Lr = rr.faceColors,
+         lr = [];
+       for (let Br = 0; Br < 6; Br++) void 0 === Kr[Br] && (Kr[Br] = new nr.l(0, 0, 1, 1)), Lr && void 0 === Lr[Br] && (Lr[Br] = new Sr.e(1, 1, 1, 1));
+       for (let nr = 0; nr < 6; nr++)
+         if (mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), Lr)
+           for (let rr = 0; rr < 4; rr++) lr.push(Lr[nr].r, Lr[nr].g, Lr[nr].b, Lr[nr].a);
+       Br.c._ComputeSides(pr, Dr, Wr, or, mr, rr.frontUVs, rr.backUVs);
+       const Qr = new Br.c;
+       if (Qr.indices = Wr, Qr.positions = Dr, Qr.normals = or, Qr.uvs = mr, Lr) {
+         const rr = pr === Br.c.DOUBLESIDE ? lr.concat(lr) : lr;
+         Qr.colors = rr
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L67-L69` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L76-L81) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L67-L69)

```diff
-     function bs(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(ss) ? Gs : Math.min(ws, Math.max(-ws, ss))
+     function zr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = new Er.e(rr, or);
+       Wr.sideOrientation = Er.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
+       return Ur(Wr).applyToMesh(mr, Wr.updatable), mr
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L71-L75` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L83-L89) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L71-L75)

```diff
-   },
-   40317: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => bs,
-       g: () => Ks
+     let Dr = !1;
+     Dr || (Dr = !0, Br.c.CreateBox = Ur, Er.e.CreateBox = function(rr, Wr) {
+       return zr(rr, {
+         size: Wr,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L77-L80` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L91-L93) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L77-L80)

```diff
-     var us = Gs(40331),
-       ns = Gs(418),
-       cs = Gs(2269),
-       Es = Gs(40322);
+     var pr = or(41835),
+       Kr = or(41544),
+       Lr = or(41230);
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L83-L101` → after: `L96-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L96-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L96-L120) · [Before (L83-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L83-L101)

```diff
-       if ("iG" in ss) return Fs.createAnimationScript(ss);
-       return new Zs(ss).createAnimationScript()
-     }
- 
-     function bs(ss, ws, Gs, ns) {
-       const cs = ss.iG <= 0 ? 1 : ws + Gs * Math.max(0, ns) / ss.iG;
-       return ss.su === us.l.LoopOnLastFrame ? cs % 1 : ss.su === us.l.NoLoop && cs >= 1 ? null : Math.min(1, cs)
-     }
-     class os {
-       createAnimationScript(ss) {
-         const {
-           iG: ws,
-           loop: Gs,
-           wu: us
-         } = ss;
-         return {
- ... (3 more removed lines; see GitHub link above)
+       const Wr = [],
+         or = [],
+         mr = rr.lines,
+         xr = rr.colors,
+         Vr = [];
+       let Zr = 0;
+       for (let Rr = 0; Rr < mr.length; Rr++) {
+         const rr = mr[Rr];
+         for (let mr = 0; mr < rr.length; mr++) {
+           const {
+             x: dr,
+             y: gr,
+             z: Xr
+           } = rr[mr];
+           if (or.push(dr, gr, Xr), xr) {
+             const rr = xr[Rr],
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L104-L113` → after: `L123-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L123-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L123-L142) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L104-L113)

```diff
-       createLoopMode(ss) {
-         switch (ss) {
-           case !1:
-             return us.l.NoLoop;
-           case !0:
-             return us.l.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return us.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${ss}`)
+       const dr = new Br.c;
+       return dr.indices = Wr, dr.positions = or, xr && (dr.colors = Vr), dr
+     }
+ 
+     function Qr(rr) {
+       const Wr = rr.dashSize || 3,
+         or = rr.gapSize || 1,
+         mr = rr.dashNb || 200,
+         xr = rr.points,
+         Vr = [],
+         Zr = [],
+         dr = nr.j.Zero();
+       let Rr, gr, Xr, Sr = 0,
+         Er = 0;
+       for (Xr = 0; Xr < xr.length - 1; Xr++) xr[Xr + 1].subtractToRef(xr[Xr], dr), Sr += dr.length();
+       const Nr = Sr / mr,
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L115-L118` → after: `L144-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L144-L159) · [Before (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L115-L118)

```diff
-       createNodeSkeletonAnimationScript(ss) {
-         if (null === ss) return null;
-         const ws = {};
-         for (const Gs in ss) {
+       const zr = new Br.c;
+       return zr.positions = Vr, zr.indices = Zr, zr
+     }
+ 
+     function Fr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = Wr.instance,
+         xr = Wr.lines,
+         Vr = Wr.colors;
+       if (mr) {
+         const rr = mr.getVerticesData(Kr.p.PositionKind);
+         let Wr, or;
+         Vr && (Wr = mr.getVerticesData(Kr.p.ColorKind));
+         let Zr = 0,
+           dr = 0;
+         for (let mr = 0; mr < xr.length; mr++) {
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L120` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L161) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L120)

```diff
-           ws[Gs] = this.createNodeAnimationScript(us)
+           for (let xr = 0; xr < Rr.length; xr++) rr[Zr] = Rr[xr].x, rr[Zr + 1] = Rr[xr].y, rr[Zr + 2] = Rr[xr].z, Vr && Wr && (or = Vr[mr], Wr[dr] = or[xr].r, Wr[dr + 1] = or[xr].g, Wr[dr + 2] = or[xr].b, Wr[dr + 3] = or[xr].a, dr += 4), Zr += 3
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L122` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L163) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L122)

```diff
-         return ws
+         return mr.updateVerticesData(Kr.p.PositionKind, rr, !1, !1), Vr && Wr && mr.updateVerticesData(Kr.p.ColorKind, Wr, !1, !1), mr.refreshBoundingInfo(), mr
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L124-L132` → after: `L165-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L165-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L165-L203) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L124-L132)

```diff
-       createNodeAnimationScript(ss) {
-         const {
-           timeline: ws
-         } = ss, Gs = ws.filter((ss => Number.isFinite(ss.timeFraction)));
-         return Gs.sort(((ss, ws) => ss.timeFraction - ws.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(Gs, "rotation", xs),
-           position: this.createTimelineFromKeyframes(Gs, "position", ks),
-           scale: this.createTimelineFromKeyframes(Gs, "scale", ks, Ms)
-         }
+       const Zr = !!Vr,
+         dr = new pr.e(rr, or, null, void 0, void 0, Zr, Wr.useVertexAlpha, Wr.material);
+       return lr(Wr).applyToMesh(dr, Wr.updatable), dr
+     }
+ 
+     function ar(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = Wr.colors ? [Wr.colors] : null;
+       return Fr(rr, {
+         lines: [Wr.points],
+         updatable: Wr.updatable,
+         instance: Wr.instance,
+         colors: mr,
+         useVertexAlpha: Wr.useVertexAlpha,
+         material: Wr.material
+       }, or)
+ ... (23 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L134-L141` → after: `L205-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L205-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L205-L314) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L134-L141)

```diff
-       createTimelineFromKeyframes(ss, ws, Gs) {
-         let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
-         const ns = [];
-         for (const os of ss) {
-           const ss = os[ws];
-           if (ss) {
-             const ws = this.createAnimationFrameWithoutPrecomputes(os.timeFraction, ss, us);
-             Us(ws) && ns.push(ws)
+       const dr = new pr.e(rr, or, null, void 0, void 0, void 0, Wr.useVertexAlpha, Wr.material);
+       return Qr(Wr).applyToMesh(dr, Wr.updatable), dr._creationDataStorage = new Er.h, dr._creationDataStorage.dashSize = Zr, dr._creationDataStorage.gapSize = Vr, dr
+     }
+     let Ar = !1;
+     Ar || (Ar = !0, Br.c.CreateLineSystem = lr, Br.c.CreateDashedLines = Qr, Er.e.CreateLines = function(rr, Wr) {
+       return ar(rr, {
+         points: Wr,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, Er.e.CreateDashedLines = function(rr, Wr, or, mr, xr) {
+       return Cr(rr, {
+         points: Wr,
+         dashSize: or,
+         gapSize: mr,
+         dashNb: xr,
+ ... (94 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L144-L154` → after: `L458-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L458-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L144-L154)

```diff
-         const cs = [];
-         for (let os = 0; os < ns.length; os++) {
-           var Es, Ks, bs;
-           const ss = ns[os],
-             ws = null !== (Es = ns[os - 1]) && void 0 !== Es ? Es : ss,
-             us = null !== (Ks = ns[os + 1]) && void 0 !== Ks ? Ks : ss,
-             Zs = null !== (bs = ns[os + 2]) && void 0 !== bs ? bs : us;
-           cs.push({
-             ...ss,
-             ...Gs(ws.post, ws.timeFraction, ss.post, ss.timeFraction, us.pre, us.timeFraction, Zs.pre, Zs.timeFraction)
-           })
+         return Cr.current = Wr, Wr.engine.runRenderLoop((() => {
+           const rr = Wr.camera;
+           rr.fov !== Wr.targetFieldOfView && (rr.fov += (Wr.targetFieldOfView - rr.fov) * (rr.fov > Wr.targetFieldOfView ? .3 : .2), Math.abs(Wr.targetFieldOfView - rr.fov) < 5e-4 && (rr.fov = Wr.targetFieldOfView), Wr.needsRender = !0), Wr.needsRender && (Wr.xx.render(), Wr.need … [truncated]
+         })), () => {
+           Cr.current = null, Wr.engine.dispose()
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L156-L170` → after: `L464-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L464-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L464-L487) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L156-L170)

```diff
-         return cs
-       }
-       createAnimationFrameWithoutPrecomputes(ss, ws, Gs) {
-         let us, ns, cs = null;
-         var Es;
-         if ("object" === typeof ws && "point" in ws) cs = null !== (Es = ws.nu) && void 0 !== Es ? Es : null, us = ws.point, ns = ws.point;
-         else if ("object" === typeof ws && "pre" in ws) {
-           var Ks;
-           cs = null !== (Ks = ws.nu) && void 0 !== Ks ? Ks : null, us = ws.pre, ns = ws.post
-         } else us = ws, ns = ws;
-         return {
-           timeFraction: ss,
-           nu: this.createLerpMode(cs),
-           pre: Gs(us),
-           post: Gs(ns)
+       }), []), (0, mr.useEffect)((() => {
+         const rr = ar.current;
+         if (!rr) return;
+         const Wr = () => {
+             VW.current = !1, oW(document.pointerLockElement === rr)
+           },
+           or = () => {
+             VW.current && (VW.current = !1, xW(!1))
+           },
+           mr = Wr => {
+             const or = !IW.current.canLock && document.activeElement === rr && 0 !== (1 & Wr.buttons);
+             if (document.pointerLockElement !== rr && !or) return;
+             const mr = IW.current.mouseSensitivity * Ir.h;
+             AW((rr => function(rr, Wr, or) {
+               const mr = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L172-L175` → after: `L489-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L489-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L489-L654) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L172-L175)

```diff
-       }
-       createLerpMode(ss) {
-         return null === ss ? us.k.Linear : os.LERP_MODE_SCHEMA_MAPPING[ss]
-       }
+       }), []), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && 0 !== Ar.width && 0 !== Ar.height && (rr.engine.resize(), rr.needsRender = !0)
+       }), [Ar.width, Ar.height]), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && (rr.targetFieldOfView = cW * (KW ? Jr : 1))
+       }), [cW, KW]), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && function(rr, Wr, or, mr) {
+           const xr = [],
+             Vr = [],
+             Zr = [],
+             dr = [];
+           for (let Rr = 0; Rr < Wr.count; Rr++) {
+             const rr = Wr.values[Rr],
+               gr = (0, Gr.w)(rr, or, mr);
+ ... (150 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L177-L222` → after: `L656-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L656-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L656-L671) · [Before (L177-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L177-L222)

```diff
-     os.LERP_MODE_SCHEMA_MAPPING = {
-       linear: us.k.Linear,
-       "catmull-rom-spline": us.k.CatmullRomSpline
-     };
-     class Zs {
-       constructor(ss) {
-         this.animationSchema = ss
-       }
-       createAnimationScript() {
-         const {
-           animation_length: ss,
-           loop: ws,
-           bones: Gs
-         } = this.animationSchema;
-         return {
-           iG: Math.round(1e3 * ss),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function XW(rr) {
+       let {
+         heading: Wr,
+         pitch: or,
+         onViewFrom: xr,
+         onTurn: Vr,
+         onFlip: Zr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Or.v)(), Rr = (0, mr.useRef)(null), gr = NW({
+         heading: Wr,
+         pitch: or
+       }), Xr = UW(Wr), nr = FW(gr, Xr), Sr = xW + VW + 2, Er = mW.flatMap((rr => [1, -1].map((Wr => {
+         const or = lW(rr.direction, Wr);
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L224-L226` → after: `L673-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L673-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L673-L678) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L224-L226)

```diff
-           rotation: this.createAnimationTimeline(null !== ws && void 0 !== ws ? ws : null, Cs, xs, !0),
-           position: this.createAnimationTimeline(null !== Gs && void 0 !== Gs ? Gs : null, gs, ks, !1),
-           scale: this.createAnimationTimeline(null !== us && void 0 !== us ? us : null, Qs, ks, !1)
+           ...rr,
+           sign: Wr,
+           direction: or,
+           endX: Sr + QW(or, Xr) * xW,
+           endY: Sr - QW(or, nr) * xW,
+           depth: QW(or, gr)
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L228-L250` → after: `L680-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L680-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L680-L697) · [Before (L228-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L228-L250)

```diff
-       }
-       createAnimationTimeline(ss, ws, Gs, us) {
-         if (null === ss) return [];
-         (Array.isArray(ss) || "number" === typeof ss) && (ss = {
-           "0.0": ss
-         });
-         const ns = Object.entries(ss).map((ss => {
-           let [Gs, us] = ss;
-           const ns = Number(Gs) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(ns, us, ws)
-         })).filter(Us);
-         ns.sort(((ss, ws) => ss.timeFraction - ws.timeFraction)), us && function(ss) {
-           for (let ws = 1; ws < ss.length; ws++) {
-             const Gs = ss[ws - 1].post,
-               us = ss[ws],
-               ns = rs(us.pre),
- ... (7 more removed lines; see GitHub link above)
+       })))).sort(((rr, Wr) => Wr.depth - rr.depth));
+       return (0, vr.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+         width: 2 * Sr,
+         height: 2 * Sr,
+         "aria-hidden": !0,
+         onPointerDown: rr => {
+           var Wr, or;
+           rr.currentTarget.setPointerCapture(rr.pointerId);
+           const mr = rr.target,
+             xr = mr.getAttribute("data-end");
+           Rr.current = {
+             pointerId: rr.pointerId,
+             x: rr.clientX,
+             y: rr.clientY,
+             travel: 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L252-L262` → after: `L699-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L699-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L699-L760) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L252-L262)

```diff
-         }(ns);
-         const cs = [];
-         for (let os = 0; os < ns.length; os++) {
-           var Es, Ks, bs;
-           const ss = ns[os],
-             ws = null !== (Es = ns[os - 1]) && void 0 !== Es ? Es : ss,
-             us = null !== (Ks = ns[os + 1]) && void 0 !== Ks ? Ks : ss,
-             Zs = null !== (bs = ns[os + 2]) && void 0 !== bs ? bs : us;
-           cs.push({
-             ...ss,
-             ...Gs(ws.post, ws.timeFraction, ss.post, ss.timeFraction, us.pre, us.timeFraction, Zs.pre, Zs.timeFraction)
+         },
+         onPointerMove: rr => {
+           const Wr = Rr.current;
+           if (null === Wr || Wr.pointerId !== rr.pointerId) return;
+           const or = rr.clientX - Wr.x,
+             mr = rr.clientY - Wr.y;
+           Wr.x = rr.clientX, Wr.y = rr.clientY, Wr.travel += Math.abs(or) + Math.abs(mr), Wr.travel >= RW && Vr(or, mr)
+         },
+         onPointerUp: rr => {
+           const Wr = Rr.current;
+           Rr.current = null, null === Wr || Wr.pointerId !== rr.pointerId || Wr.travel >= RW || (null !== Wr.side ? xr(Wr.side) : Wr.isOnMiddle && Zr())
+         },
+         onPointerCancel: () => {
+           Rr.current = null
+         },
+         children: [Er.map(((rr, Wr) => {
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L264` → after: `L762-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L762-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L762-L781) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L264)

```diff
-         }
+         })]
+       })
+     }
+ 
+     function nW(rr) {
+       var Wr, or, mr;
+       const {
+         chunkGridOrigin: xr,
+         camera: Vr
+       } = rr;
+       if (null === xr) return;
+       const Zr = [Vr.position.x, Vr.position.y, Vr.position.z],
+         dr = [0, 2].map((rr => Math.floor((Zr[rr] + xr[rr]) / wr.c.Gn))),
+         Rr = rr.chunkGridCentre;
+       if (null !== Rr && Rr.every(((rr, Wr) => rr === dr[Wr]))) return;
+       const nr = null === (Wr = null === (or = rr.chunkGrid) || void 0 === or ? void 0 : or.isVisible) || void 0 === Wr || Wr;
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L266-L280` → after: `L783-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L783-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L783-L797) · [Before (L266-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L266-L280)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(ss, ws, Gs) {
-         let us, ns, cs = null;
-         if ("object" === typeof ws && "post" in ws) {
-           var Es;
-           cs = null !== (Es = ws.lerp_mode) && void 0 !== Es ? Es : null, ns = Gs(ws.post), us = void 0 !== ws.pre ? Gs(ws.pre) : ns
-         } else {
-           const ss = Gs(ws);
-           ns = ss, us = ss
-         }
-         return {
-           timeFraction: ss,
-           nu: this.createLerpMode(cs),
-           pre: us,
-           post: ns
+       })), Br = -xr[1], Nr = [];
+       for (const gr of Er) Nr.push([new Xr.l(Sr[0], Br, gr), new Xr.l(Sr[Sr.length - 1], Br, gr)]);
+       for (const gr of Sr) Nr.push([new Xr.l(gr, Br, Er[0]), new Xr.l(gr, Br, Er[Er.length - 1])]);
+       const Ur = Fr("Heatmap3DChunkGrid", {
+         lines: Nr
+       }, rr.xx);
+       Ur.color = new gr.d(.45, .6, .78), Ur.nH = !1, Ur.isVisible = nr, rr.chunkGrid = Ur, rr.chunkGridCentre = dr, rr.needsRender = !0
+     }
+ 
+     function SW(rr, Wr, or, mr) {
+       rr.DH("matrix", function(rr, Wr) {
+         const or = new Float32Array(16 * Wr);
+         for (let mr = 0; mr < Wr; mr++) {
+           const Wr = 16 * mr;
+           or[Wr] = 1, or[Wr + 5] = 1, or[Wr + 10] = 1, or[Wr + 12] = rr[3 * mr], or[Wr + 13] = rr[3 * mr + 1], or[Wr + 14] = rr[3 * mr + 2], or[Wr + 15] = 1
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L282-L285` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L799-L800) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L282-L285)

```diff
-       }
-       createLerpMode(ss) {
-         return null === ss ? us.k.Linear : Zs.LERP_MODE_SCHEMA_MAPPING[ss]
-       }
+         return or
+       }(Wr, mr), 16, !0), rr.DH("color", or, 4, !0), rr.isVisible = mr > 0
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L289` → after: `L804-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L804-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L804-L831) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L289)

```diff
-       return Number.isFinite(ss.timeFraction) && Ps(ss.pre) && Ps(ss.post)
+       const {
+         camera: Wr,
+         translucent: or
+       } = rr, mr = [Wr.position.x, Wr.position.y, Wr.position.z], xr = rr.translucentSortedFrom;
+       if (null !== xr && Math.hypot(mr[0] - xr[0], mr[1] - xr[1], mr[2] - xr[2]) < sr) return;
+       rr.translucentSortedFrom = mr;
+       const Vr = new Float64Array(or.count),
+         Zr = new Uint32Array(or.count);
+       for (let gr = 0; gr < or.count; gr++) {
+         const rr = or.KE[3 * gr] - mr[0],
+           Wr = or.KE[3 * gr + 1] - mr[1],
+           xr = or.KE[3 * gr + 2] - mr[2];
+         Vr[gr] = rr * rr + Wr * Wr + xr * xr, Zr[gr] = gr
+       }
+       Zr.sort(((rr, Wr) => Vr[Wr] - Vr[rr]));
+       const dr = new Float32Array(3 * or.count),
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L293` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L835) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L293)

```diff
-       return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
+       return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L296-L305` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L838-L839) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L296-L305)

```diff
-     function xs(ss, ws, Gs, us, ns, cs, Es, Ks) {
-       const bs = cs - ws,
-         os = cs - us,
-         Zs = Ks - us,
-         Us = [null, null, null];
-       for (let Ps = 0; Ps < Us.length; Ps++) Us[Ps] = qs(ss[Ps], Gs[Ps], ns[Ps], Es[Ps], bs, Zs);
-       return {
-         cu: os,
-         Eu: Us
-       }
+     function UW(rr) {
+       return [Math.cos(rr), 0, -Math.sin(rr)]
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L308` → after: `L842-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L842-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L842-L860) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L308)

```diff
-     function qs(ss, ws, Gs, us, cs, Es) {
+     function zW(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: rW,
+         pitch: WW
+       };
+       const xr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
+         Vr = NW(mr),
+         Zr = UW(mr.heading),
+         dr = FW(Vr, Zr),
+         Rr = Math.tan(or / 2),
+         gr = Rr * Wr;
+       let Xr = 1;
+       for (const nr of [-xr[0] / 2, xr[0] / 2])
+         for (const rr of [-xr[1] / 2, xr[1] / 2])
+           for (const Wr of [-xr[2] / 2, xr[2] / 2]) {
+             const or = [nr, rr, Wr],
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L310-L312` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L862-L864) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L310-L312)

```diff
-         Ku: ns.b.computeShortestRotation(ss, Gs) / cs,
-         ju: ns.b.computeShortestRotation(ws, us) / Es,
-         delta: ns.b.computeShortestRotation(ws, Gs)
+         position: LW([rr.min[0] + xr[0] / 2, rr.min[1] + xr[1] / 2, rr.min[2] + xr[2] / 2], lW(Vr, -Xr * oW)),
+         heading: mr.heading,
+         pitch: mr.pitch
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L325` → after: `L868-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L868-L872) · [Before (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L316-L325)

```diff
-     function ks(ss, ws, Gs, us, ns, cs, Es, Ks) {
-       const bs = cs - ws,
-         os = cs - us,
-         Zs = Ks - us,
-         Us = [null, null, null];
-       for (let Ps = 0; Ps < Us.length; Ps++) Us[Ps] = {
-         Ku: (ns[Ps] - ss[Ps]) / bs,
-         ju: (Es[Ps] - Gs[Ps]) / Zs,
-         delta: ns[Ps] - Gs[Ps]
-       };
+     function DW(rr, Wr, or) {
+       const mr = KW(rr),
+         xr = KW(or),
+         Vr = LW(rr.position, lW(Wr, -1)),
+         Zr = [0, 1, 2].reduce(((rr, Wr) => LW(rr, lW(xr[Wr], QW(Vr, mr[Wr])))), [0, 0, 0]);
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L327-L328` → after: `L874-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L874-L876) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L327-L328)

```diff
-         cu: os,
-         Eu: Us
+         position: LW(Wr, Zr),
+         heading: or.heading,
+         pitch: or.pitch
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L333` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L881) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L333)

```diff
-       return Ms("number" === typeof ss ? [ss, ss, ss] : ss)
+       return lW(LW(rr.min, rr.max), .5)
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L337` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L885-L887) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L337)

```diff
-       return [ls(ss[0]), ls(ss[1]), ls(ss[2])]
+       const Wr = NW(rr),
+         or = UW(rr.heading);
+       return [Wr, or, FW(Wr, or)]
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L340-L341` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L890-L891) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L340-L341)

```diff
-     function ls(ss) {
-       return Number.isFinite(ss) ? Math.min(Es.d, Math.max(-Es.d, ss)) : ss
+     function LW(rr, Wr) {
+       return [rr[0] + Wr[0], rr[1] + Wr[1], rr[2] + Wr[2]]
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L344-L346` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L894-L895) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L344-L346)

```diff
-     function Cs(ss) {
-       const [ws, Gs, us] = ss, Es = -(0, cs.l)(ws), Ks = -(0, cs.l)(Gs), bs = (0, cs.l)(us), os = ns.b.quaternionFromEulerZYX(Es, Ks, bs);
-       return ns.b.eulerYXZFromQuaternion(os)
+     function lW(rr, Wr) {
+       return [rr[0] * Wr, rr[1] * Wr, rr[2] * Wr]
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L354-L355` → after: `L898-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L898-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L898-L930) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L354-L355)

```diff
-     function gs(ss) {
-       return [-ss[0] * ms, ss[1] * ms, ss[2] * ms]
+     function QW(rr, Wr) {
+       return rr[0] * Wr[0] + rr[1] * Wr[1] + rr[2] * Wr[2]
+     }
+ 
+     function FW(rr, Wr) {
+       return [rr[1] * Wr[2] - rr[2] * Wr[1], rr[2] * Wr[0] - rr[0] * Wr[2], rr[0] * Wr[1] - rr[1] * Wr[0]]
+     }
+   },
+   40532: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Xr,
+       e: () => mr,
+       h: () => xr,
+       i: () => Sr,
+       k: () => nr,
+       l: () => dr,
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L359-L360` → after: `L934-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L934-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L934-L940) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L359-L360)

```diff
-       const [ws, Gs, us] = ss;
-       return [ws >= 0 ? Math.PI - ws : -Math.PI - ws, Ds(Gs + Math.PI), Ds(us + Math.PI)]
+       if (!Number.isFinite(rr)) return rr;
+       const Wr = rr - Vr * Math.floor(rr / Vr);
+       return Wr < Vr ? Wr : 0
+     }
+ 
+     function Xr(rr, Wr) {
+       return rr + Rr(rr, Wr)
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L364` → after: `L944-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L944-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L944-L954) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L364)

```diff
-       return ns.b.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
+       return Math.max(-mr, Math.min(mr, rr))
+     }
+ 
+     function Sr(rr, Wr, or) {
+       const mr = Math.cos(Wr);
+       return or[0] = mr * Math.sin(rr), or[1] = -Math.sin(Wr), or[2] = mr * Math.cos(rr), or
+     }
+ 
+     function Er(rr, Wr, or, mr) {
+       const xr = Math.sqrt(rr * rr + or * or);
+       return xr < Zr && Math.abs(Wr) < Zr || (xr >= Zr && (mr.heading = Math.atan2(rr, or)), mr.pitch = nr(Math.atan2(-Wr, xr) + 0)), mr
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L368` → after: `L958-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L958-L962) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L368)

```diff
-       return Math.abs(ns.b.computeShortestRotation(ss[0], ws[0])) + Math.abs(ns.b.computeShortestRotation(ss[1], ws[1])) + Math.abs(ns.b.computeShortestRotation(ss[2], ws[2]))
+       return Er(rr[0], rr[1], rr[2], Wr)
+     }
+ 
+     function Nr(rr, Wr, or) {
+       return Er(Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2], or)
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L372` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L965) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L372)

```diff
-   40331: (ss, ws, Gs) => {
+   41851: (rr, Wr, or) => {
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L374-L377` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L967) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L374-L377)

```diff
-       c: () => Es,
-       g: () => cs,
-       k: () => us,
-       l: () => ns
+       c: () => Zr
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L379-L390` → after: `L969-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/292.js#L969-L979) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/292.js#L379-L390)

```diff
-     let us = function(ss) {
-         return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
-       }({}),
-       ns = function(ss) {
-         return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
-       }({}),
-       cs = function(ss) {
-         return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
-       }({}),
-       Es = function(ss) {
-         return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
-       }({})
+     var mr = or(3903),
+       xr = or(3911);
+ 
+     function Vr() {
+       document.pointerLockElement && document.exitPointerLock()
+     }
+ 
+     function Zr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
+       (0, xr.v)(mr.h.PointerLock, mr.l.Releasing, 0, 0, 0), rr()
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   40339: (ss, ws, Gs) => {
+   42374: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L6)

```diff
-       settleGuestBackupConflict: () => xs
+       c: () => Rr,
+       d: () => dr
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L34` → after: `L9-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L9-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L9-L316) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L8-L34)

```diff
-     var us = Gs(1375),
-       ns = Gs(2242),
-       cs = Gs(1510),
-       Es = Gs(2187),
-       Ks = Gs(22),
-       bs = Gs(2619),
-       os = Gs(1396),
-       Zs = Gs(1140),
-       Us = Gs(1315),
-       Ps = Gs(2633);
-     async function xs() {
-       try {
-         await Es.b;
-         const ws = await Us.userContextManager.getCurrentUserContext(),
-           Gs = Zs.e.heldConflict();
-         if (null === Gs) return;
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(4129),
+       xr = or(1329),
+       Vr = or(40026),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       return `AchievementDifficulty-${rr}`
+     }
+ 
+     function Rr(rr) {
+       let {
+         difficulty: Wr,
+         labelShown: or = !0
+       } = rr;
+       const {
+         t: Rr
+ ... (292 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L36-L60` → after: `L318-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L318-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L318-L390) · [Before (L36-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L36-L60)

```diff
-         await async function(ss, ws) {
-           if ("reason" in ws) {
-             var Gs;
-             return "hasProgress" === ws.reason && (null === (Gs = Zs.e.heldConflict()) || void 0 === Gs ? void 0 : Gs.pageAccountId) !== ss.pageAccountId ? void ks("held", ss) : (await Zs.e.settle(), void ks("hasProgress" === ws.reason ? "Uo" : ws.reason, ss))
-           }
-           if (!qs(await Us.userContextManager.getCurrentUserContext(), ss)) return void ks("held", ss);
-           const {
-             backup: us
-           } = ss;
-           ks("yielded", ss);
-           const {
-             gameAccountReleased: ns
-           } = ws, cs = await (0, Ps.j)(us, {
-             leftKeepsGameAccount: !ns,
-             gameAccountReleased: ns
-           });
- ... (9 more removed lines; see GitHub link above)
+       }
+       load() {
+         const rr = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && rr - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = rr, this.fetchRarities().then((rr => {
+           this.mocked || this.set(Vr(rr))
+         }), (rr => {
+           console.error("Failed to load achievement rarities", rr)
+         })).finally((() => {
+           this.fetching = !1
+         })))
+       }
+       setMock(rr) {
+         this.mocked = !0, this.set(Vr(rr))
+       }
+       set(rr) {
+         this.rarities = rr;
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L62-L63` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L392) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L62-L63)

```diff
-         whamm: Gs,
-         type: cs
+         retiresAt: Wr
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L65-L68` → after: `L394-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L394-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L394-L428) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L65-L68)

```diff
-       return Gs === ws.pageAccountId && null !== cs && (cs === us.b.ANONYMOUS || (0, ns.e)(cs)) && !(0, Ks.i)(Ks.e.get("gameState"))
-     }
- 
-     function ks(ss, ws) {
+       return void 0 === Wr ? null : Date.parse(Wr)
+     }
+ 
+     function Er(rr) {
+       return rr.hidesCountdown ? null : Sr(rr)
+     }
+ 
+     function Br(rr, Wr) {
+       return (0, xr.ob)(rr, Wr) ? null : Er(rr)
+     }
+ 
+     function Nr(rr, Wr) {
+       let or = null;
+       for (const mr of rr.tiers) {
+         const rr = null === mr.unlockedAt ? Br(mr.definition, Wr) : null;
+         null !== rr && (null === or || rr < or) && (or = rr)
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L70-L72` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L430-L431) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L70-L72)

```diff
-         unread: Gs,
-         pageAccountId: us,
-         backup: ns
+         definition: Vr,
+         unlockedAt: dr
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L74-L78` → after: `L433-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L433-L439) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L74-L78)

```diff
-       (0, cs.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ss,
-         unread: Gs ? "1" : "0",
-         page: us,
-         backup: ns.accountId
+       const Rr = null === dr ? Br(Vr, mr) : null,
+         gr = null === Rr ? null : nr(Rr, mr);
+       if (null !== gr) return (0, Zr.l)(rr, Wr, gr);
+       if (!(0, xr.ob)(Vr, mr)) return null;
+       const Xr = zr(Vr);
+       return null === Xr ? rr("achievements:limitedTime") : rr("achievements:limitedTimeOn", {
+         date: (0, Zr.e)(Wr, Xr)
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L81` → after: `L442-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L442-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/293.js#L442-L699) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/293.js#L81)

```diff
-   }
+ 
+     function pr(rr, Wr, or) {
+       const mr = Object.keys(Wr.achievements).filter((rr => (0, xr.ob)(Wr.achievements[rr], or))).map((or => (0, dr.p)(rr, Wr, or))).filter((rr => null !== rr.unlockedAt)),
+         Zr = Object.keys(Wr.counters).map((rr => ({
+           counter: rr,
+           ids: (0, xr.T)(Wr, rr)
+         })));
+       return (0, Vr.g)(mr, Zr)
+     }
+ 
+     function Kr(rr, Wr) {
+       const or = [],
+         mr = [];
+       for (const xr of rr.shown.sets) {
+         const Zr = pr(rr, xr, Wr);
+         0 !== Zr.length && ((0, Vr.E)(xr, Wr) ? or.push(...Zr) : mr.push({
+ ... (242 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L21` → after: `L4-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L4-L488) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L4-L21)

```diff
-   43274: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       reportShaderPackCouldntRun: () => Us,
-       reportShaderPackFailedInGame: () => Ps,
-       reportShaderPackSession: () => xs
-     });
-     var us = Gs(676),
-       ns = Gs(824),
-       cs = Gs(1789),
-       Es = Gs(2132),
-       Ks = Gs(1798),
-       bs = Gs(40365),
-       os = Gs(1005),
-       Zs = Gs(5141);
- 
-     function Us(ss) {
- ... (2 more removed lines; see GitHub link above)
+   40945: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr
+     });
+     var mr = or(6518);
+     const xr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function Vr(rr) {
+       return new Promise(((Wr, or) => {
+         rr.onsuccess = () => {
+           Wr(rr.result)
+         }, rr.onerror = () => {
+           or(rr.error)
+         }
+       }))
+     }
+ ... (469 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L24-L25` → after: `L491-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L491-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L491-L528) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L24-L25)

```diff
-       Us("shaderPack:failedToCompile"), Zs.shaderPackPage.loadActive().then((async ss => {
-         if (null !== ss && void 0 !== ss && ss.presetCopy) {
+       return xr()('(()=>{var rr={5:(rr,Wr,or)=>{function mr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function xr(rr){return rr instanceof Uint8Array&&(!mr()||!Buffer.isBuffer(rr))}function Vr(rr){return rr i … [truncated]
+     }
+     class Zr {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(rr) {
+         return new Promise(((Wr, or) => {
+           var mr;
+           const xr = null !== (mr = this.worker) && void 0 !== mr ? mr : this.start();
+           if (null === xr) return void or(this.failure);
+           const Vr = this.nextId++;
+           this.waiting.set(Vr, {
+             resolve: Wr,
+             reject: or
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L27-L32` → after: `L530-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L530-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L530-L772) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L27-L32)

```diff
-             turnOffFailedPreset: ws
-           } = await Gs.e(162).then((() => Gs(8917)));
-           await ws(ss.presetCopy)
-         }
-       })).catch((ss => {
-         console.error("Failed to turn off the shader pack preset", ss)
+             id: Wr,
+             bytes: or,
+             inflatedBytes: mr
+           } = rr.data, xr = this.waiting.get(Wr);
+           this.waiting.delete(Wr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xr || void 0 === xr || xr.resolve({
+             bytes: or,
+             inflatedBytes: mr
+           })
+         }, this.worker.onerror = rr => {
+           this.broke(rr.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+       startWatchdog() {
+         const rr = performance.now();
+ ... (227 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L35-L48` → after: `L775-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L775-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L775-L801) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L35-L48)

```diff
-     async function xs(ss, ws) {
-       var Gs;
-       const us = null === (Gs = await Zs.shaderPackPage.preload()) || void 0 === Gs ? void 0 : Gs.listing,
-         Es = (0, bs.b)();
-       us && null !== Es && await Ks.e.reportShaderPackSession(ss, {
-         packId: us.packId,
-         sourceHash: us.sourceHash,
-         game: (0, cs.i)(ws, ns.y, "other"),
-         playSessionId: Es,
-         visitSessionId: (0, os.getVisitSessionId)()
-       })
-     }
-   },
-   40365: (ss, ws, Gs) => {
+   },
+   40906: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr
+     });
+     class mr extends Error {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(rr), this.status = Wr, this.storageCode = or
+       }
+     }
+   },
+   40878: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       e: () => Vr,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L51` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L804) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L51)

```diff
-       d: () => Zs,
+       e: () => Rr,
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L53-L102` → after: `L806-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L806-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/294.js#L806-L821) · [Before (L53-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/294.js#L53-L102)

```diff
-       j: () => Us
-     });
-     var us = Gs(418),
-       ns = Gs(997),
-       cs = Gs(1009),
-       Es = Gs(41);
-     const Ks = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       bs = "playSessionGameNameWithVariation",
-       os = "wasMatchmakePlayer";
- 
-     function Zs() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
- ... (34 more removed lines; see GitHub link above)
+       i: () => Vr,
+       k: () => mr,
+       n: () => Zr
+     });
+     const mr = "/index/replay/segment-upload-url",
+       xr = "/index/replay/manifest";
+     const Vr = 65536;
+ 
+     function Zr(rr) {
+       return {
+         count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
+       }
+     }
+     const dr = 24576,
+       Rr = (Math.ceil(dr / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L4-L6)

```diff
-   45512: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       LobbyManageView: () => mw
+   40968: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Kg,
+       i: () => yE
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L14` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L9-L131) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L8-L14)

```diff
-     var us = Gs(67),
-       ns = Gs(1781),
-       cs = Gs(41013),
-       Es = Gs(3911),
-       Ks = Gs(3917),
-       bs = Gs(3882),
-       os = Gs(40496);
+     const mr = "0.9.4",
+       xr = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: mr
+       };
+     var Vr = xr;
+     const Zr = "$early_access_features",
+       dr = "$active_feature_flags",
+       Rr = "$feature_flag_details",
+       gr = "$feature_flag_errors",
+       Xr = "$feature_flag_evaluated_at",
+       nr = "$feature_flag_request_id",
+       Sr = "$minimal_flag_called_events",
+       Er = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L16-L45` → after: `L133-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L133-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L133-L141) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L16-L45)

```diff
-     function Zs() {
-       const [ss, ws] = (0, us.useState)(new Map);
-       return {
-         get: ws => ss.get(ws),
-         hold: (0, us.useCallback)(((ss, Gs, us) => {
-           ws((ws => new Map(ws).set(ss, Gs))), us.then((() => {
-             ws((ws => {
-               const Gs = new Map(ws);
-               return Gs.delete(ss), Gs
-             }))
-           }))
-         }), [])
-       }
-     }
-     var Us = Gs(1294),
-       Ps = Gs.n(Us),
- ... (14 more removed lines; see GitHub link above)
+     function Eo(rr, Wr) {
+       return -1 !== rr.indexOf(Wr)
+     }
+     const Bo = function(rr) {
+         return rr.trim()
+       },
+       No = function(rr) {
+         return rr.replace(/^\$/, "")
+       };
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L47-L52` → after: `L143-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L143-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L143-L191) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L47-L52)

```diff
-     function Os(ss, ws, Gs) {
-       return ws.map((ws => {
-         if ("string" === typeof ws) return ws;
-         const us = "str" in ws ? ws.str : ws;
-         return "string" === typeof us ? us : "entityName" in us ? us.entityName : "translationKey" in us ? ss(us.translationKey, (0, xs.u)(us.params, Gs)) : ""
-       })).join("")
+     function Uo(rr) {
+       var Wr;
+       const or = [];
+       return null !== (Wr = JSON.stringify(rr, (function(rr, Wr) {
+         if ("bigint" == typeof Wr) return Wr.toString();
+         if ("function" != typeof Wr && "symbol" != typeof Wr) {
+           if (Wr instanceof Error) return {
+             name: Wr.name,
+             message: Wr.message,
+             stack: Wr.stack
+           };
+           if (Wr && "object" == typeof Wr) {
+             for (; or.length > 0 && or[or.length - 1] !== this;) or.pop();
+             if (or.includes(Wr)) return "[Circular]";
+             or.push(Wr)
+           }
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L58` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L194-L195) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L55-L58)

```diff
-     function Is(ss, ws, Gs, us, ns) {
-       return ns - us < 6e4 ? ss(`${Gs}JustNow`) : ss(Gs, {
-         time: (0, zs.jb)((0, xs.s)(ws, Gs), us, ns)
-       })
+     function to(rr, Wr) {
+       return {}.toString.call(rr) === `[object ${Wr}]`
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L65-L75` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L199-L208) · [Before (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L65-L75)

```diff
-       let {
-         status: ws
-       } = ss;
-       return (0, Hs.jsx)("span", {
-         className: Ps()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !ws.ok
-         }),
-         children: (0, Hs.jsx)(es.b, {
-           text: ws.text
-         })
-       })
+       switch ({}.toString.call(rr)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return vo(rr, Error)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L79-L115` → after: `L212-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L212-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L212-L233) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L79-L115)

```diff
-       let {
-         names: ws,
-         cap: Gs,
-         filterFrom: ns,
-         moreLabel: cs,
-         reveal: Es = null,
-         renderRow: Ks
-       } = ss;
-       const {
-         t: bs
-       } = (0, xs.B)(), [os, Zs] = (0, us.useState)(!1), [Us, Ps] = (0, us.useState)(""), ks = os || null !== Es && ws.indexOf(Es) >= Gs, Ms = (ks || ws.length <= Gs) && null !== ns && ws.length > ns, ls = Us.trim().toLowerCase();
-       let Cs = ks ? ws : ws.slice(0, Gs);
-       return Ms && "" !== ls && (Cs = Cs.filter((ss => ss.toLowerCase().includes(ls)))), (0, Hs.jsxs)(Hs.Fragment, {
-         children: [Ms && (0, Hs.jsx)(Bs.c, {
-           className: "LobbyManageFilter",
-           placeholderText: bs("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       return "u" > typeof Event && vo(rr, Event)
+     }
+ 
+     function vo(rr, Wr) {
+       try {
+         return rr instanceof Wr
+       } catch (rr) {
+         return !1
+       }
+     }
+     const Mo = [!0, "true", 1, "1", "yes"],
+       Jo = rr => Eo(Mo, rr),
+       qo = [!1, "false", 0, "0", "no"];
+ 
+     function Ho(rr, Wr, or, mr, xr, Vr, Zr) {
+       try {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L119-L142` → after: `L237-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L237-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L237-L250) · [Before (L119-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L119-L142)

```diff
-       let {
-         value: ws,
-         placeholder: Gs,
-         ariaLabel: ns,
-         maxLength: cs,
-         wide: Es = !1,
-         onSave: Ks
-       } = ss;
-       const bs = (0, us.useRef)(null),
-         [os, Zs] = (0, us.useState)(0),
-         Us = (0, us.useRef)(!0),
-         xs = (0, us.useRef)(null),
-         qs = (0, us.useRef)({
-           value: ws,
-           onSave: Ks
-         });
- ... (8 more removed lines; see GitHub link above)
+       return function() {
+         var Wr = this,
+           or = arguments;
+         return new Promise((function(mr, xr) {
+           var Vr = rr.apply(Wr, or);
+ 
+           function Zr(rr) {
+             Ho(Vr, mr, xr, Zr, dr, "next", rr)
+           }
+ 
+           function dr(rr) {
+             Ho(Vr, mr, xr, Zr, dr, "throw", rr)
+           }
+           Zr(void 0)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L145-L165` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L273-L275) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L145-L165)

```diff
-       return (0, us.useEffect)((() => {
-         null === xs.current && bs.current && (bs.current.value = ws)
-       }), [ws, os]), (0, us.useEffect)((() => () => {
-         Us.current = !1, ks()
-       }), []), (0, Hs.jsx)("div", {
-         className: Ps()("LobbyManageRuleInput", {
-           LobbyManageRuleInputWide: Es
-         }),
-         onBlur: ks,
-         children: (0, Hs.jsx)(Bs.c, {
-           domRef: bs,
-           defaultValue: ws,
-           placeholderText: Gs,
-           ariaLabel: ns,
-           maxLength: cs,
-           onValueChange: ss => {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function yo(rr, Wr, or, mr, xr) {
+       return Wr > or && (mr.warn("min cannot be greater than max."), Wr = or), Oo(rr) ? rr > or ? (mr.warn(" cannot be  greater than max: " + or + ". Using max value instead."), or) : Wr > rr ? (mr.warn(" cannot be less than min: " + Wr + ". Using min value instead."), Wr) : rr : … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L167` → after: `L277-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L277-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L277-L345) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L167)

```diff
-     const ts = ["mod", "coOwner"],
+     var io = class {
+       constructor(rr) {
+         this._buckets = {}, this._onBucketRateLimited = rr._onBucketRateLimited, this._bucketSize = yo(rr.bucketSize, 0, 100, rr._logger), this._refillRate = yo(rr.refillRate, 0, this._bucketSize, rr._logger), this._refillInterval = yo(rr.refillInterval, 0, 864e5, rr._logger)
+       }
+       _applyRefill(rr, Wr) {
+         const or = Math.floor((Wr - rr.lastAccess) / this._refillInterval);
+         or > 0 && (rr.tokens = Math.min(rr.tokens + or * this._refillRate, this._bucketSize), rr.lastAccess = rr.lastAccess + or * this._refillInterval)
+       }
+       consumeRateLimit(rr) {
+         var Wr;
+         const or = Date.now(),
+           mr = String(rr);
+         let xr = this._buckets[mr];
+         return xr ? this._applyRefill(xr, or) : (xr = {
+           tokens: this._bucketSize,
+           lastAccess: or
+ ... (53 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L169-L173` → after: `L347-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L347-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L347-L474) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L169-L173)

```diff
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
-       };
+         "NT3.51": "NT 3.11",
+         "NT4.0": "NT 4.0",
+         "5.0": "2000",
+         5.1: "XP",
+         5.2: "XP",
+         "6.0": "Vista",
+         6.1: "7",
+         6.2: "8",
+         6.3: "8.1",
+         6.4: "10",
+         "10.0": "10"
+       },
+       sm = function(rr, Wr, or, mr) {
+         Wr = Wr || "";
+         const xr = function(rr) {
+           return (null == rr ? void 0 : rr.brave) ? bm : null
+ ... (112 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L176-L381` → after: `L477-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L477-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L477-L508) · [Before (L176-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L176-L381)

```diff
-       var ws, Gs, cs;
-       let {
-         name: Es,
-         place: Ks,
-         openedIn: bs,
-         isYou: os,
-         manage: Us,
-         hiddenNames: Ps,
-         zIndex: ks
-       } = ss;
-       const {
-         t: Qs,
-         selectedLanguage: Ms
-       } = (0, xs.B)(), [ls, Cs] = (0, us.useState)(null), {
-         state: zs
-       } = Us, es = `player:${Es}`, Bs = (0, gs.l)(Ks, null !== zs.gamemodes), hs = Us.statusOf(es), Ss = Us.isPending(es), Ws = Zs(), Vs = Date.now(), Ls = ss => {
- ... (190 more removed lines; see GitHub link above)
+       let Wr = "";
+       for (let or = 0; rr.length > or; or++) {
+         const mr = rr.charCodeAt(or);
+         if (55296 > mr || mr > 56319) Wr += 56320 > mr || mr > 57343 ? rr[or] : "\ufffd";
+         else {
+           const mr = rr.charCodeAt(or + 1);
+           56320 > mr || mr > 57343 ? Wr += "\ufffd" : (Wr += rr[or] + rr[or + 1], or++)
+         }
+       }
+       return Wr
+     }
+ 
+     function dx(rr, Wr) {
+       if (!Wr) return rr;
+       let or = [];
+       try {
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L383` → after: `L510-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L510-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L510-L546) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L383)

```diff
-       })
+       }
+       return rr
+     }
+     Date, Date;
+     const Rx = 3e5;
+     var gx = class {
+       record(rr) {
+         if ("too-large" === rr.kind) return;
+         if ("retry-later" !== rr.kind) return void this.reset();
+         if (!rr.retryAfterMs) return;
+         const Wr = this.isOpen(),
+           or = Date.now(),
+           mr = Math.min(rr.retryAfterMs, Rx);
+         if (!Wr) return this._installedAt = or, void(this._until = or + mr);
+         this._until = Math.max(this._until, Math.min(or + mr, this._installedAt + Rx))
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L386-L509` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L549-L559) · [Before (L386-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L386-L509)

```diff
-     function Vs(ss) {
-       var ws, Gs, ns, cs;
-       let {
-         manage: Es,
-         focusRequest: Ks,
-         onFocused: bs
-       } = ss;
-       const {
-         t: os
-       } = (0, xs.B)(), Zs = (0, Cs.f)("players"), Us = (0, Cs.f)("hiddenPlayerNames"), Ps = (0, us.useRef)(null), {
-         state: ks
-       } = Es, Ms = null === Zs.localId ? null : null !== (ws = null === (Gs = Zs.byId[Zs.localId]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : null, [ls] = (0, us.useState)((() => (0, gs.A)(ks, Ms))), rs = (0, gs.t)(ls, ks, Ms), [Ds, ys] = (0, us.useState)(!1), F … [truncated]
-       (0, us.useEffect)((() => {
-         var ss, ws;
-         if (null === Ks) return;
-         const Gs = null === (ss = Ps.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(Ks.name)}"]`);
- ... (108 more removed lines; see GitHub link above)
+     function Sx(rr, Wr) {
+       const or = new Error(Wr);
+       try {
+         Object.defineProperty(or, "name", {
+           value: rr,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (rr) {}
+       return or
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L522-L524` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L563) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L522-L524)

```diff
-       const ws = new Set;
-       for (const Gs of ss) ws.add(Gs.toLowerCase());
-       return ws
+       return rr ? rr.split("#")[0] : rr
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L528-L577` → after: `L567-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L567-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L567-L597) · [Before (L528-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L528-L577)

```diff
-       var ws, Gs;
-       let {
-         state: ns,
-         lobbyName: cs,
-         listed: Es,
-         isListed: Ks,
-         mC: bs,
-         uF: os,
-         statusOf: Zs
-       } = ss;
-       const {
-         t: Us,
-         selectedLanguage: Ps
-       } = (0, xs.B)(), qs = (0, ps.n)(), ks = (0, Cs.f)("players"), Ms = null === ks.localId ? null : null !== (ws = null === (Gs = ks.byId[ks.localId]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : null, ls = (0, us.useMemo)((() => (0, fs.d)(qs.friends, cs, ns.her … [truncated]
-         let {
-           refused: ws,
- ... (34 more removed lines; see GitHub link above)
+       try {
+         return rr()
+       } catch (rr) {
+         return
+       }
+     }
+ 
+     function Nx(rr, Wr) {
+       const or = setTimeout(rr, Wr);
+       return null != or && or.unref && (null == or || or.unref()), or
+     }
+ 
+     function Ux(rr, Wr, or) {
+       return zx.apply(this, arguments)
+     }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L579-L638` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L599) · [Before (L579-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L579-L638)

```diff
-       }(rs, gs, Fs), es = (ss, ws) => {
-         var Gs, us;
-         const cs = ss.toLowerCase(),
-           Es = ms.get(cs),
-           os = ns.here.find((ss => ss.name.toLowerCase() === cs)),
-           xs = ns.refused.find((ss => ss.name.toLowerCase() === cs)),
-           qs = null !== (Gs = null === Zs || void 0 === Zs ? void 0 : Zs(ss)) && void 0 !== Gs ? Gs : null;
-         let ks = null;
-         qs ? ks = (0, Hs.jsx)(Ts, {
-           status: qs
-         }) : xs ? ks = Is(Us, Ps.code, "lobbyManage:triedToJoinAgo", xs.at, Date.now()) : Es && os ? ks = Us("lobbyManage:friendHere") : Es ? ks = "online" === Es.place ? Us("lobbyManage:friendOnline") : Us("lobbyManage:friend") : os && (ks = Us("lobbyManage:hereStatus"));
-         let Qs = null !== (us = null === Es || void 0 === Es ? void 0 : Es.friend) && void 0 !== us ? us : (0, ys.i)(ss, null);
-         return !Es && null !== os && void 0 !== os && os.id && (Qs = (0, Ds.h)(os.id, os.name).playerSocialPreview), (0, Hs.jsx)(Xs.c, {
-           playerSocialPreview: Qs,
-           isFriend: void 0 !== Es,
-           hideFriendBadge: !0,
- ... (44 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L642-L702` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L603-L607) · [Before (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L642-L702)

```diff
-       let {
-         manage: ws,
-         listing: Gs
-       } = ss;
-       const {
-         t: us
-       } = (0, xs.B)(), cs = (ss, Gs) => ((0, ns.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ss
-       }), ws.send({
-         type: "setListing",
-         field: ss,
-         value: Gs
-       }, `listing:${ss}`)), Es = ss => {
-         const Gs = ws.statusOf(`listing:${ss}`);
-         return Gs && !Gs.ok && (0, Hs.jsx)("div", {
- ... (45 more removed lines; see GitHub link above)
+       return Dx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
+         return typeof rr
+       } : function(rr) {
+         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
+       }, Dx(rr)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L705-L716` → after: `L610-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L610-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L610-L623) · [Before (L705-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L705-L716)

```diff
-     function ww(ss) {
-       let {
-         value: ws,
-         ariaLabel: Gs,
-         onSave: ns
-       } = ss;
-       const cs = (0, us.useRef)(null),
-         Es = (0, us.useRef)({
-           value: ws,
-           onSave: ns
-         });
-       Es.current = {
+     function px(rr, Wr, or) {
+       return (Wr = function(rr) {
+         var Wr = function(rr) {
+           if ("object" != Dx(rr) || !rr) return rr;
+           var Wr = rr[Symbol.toPrimitive];
+           if (void 0 !== Wr) {
+             var or = Wr.call(rr, "string");
+             if ("object" != Dx(or)) return or;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(rr)
+         }(rr);
+         return "symbol" == Dx(Wr) ? Wr : Wr + ""
+       }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L718-L747` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L625-L628) · [Before (L718-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L718-L747)

```diff
-         onSave: ns
-       };
-       const Ks = (0, us.useRef)(null),
-         bs = (0, us.useRef)(!1),
-         os = ss => {
-           bs.current && ss.value !== Es.current.value && ss.value !== Ks.current && (Ks.current = ss.value, Es.current.onSave(ss.value))
-         };
-       return (0, us.useEffect)((() => {
-         cs.current && document.activeElement !== cs.current && (cs.current.value = ws)
-       }), [ws]), (0, us.useEffect)((() => {
-         const ss = cs.current,
-           ws = () => {
-             os(ss)
-           };
-         return ss.addEventListener("change", ws), () => {
-           ss.removeEventListener("change", ws), os(ss)
- ... (14 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : rr[Wr] = or, rr
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L750-L765` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L631-L639) · [Before (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L750-L765)

```diff
-     function Gw(ss) {
-       let {
-         manage: ws
-       } = ss;
-       const {
-         lobbyName: Gs,
-         shownLobbyName: us
-       } = (0, Cs.f)("connectedGame");
-       return ws.state.you.canSetVisibility && null !== Gs ? (0, Hs.jsx)(nw, {
-         manage: ws,
-         lobbyName: Gs,
-         worldCode: null !== us && void 0 !== us ? us : Gs
-       }, Gs) : (0, Hs.jsx)(Ew, {
-         manage: ws,
-         lobbyName: null !== Gs && void 0 !== Gs ? Gs : ""
-       })
+     function Kx(rr, Wr) {
+       var or = Object.keys(rr);
+       if (Object.getOwnPropertySymbols) {
+         var mr = Object.getOwnPropertySymbols(rr);
+         Wr && (mr = mr.filter((function(Wr) {
+           return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
+         }))), or.push.apply(or, mr)
+       }
+       return or
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L769` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L643-L651) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L769)

```diff
-       return ss.map((ss => ss.toLowerCase())).sort().join(",")
+       for (var Wr = 1; arguments.length > Wr; Wr++) {
+         var or = null != arguments[Wr] ? arguments[Wr] : {};
+         Wr % 2 ? Kx(Object(or), !0).forEach((function(Wr) {
+           px(rr, Wr, or[Wr])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Kx(Object(or)).forEach((function(Wr) {
+           Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
+         }))
+       }
+       return rr
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L774-L802` → after: `L657-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L657-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L657-L671) · [Before (L774-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L774-L802)

```diff
-       let {
-         manage: Gs,
-         lobbyName: cs,
-         worldCode: Es
-       } = ss;
-       const {
-         t: Ks
-       } = (0, xs.B)(), {
-         settings: bs,
-         loading: os,
-         change: Zs,
-         retry: Us,
-         refresh: Ps
-       } = (0, vs.f)(cs), qs = (0, ps.n)(), {
-         state: Ms
-       } = Gs, ls = (0, us.useRef)(bs);
- ... (13 more removed lines; see GitHub link above)
+       const or = globalThis._posthogChunkIds,
+         mr = globalThis._debugIds;
+       if (!or && !mr) return;
+       const xr = or ? Object.keys(or) : [],
+         Vr = mr ? Object.keys(mr) : [];
+       if (ax && Ax(or, xr, Qx) && Ax(mr, Vr, Fx)) return ax;
+       Qx = or ? Lx({}, or) : void 0, Fx = mr ? Lx({}, mr) : void 0, ax = {}, null !== (Wr = lx) && void 0 !== Wr || (lx = {});
+       const Zr = (Wr, or) => {
+         for (const xr of Wr) {
+           const Wr = or[xr];
+           if (!Wr) continue;
+           const Vr = null == lx ? void 0 : lx[xr];
+           if (Vr) {
+             ax[Vr] = Wr;
+             continue
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L804-L903` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L673-L679) · [Before (L804-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L804-L903)

```diff
-         }), Gs
-       }, Ds = (ss, ws) => {
-         null !== ws && "error" in ws && Gs.showStatus(ss, {
-           ok: !1,
-           text: [Ks(ws.error)]
-         })
-       }, ys = async ss => {
-         if (null === bs || ss === bs.visibility) return;
-         (0, ns.reportAnalyticsClick)({
-           id: "lobby_manage.set_mode",
-           value: ss
-         });
-         const ws = "whitelist" === ss ? (0, fs.c)((0, fs.d)(qs.friends, cs, Ms.here.map((ss => ss.name))), Ns.i.getRecentlyInvited(cs), bs.whitelist) : [],
-           Gs = await rs({
-             setVisibility: ss
-           }, (ws => ({
- ... (84 more removed lines; see GitHub link above)
+           const Zr = rr(xr);
+           for (let rr = Zr.length - 1; rr >= 0; rr--) {
+             var mr;
+             const or = null === (mr = Zr[rr]) || void 0 === mr ? void 0 : mr.filename;
+             if (or) {
+               ax[or] = Wr, lx[xr] = or;
+               break
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L905-L911` → after: `L681-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L681-L684) · [Before (L905-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L905-L911)

```diff
-           },
-           statusOf: ss => Gs.statusOf(`whitelist:${ss.toLowerCase()}`)
-         }), "public" === (null === bs || void 0 === bs ? void 0 : bs.visibility) && null !== Ms.listing && (0, Hs.jsx)(sw, {
-           manage: Gs,
-           listing: Ms.listing
-         })]
-       })
+           }
+         }
+       };
+       return mr && Zr(Vr, mr), or && Zr(xr, or), ax
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L914-L982` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L687-L688) · [Before (L914-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L914-L982)

```diff
-     function Ew(ss) {
-       var ws;
-       let {
-         manage: Gs,
-         lobbyName: us
-       } = ss;
-       const {
-         t: cs
-       } = (0, xs.B)(), {
-         state: Es
-       } = Gs, Ks = Zs(), bs = null !== (ws = Es.whitelist) && void 0 !== ws ? ws : [];
-       return (0, Hs.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Hs.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, Hs.jsx)(Qs.e, {
- ... (53 more removed lines; see GitHub link above)
+     function Ax(rr, Wr, or) {
+       return rr && or ? Wr.length === Object.keys(or).length && Wr.every((Wr => rr[Wr] === or[Wr])) : rr === or
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L984-L1042` → after: `L690-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L690-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L690-L699) · [Before (L984-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L984-L1042)

```diff
-     var Jw = Gs(7275),
-       Kw = Gs(1629);
-     const jw = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const bw = (0, us.memo)((function(ss) {
-       var ws;
-       let {
-         rule: Gs,
-         value: us,
-         status: ns,
-         pending: cs,
-         hiddenNames: Es,
-         jR: Ks,
-         onAction: bs
-       } = ss;
-       const {
-         t: os
- ... (43 more removed lines; see GitHub link above)
+     var fx = class {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = rr, this.stackParser = Wr, this.modifiers = or
+       }
+       buildFromUnknown(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const or = Wr && Wr.mechanism || {
+             handled: !0,
+             type: "generic"
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1044-L1050` → after: `L701-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L701-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L701-L805) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1044-L1050)

```diff
-           children: (0, Hs.jsx)(Fs.b, {
-             options: Qs,
-             value: String(us),
-             disabled: cs,
-             revealOnOpen: !0,
-             onChange: ss => {
-               Zs(ss.value)
+           mr = this.buildCoercingContext(or, Wr, 0).apply(rr),
+           xr = this.buildParsingContext(Wr),
+           Vr = this.parseStacktrace(mr, xr);
+         return {
+           $exception_list: this.convertToExceptionList(Vr, or),
+           $exception_level: "error"
+         }
+       }
+       modifyFrames(rr) {
+         var Wr = this;
+         return uo((function*() {
+           for (const or of rr) or.stacktrace && or.stacktrace.frames && Ko(or.stacktrace.frames) && (or.stacktrace.frames = yield Wr.applyModifiers(or.stacktrace.frames));
+           return rr
+         }))()
+       }
+       coerceFallback(rr) {
+ ... (89 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1052-L1127` → after: `L807-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L807-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L807-L863) · [Before (L1052-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1052-L1127)

```diff
-           })
-         }), ("number" === Gs.kind || "text" === Gs.kind) && (0, Hs.jsx)(Ss, {
-           value: null === us ? "" : String(us),
-           placeholder: ks,
-           ariaLabel: Ps,
-           onSave: ss => {
-             const ws = ss.trim(),
-               us = Number(ws);
-             return Zs("number" === Gs.kind && "" !== ws && Number.isFinite(us) ? us : ws)
-           }
-         }), "action" === Gs.kind && (0, Hs.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Qs.length > 3 && (0, Hs.jsx)(Fs.b, {
-             options: Qs,
-             value: {
-               value: "",
- ... (60 more removed lines; see GitHub link above)
+           }
+         } catch (rr) {}
+       }
+       buildCoercingContext(rr, Wr) {
+         var or = this;
+         let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           xr = 0,
+           Vr = 0,
+           Zr = !1;
+         const dr = new Set,
+           Rr = [],
+           gr = {},
+           Xr = function(rr, Wr) {
+             let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const Xr = nr(Wr, mr),
+               Sr = Xr.apply;
+ ... (41 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1129-L1168` → after: `L865-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L865-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L865-L883) · [Before (L1129-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1129-L1168)

```diff
-           })]
-         }, ss))), (0, Hs.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, Hs.jsx)(Bs.c, {
-             domRef: Es,
-             placeholderText: cs("lobbyManage:namePlaceholder"),
-             ariaLabel: cs("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: ss => {
-               bs(ss)
-             },
-             onEnter: os
-           }), (0, Hs.jsx)(ms.k, {
-             className: "SmallTextLight",
-             disabled: Gs || "" === Ks.trim(),
-             onClick: os,
- ... (24 more removed lines; see GitHub link above)
+           },
+           nr = function(or) {
+             let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Lx(Lx({}, Wr), {}, {
+               syntheticException: 0 == or ? Wr.syntheticException : void 0,
+               mechanism: 0 == or ? rr : {},
+               apply(rr) {
+                 const Wr = Xr(rr, or, mr + 1);
+                 if (!Wr) throw gr;
+                 return Wr
+               },
+               next: rr => Xr(rr, or + 1)
+             })
+           },
+           Sr = nr(mr);
+         return Lx(Lx({}, Sr), {}, {
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1170-L1177` → after: `L885-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L885-L889) · [Before (L1170-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1170-L1177)

```diff
-         }));
-         return {
-           group: us,
-           title: ns,
-           items: cs
-         }
-       }))
-     }
+         })
+       }
+     };
+     const wx = /^([a-z][a-z0-9.+-]+):/i,
+       Ox = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1180-L1191` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L892-L894) · [Before (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1180-L1191)

```diff
-       return ss.flatMap((ss => {
-         let {
-           items: ws
-         } = ss;
-         return ws.flatMap((ss => {
-           let {
-             rule: ws,
-             children: Gs
-           } = ss;
-           return [ws, ...Gs]
-         }))
-       }))
+       if (!rr || "<anonymous>" === rr) return !1;
+       const Wr = wx.exec(rr);
+       return !Wr || Ox.includes(Wr[1].toLowerCase())
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1194-L1243` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L897-L902) · [Before (L1194-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1194-L1243)

```diff
-     function xw(ss) {
-       let {
-         manage: ws,
-         rowsShown: Gs
-       } = ss;
-       const {
-         t: cs
-       } = (0, xs.B)(), Es = (0, Cs.f)("hiddenPlayerNames"), {
-         rules: Ks
-       } = ws.state, bs = Zs(), os = ss => {
-         const ws = bs.get(ss.key);
-         return void 0 === ws ? ss.value : ws
-       }, Us = Uw(Ks, os), [Ps] = (0, us.useState)((() => Pw(Us).map((ss => ss.key)))), qs = Gs === 1 / 0 ? null : new Set(Ps.slice(0, Gs)), ks = ss => null === qs || qs.has(ss.key), {
-         hold: Ms
-       } = bs, ls = (0, us.useCallback)(((ss, Gs) => {
-         (0, ns.reportAnalyticsClick)({
- ... (34 more removed lines; see GitHub link above)
+     function hx(rr, Wr, or, mr, xr) {
+       const Vr = {
+         platform: rr,
+         filename: Wr,
+         function: "<anonymous>" === or ? "?" : or,
+         in_app: kx(Wr)
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1245-L1274` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L904) · [Before (L1245-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1245-L1274)

```diff
-       return (0, Hs.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: Us.map((ss => {
-           let {
-             group: ws,
-             title: Gs,
-             items: ns
-           } = ss;
-           const Es = ns.filter((ss => {
-             let {
-               rule: ws
-             } = ss;
-             return ks(ws)
-           }));
-           return 0 === Es.length ? null : (0, Hs.jsxs)(us.Fragment, {
-             children: [(0, Hs.jsx)(Qs.e, {
- ... (14 more removed lines; see GitHub link above)
+       return ao(mr) || (Vr.lineno = mr), ao(xr) || (Vr.colno = xr), Vr
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1276-L1291` → after: `L906-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L906-L927) · [Before (L1276-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1276-L1291)

```diff
-     const qw = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
+     const cx = (rr, Wr) => {
+         const or = -1 !== rr.indexOf("safari-extension"),
+           mr = -1 !== rr.indexOf("safari-web-extension");
+         return or || mr ? [-1 !== rr.indexOf("@") ? rr.split("@")[0] : "?", or ? `safari-extension:${Wr}` : `safari-web-extension:${Wr}`] : [rr, Wr]
+       },
+       bx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Gx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       tx = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       ex = (rr, Wr) => {
+         const or = bx.exec(rr);
+         if (or) {
+           const [, rr, mr, xr] = or;
+           return hx(Wr, rr, "?", +mr, +xr)
+         }
+         const mr = Gx.exec(rr);
+         if (mr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1294-L1320` → after: `L930-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L930-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L930-L944) · [Before (L1294-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1294-L1320)

```diff
-       kw = 5,
-       Qw = (0, us.memo)((function(ss) {
-         let {
-           page: ws,
-           manage: Gs,
-           leaderboard: ns,
-           focusRequest: cs,
-           onFocused: Es,
-           ruleRowsShown: Ks
-         } = ss;
-         return "leaderboard" === ws ? (0, Hs.jsx)(us.Suspense, {
-           fallback: (0, Hs.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, Hs.jsx)(ks.d, {})
-           }),
-           children: ns
- ... (11 more removed lines; see GitHub link above)
+       Ix = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       vx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Mx = (rr, Wr) => {
+         const or = Ix.exec(rr);
+         if (or) {
+           if (or[3] && or[3].indexOf(" > eval") > -1) {
+             const rr = vx.exec(or[3]);
+             rr && (or[1] = or[1] || "eval", or[3] = rr[1], or[4] = rr[2], or[5] = "")
+           }
+           let rr = or[3],
+             mr = or[1] || "?";
+           return [mr, rr] = cx(mr, rr), hx(Wr, rr, mr, or[4] ? +or[4] : void 0, or[5] ? +or[5] : void 0)
+         }
+       },
+       Jx = /\(error: (.*)\)/;
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1322-L1336` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L946-L947) · [Before (L1322-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1322-L1336)

```diff
-     function Mw(ss) {
-       let {
-         page: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, xs.B)(), us = qw[ws];
-       return (0, Hs.jsxs)(Hs.Fragment, {
-         children: [(0, Hs.jsx)(qs.e, {
-           name: us.icon
-         }), " ", (0, Hs.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: Gs(us.title)
-         })]
-       })
+     function qx(rr, Wr) {
+       return rr.filename === Wr.filename && rr.function === Wr.function && rr.module === Wr.module && rr.lineno === Wr.lineno && rr.colno === Wr.colno
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1340-L1357` → after: `L951-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L951-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L951-L963) · [Before (L1340-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1340-L1357)

```diff
-       var ws;
-       const {
-         t: Gs
-       } = (0, xs.B)(), {
-         pages: cs,
-         landing: Es
-       } = ss, bs = (0, us.useRef)(null), os = (0, us.useRef)(null), Zs = (0, us.useRef)(null), Us = (0, us.useRef)(new Map), [qs, ks] = (0, us.useState)(null), Cs = (0, us.useRef)(qs), ms = (0, us.useRef)(0), [gs, rs] = (0, us.useState)(cs[0]), Ds = null !== qs && void 0 !== qs ? … [truncated]
-         const ws = Pw(Uw(ss.manage.state.rules, (ss => ss.value)));
-         return Math.max(1, Math.ceil(ws.length / kw))
-       })), Os = Fs.flatMap((ss => "rules" === ss ? Array(zs).fill(ss) : [ss])), Is = function(ss, ws) {
-         const [Gs, ns] = (0, us.useState)(ss), cs = Gs >= ws;
-         return cs && Gs !== 1 / 0 && ns(1 / 0), (0, us.useLayoutEffect)((() => {
-           if (cs) return;
-           let ss = !0;
-           return (0, ls.c)().then((() => {
-             ss && ns((ss => ss + 1))
- ... (2 more removed lines; see GitHub link above)
+       for (let Wr = 1; 10 >= Wr; Wr++) {
+         const or = rr.length - 2 * Wr;
+         if (0 > or) break;
+         let mr = !0;
+         for (let xr = 0; Wr > xr; xr++)
+           if (!qx(rr[or + xr], rr[or + Wr + xr])) {
+             mr = !1;
+             break
+           } if (mr) {
+           for (let mr = 0; Wr > mr; mr++) rr[or + mr] = rr[or + Wr + mr];
+           return rr.length = or + Wr, {
+             start: or,
+             length: Wr
```

#### 39. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1359-L1498` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L965) · [Before (L1359-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1359-L1498)

```diff
-         }), [Gs, cs]), cs ? 1 / 0 : Gs
-       }(1, Os.length), es = Os.slice(0, Is), Bs = new Set(es), Ts = Is < Os.length, hs = Ts ? es.filter((ss => "rules" === ss)).length * kw : 1 / 0, Ss = (0, us.useRef)(ss.focusRequest);
-       Ss.current = ss.focusRequest;
-       const ts = ss => {
-           Cs.current = ss, ks(ss)
-         },
-         Rs = () => {
-           var ss, ws;
-           bs.current.style.scrollPaddingTop = `${null!==(ss=null===(ws=Zs.current)||void 0===ws?void 0:ws.offsetHeight)&&void 0!==ss?ss:0}px`
-         },
-         Ws = ss => {
-           const ws = bs.current,
-             Gs = Us.current.get(ss);
-           if (void 0 === Gs) return;
-           const us = document.activeElement,
-             ns = Ss.current,
- ... (124 more removed lines; see GitHub link above)
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1502-L1556` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L969-L972) · [Before (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1502-L1556)

```diff
-     function mw(ss) {
-       let {
-         leaderboard: ws
-       } = ss;
-       const Gs = function() {
-           const ss = (0, bs.i)("lobbyManage"),
-             [ws, Gs] = (0, us.useReducer)((ss => ss + 1), 0),
-             [ns] = (0, us.useState)((() => new os.d(Gs)));
-           return (0, us.useEffect)((() => {
-             const ss = ns.nextDeadline();
-             if (null === ss) return;
-             const ws = setTimeout((() => {
-               ns.expire(Date.now()), Gs()
-             }), Math.max(0, ss - Date.now()));
-             return () => {
-               clearTimeout(ws)
- ... (39 more removed lines; see GitHub link above)
+     function ux(rr, Wr) {
+       const or = Wr.start + Wr.length,
+         mr = Yx(rr, Wr);
+       mr && rr.splice(or + mr === rr.length ? or : Wr.start, mr)
```

#### 41. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1570-L1648` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L975-L978) · [Before (L1570-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1570-L1648)

```diff
-     function bs(ss) {
-       const ws = ++Ks;
-       return new Promise((Gs => {
-         const Ks = ws => {
-             bs(), clearTimeout(os), !1 === (null === ws || void 0 === ws ? void 0 : ws.ok) && (0, us.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ss.type
-             }), Gs(ws)
-           },
-           bs = ns.e.subscribe("lobbyManage", (ss => {
-             const Gs = function(ss, ws) {
-               var Gs;
-               return null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === ws))) && void 0 !== Gs ? Gs : null
-             }(ss, ws);
-             null !== Gs && Ks(Gs)
-           })),
- ... (63 more removed lines; see GitHub link above)
+     function Tx(rr, Wr) {
+       let or = Wr.start;
+       for (; or > 0 && qx(rr[or - 1], rr[or - 1 + Wr.length]);) or--;
+       return Wr.start - or
```

#### 42. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1663-L1667` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L981-L985) · [Before (L1663-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1663-L1667)

```diff
-     function ns(ss, ws, Gs) {
-       const us = ss.filter((ss => ss.name !== ws)),
-         ns = us.filter((ss => "none" === ss.role)).sort(((ss, ws) => ws.at - ss.at)),
-         cs = us.filter((ss => "none" !== ss.role)).sort(((ss, ws) => Gs.indexOf(ss.role) - Gs.indexOf(ws.role) || ws.at - ss.at));
-       return [...ss.some((ss => ss.name === ws)) && null !== ws ? [ws] : [], ...[...ns, ...cs].map((ss => ss.name))]
+     function Yx(rr, Wr) {
+       const or = Wr.start + Wr.length;
+       let mr = or;
+       for (; rr.length > mr && qx(rr[mr], rr[mr - Wr.length]);) mr++;
+       return mr - or
```

#### 43. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1671-L1677` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L989-L992) · [Before (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1671-L1677)

```diff
-       const Gs = ss.banned.map((ss => ss.name)),
-         us = new Set(Gs);
-       return {
-         here: ns(ss.here, ws, ss.roles.map((ss => ss.role))),
-         away: ss.away.filter((ss => !us.has(ss.name))).map((ss => ss.name)),
-         banned: Gs
-       }
+       const or = Wr[0];
+       let mr = rr.length - (or ? Tx(rr, or) : 0);
+       for (const xr of Wr) mr -= Yx(rr, xr);
+       return mr
```

#### 44. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1681-L1691` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L996-L999) · [Before (L1681-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1681-L1691)

```diff
-       const us = new Set([...ss.here, ...ss.away, ...ss.banned]),
-         ns = cs(ws, Gs),
-         Es = ws => {
-           const Gs = ns[ws].filter((ss => !us.has(ss)));
-           for (const ss of Gs) us.add(ss);
-           return [...ss[ws], ...Gs]
-         };
-       return {
-         here: Es("here"),
-         away: Es("away"),
-         banned: Es("banned")
+       for (let mr = 0; rr.length > mr; mr++) {
+         const xr = rr[(Wr + mr) % rr.length],
+           Vr = rr[(or + mr) % rr.length];
+         if (xr !== Vr) return Vr > xr
```

#### 45. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1694-L1704` → after: `L1003-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1003-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1003-L1088) · [Before (L1694-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1694-L1704)

```diff
- 
-     function Ks(ss, ws) {
-       const Gs = ss.here.find((ss => ss.name === ws));
-       if (Gs) return {
-         section: "here",
-         player: Gs
-       };
-       const us = ss.banned.find((ss => ss.name === ws));
-       if (us) return {
-         section: "banned",
-         bannedAt: us.at
+     var ix = class {
+         match(rr) {
+           return this.isDOMException(rr) || this.isDOMError(rr)
+         }
+         coerce(rr, Wr) {
+           const or = Co(rr.stack);
+           return {
+             type: this.getType(rr),
+             value: this.getValue(rr),
+             stack: or ? rr.stack : void 0,
+             cause: rr.cause ? Wr.next(rr.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(rr) {
+           return this.isDOMError(rr) ? "DOMError" : "DOMException"
+ ... (70 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1706-L1711` → after: `L1090-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1090-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1090-L1109) · [Before (L1706-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1706-L1711)

```diff
-       const ns = ss.away.find((ss => ss.name === ws));
-       return ns ? {
-         section: "away",
-         player: ns
-       } : {
-         section: "gone"
+     const rV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var WV = class {
+       match(rr) {
+         return "string" == typeof rr
+       }
+       coerce(rr, Wr) {
+         var or;
+         const [mr, xr] = this.getInfos(rr);
+         return {
+           type: null != mr ? mr : "Error",
+           value: null != xr ? xr : rr,
+           stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
+           synthetic: !0
+         }
+       }
+       getInfos(rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1724-L1743` → after: `L1115-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1115-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1115-L1120) · [Before (L1724-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1724-L1743)

```diff
-       const ws = ss.can.roles.filter((ws => "none" !== ws || "none" !== ss.role));
-       return ws.some((ws => ws !== ss.role)) ? ws : []
-     }
- 
-     function Zs(ss, ws) {
-       if ("banned" === ss.section) return {
-         ...bs,
-         unban: !0
-       };
-       if ("gone" === ss.section) return bs;
-       const {
-         player: Gs
-       } = ss, us = "here" === ss.section, ns = os(Gs), cs = us && ws && null !== Gs.gamemode && Gs.can.gamemode;
-       return {
-         gamemode: cs,
-         roles: ns,
- ... (4 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const or = Object.keys(rr);
+       if (or.sort(), !or.length) return "[object has no keys]";
+       for (let mr = or.length; mr > 0; mr--) {
+         const rr = or.slice(0, mr).join(", ");
+         if (Wr >= rr.length) return mr === or.length ? rr : rr.length > Wr ? `${rr.slice(0,Wr)}...` : rr
```

#### 48. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1746-L1781` → after: `L1124-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1124-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1124-L1205) · [Before (L1746-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1746-L1781)

```diff
- 
-     function Us(ss, ws) {
-       return ss.here.filter((ss => ss.name !== ws && "none" === ss.role && ss.can.kick)).length
-     }
-   },
-   40764: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Us
-     });
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(2034),
-       Ks = Gs(1733),
-       bs = Gs(1749),
-       os = Gs(1656),
- ... (20 more removed lines; see GitHub link above)
+     var xV = class {
+         match(rr) {
+           return "object" == typeof rr && null !== rr
+         }
+         coerce(rr, Wr) {
+           var or, mr;
+           const xr = this.getErrorPropertyFromObject(rr);
+           return xr ? Wr.apply(xr) : {
+             type: this.getType(rr),
+             value: this.getValue(rr),
+             stack: null !== (or = this.getStack(rr)) && void 0 !== or ? or : null === (mr = Wr.syntheticException) || void 0 === mr ? void 0 : mr.stack,
+             level: this.isSeverityLevel(rr.level) ? rr.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(rr) {
+ ... (66 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1841` → after: `L1208-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1208-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1208-L1245) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1841)

```diff
-       Zs = ["unlisted", "public", "whitelist", "private"];
+       dV = class {
+         match(rr) {
+           return to(rr, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(rr)
+         }
+         isCustomEventWrappingRejection(rr) {
+           if (!Io(rr)) return !1;
+           try {
+             const Wr = rr.detail;
+             return null != Wr && "object" == typeof Wr && "reason" in Wr
+           } catch (rr) {
+             return !1
+           }
+         }
+         coerce(rr, Wr) {
+           var or;
+           const mr = this.getUnhandledRejectionReason(rr);
+ ... (22 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1844-L1894` → after: `L1248-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1248-L1252) · [Before (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1844-L1894)

```diff
-       let {
-         visibility: ws,
-         onPick: Gs
-       } = ss;
-       const {
-         t: ns
-       } = (0, Es.B)(), Us = (0, us.useRef)([]);
-       return (0, bs.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": ns("worldSocial:whoCanJoin"),
-         children: Zs.map(((ss, us) => {
-           const Es = ss === ws;
-           return (0, bs.jsxs)("button", {
-             ref: ss => {
-               Us.current[us] = ss
- ... (35 more removed lines; see GitHub link above)
+       var Wr;
+       return rr ? {
+         enabled: null !== (Wr = rr.enabled) && void 0 !== Wr ? Wr : nV.enabled,
+         max_bytes: BV(rr.max_bytes, nV.max_bytes)
+       } : Lx({}, nV)
```

#### 51. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1896-L1904` → after: `L1254-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1254-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1254-L1327) · [Before (L1896-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1896-L1904)

```diff
-   },
-   40756: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ks
-     });
-     var us = Gs(1389),
-       ns = Gs(4802),
-       cs = Gs(6104),
-       Es = Gs(1481);
+     var EV = class {
+       constructor(rr) {
+         this._entries = [], this._totalBytes = 0, this._config = SV(rr)
+       }
+       setConfig(rr) {
+         this._config = SV(rr), this._trimToMaxBytes()
+       }
+       add(rr) {
+         const Wr = function(rr) {
+           let Wr;
+           try {
+             Wr = Uo(rr)
+           } catch (rr) {
+             return
+           }
+           try {
+ ... (58 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1907-L1943` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1330) · [Before (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1907-L1943)

```diff
-       let {
-         vo: ws,
-         children: Gs,
-         ...Ks
-       } = ss;
-       const {
-         t: bs
-       } = (0, us.B)();
-       return (0, Es.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           ws.onChange(!ws.on)
-         },
-         children: (0, Es.jsx)(ns.e, {
-           ...Ks,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       return "string" == typeof rr || rr
```

#### 53. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1964-L1980` → after: `L1334-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1334-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1334-L1368) · [Before (L1964-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1964-L1980)

```diff
-       let {
-         worldCode: ws,
-         message: Gs,
-         discordInvite: ks
-       } = ss;
-       const {
-         t: Qs
-       } = (0, ns.B)(), {
-         isTouchScreen: Ms
-       } = (0, Ks.t)(["isTouchScreen"]), ls = Es.featureFlags.canUseInviteLinks, Cs = (0, Us.h)(ls && null === Gs), [ms, gs] = (0, os.h)(), rs = (0, us.useRef)(null);
-       if (null !== Gs) return (0, qs.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, qs.jsx)(xs.e, {
-           name: "lock"
-         }), (0, qs.jsx)("span", {
-           children: Gs
- ... (1 more removed lines; see GitHub link above)
+       return "string" == typeof rr ? rr : void 0
+     }
+     const DV = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       pV = "NativeGzipValidationError",
+       KV = rr => rr.length >= 2 && 31 === rr[0] && 139 === rr[1],
+       LV = (rr, Wr) => rr === Xo.GZipJS || Wr === Xo.GZipJS || "gzip" === Wr,
+       lV = rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : "");
+     let QV;
+     const FV = rr => {
+         throw Sx(pV, `Native gzip produced invalid output: ${rr}`)
+       },
+       aV = (CV = uo((function*(rr, Wr) {
+         18 > rr.size && FV("too-short");
+         const or = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
+         KV(or) && 8 === or[2] || FV("invalid-header");
+         const mr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
+ ... (19 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1982-L2028` → after: `L1370-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1370-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1370-L1396) · [Before (L1982-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L1982-L2028)

```diff
-       const Ds = ls ? Cs : ws,
-         ys = Ms && ls && (0, os.e)();
-       return (0, qs.jsxs)("div", {
-         className: "WorldSocialLinkRow",
-         children: [!ls && (0, qs.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: Qs("worldSocial:worldCode")
-         }), (0, qs.jsx)("input", {
-           ref: rs,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== Ds && void 0 !== Ds ? Ds : "",
-           "aria-label": Qs(ls ? "worldSocial:worldLink" : "worldSocial:worldCode"),
-           onFocus: ss => {
-             ss.currentTarget.select()
-           }
- ... (31 more removed lines; see GitHub link above)
+     var CV;
+ 
+     function AV() {
+       return AV = uo((function*(rr) {
+         let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           or = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const Wr = (new TextEncoder).encode(rr),
+             or = new globalThis.CompressionStream("gzip"),
+             xr = or.writable.getWriter(),
+             Vr = xr.write(Wr).then((() => xr.close())).catch((mr = uo((function*(rr) {
+               try {
+                 yield xr.abort(rr)
+               } catch (rr) {}
+               throw rr
+             })), function(rr) {
+ ... (11 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2047-L2056` → after: `L1400-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1400-L1412) · [Before (L2047-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2047-L2056)

```diff
-       var Gs;
-       return {
-         isError: !1,
-         name: ss,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== ws && void 0 !== ws ? ws : {},
-         nameColour: null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.nameColour) && void 0 !== Gs ? Gs : us.b,
-         location: {
-           status: "offline"
-         }
+       if (null == rr) return {};
+       var or, mr, xr = function(rr, Wr) {
+         if (null == rr) return {};
+         var or = {};
+         for (var mr in rr)
+           if ({}.hasOwnProperty.call(rr, mr)) {
+             if (Wr.includes(mr)) continue;
+             or[mr] = rr[mr]
+           } return or
+       }(rr, Wr);
+       if (Object.getOwnPropertySymbols) {
+         var Vr = Object.getOwnPropertySymbols(rr);
+         for (mr = 0; Vr.length > mr; mr++) Wr.includes(or = Vr[mr]) || {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
```

#### 56. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2061-L2103` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1443-L1445) · [Before (L2061-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2061-L2103)

```diff
-       let {
-         player: ws,
-         isFriend: Gs = !1,
-         status: us,
-         showLocation: bs = void 0 === us,
-         vo: Us,
-         onSendFriendRequest: Ps,
-         actions: xs,
-         zIndex: qs
-       } = ss;
-       const {
-         t: ks
-       } = (0, ns.B)();
-       let Qs = us;
-       null !== Us && void 0 !== Us && Us.on && (Qs = (0, Zs.jsxs)(Zs.Fragment, {
-         children: [null !== us && void 0 !== us ? us : (0, Zs.jsx)(Ks.e, {
- ... (27 more removed lines; see GitHub link above)
+       return function(rr) {
+         return tV.test(rr)
+       }(rr) || HV.test(rr) || uV.test(rr)
```

#### 57. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2107-L2114` → after: `L1449-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1449-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1449-L1504) · [Before (L2107-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2107-L2114)

```diff
-       let {
-         row: ws,
-         vo: Gs,
-         canInvite: us,
-         invited: cs,
-         onInvite: Es,
-         zIndex: Ks
-       } = ss;
+       return rr.split("&", 129).length > 128
+     }
+ 
+     function xZ(rr, Wr, or) {
+       return oZ(rr) || Wr.includes(";") && function(rr) {
+         return rr.split(";").some((rr => oZ(rr.split("=", 1)[0])))
+       }(Wr) ? wV : vV.test(Wr) ? or ? XZ(Wr, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : wV : Wr
+     }
+ 
+     function VZ(rr, Wr) {
+       const or = new URLSearchParams;
+       let mr = !1,
+         xr = !1;
+ ... (40 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2116-L2132` → after: `L1506-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1506-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1506-L1585) · [Before (L2116-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2116-L2132)

```diff
-         t: os
-       } = (0, ns.B)(), Us = "online" === ws.place ? bs.h : bs.k;
-       return (0, Zs.jsx)(Ps, {
-         player: ws.friend,
-         isFriend: !0,
-         status: "here" === ws.place ? os("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         vo: Gs,
-         zIndex: Ks,
-         actions: us && (0, Zs.jsx)(Us, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: cs,
-           onClick: Es,
-           ariaLabel: `${os("worldSocial:invite")} ${ws.friend.name}`,
-           children: os(cs ? "worldSocial:invited" : "worldSocial:invite")
-         })
- ... (1 more removed lines; see GitHub link above)
+         address: mr,
+         suffix: xr
+       } = Wr.stripPunctuation ? function(rr) {
+         let Wr = rr.length;
+         for (; Wr > 0 && ".,;:!?)]}'".includes(rr[Wr - 1]);) Wr--;
+         return {
+           address: rr.slice(0, Wr),
+           suffix: rr.slice(Wr)
+         }
+       }(rr) : {
+         address: rr,
+         suffix: ""
+       };
+       let Vr;
+       try {
+         Vr = new URL(mr)
+ ... (64 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2146-L2153` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1589) · [Before (L2146-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2146-L2153)

```diff
-       const ws = {
-         lobbyName: ss,
-         answer: null,
-         response: ns.b.getSocialSettings(ss)
-       };
-       return ws.response.then((ss => {
-         ws.answer = ss
-       })), ws
+       return rr.replace(GV, wV)
```

#### 60. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2158` → after: `L1593-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1593-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1593-L1600) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2158)

```diff
-       Ks.set(ss.lobbyName, ss)
+       let Wr = 0,
+         or = !1;
+       for (let mr = rr.length - 1; mr >= 0; mr--) {
+         let xr = rr.charCodeAt(mr) - 48;
+         if (0 > xr || xr > 9) return !1;
+         or && (xr *= 2, xr > 9 && (xr -= 9)), Wr += xr, or = !or
+       }
+       return Wr % 10 == 0
```

#### 61. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2162-L2221` → after: `L1604-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1604-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1604-L1617) · [Before (L2162-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2162-L2221)

```diff
-       const [ws] = (0, us.useState)((() => function(ss) {
-         var ws;
-         const Gs = null !== (ws = Ks.get(ss)) && void 0 !== ws ? ws : null;
-         return null !== Gs && void 0 !== Gs && Gs.answer && "error" in Gs.answer ? null : Gs
-       }(ss))), [Gs, Es] = (0, us.useState)((() => null !== ws && void 0 !== ws && ws.answer && "settings" in ws.answer ? ws.answer.settings : null)), [bs, os] = (0, us.useState)(!0), [Zs, Us] = (0, us.useState)(null !== Gs), Ps = (0, us.useRef)(Gs);
-       Ps.current = Gs;
-       const xs = (0, us.useRef)(0),
-         qs = (0, us.useRef)(0),
-         ks = (0, us.useRef)(!1),
-         Qs = (0, us.useRef)(!0),
-         Ms = (0, us.useCallback)((async ws => {
-           const Gs = ++xs.current,
-             us = await (null !== ws && void 0 !== ws ? ws : ns.b.getSocialSettings(ss));
-           Qs.current && Gs === xs.current && (Us(!0), os(!1), "error" in us || Es(us.settings))
-         }), [ss]),
-         ls = (0, us.useCallback)((() => {
- ... (44 more removed lines; see GitHub link above)
+       const Wr = [];
+       for (let Vr = jV.exec(rr); null !== Vr; Vr = jV.exec(rr)) Wr.push({
+         digits: Vr[0],
+         start: Vr.index,
+         end: Vr.index + Vr[0].length
+       });
+       let or = "",
+         mr = 0,
+         xr = 0;
+       for (; Wr.length > xr;) {
+         let Vr = "",
+           Zr = -1;
+         for (let rr = xr; Wr.length > rr && (Vr += Wr[rr].digits, 19 >= Vr.length); rr++) Vr.length >= 13 && SZ(Vr) && (Zr = rr);
+         0 > Zr ? xr++ : (or += rr.slice(mr, Wr[xr].start) + wV, mr = Wr[Zr].end, xr = Zr + 1)
```

#### 62. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2224-L2225` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1621-L1622) · [Before (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2224-L2225)

```diff
-   },
-   40731: (ss, ws, Gs) => {
+     const BZ = {}.propertyIsEnumerable;
+ 
```

#### 63. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2227-L2230` → after: `L1624-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1624-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1624-L1631) · [Before (L2227-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2227-L2230)

```diff
-       const Gs = ws.toLowerCase();
-       for (const us of ss)
-         if (us.toLowerCase() === Gs) return !0;
-       return !1
+       try {
+         return DZ(rr, Wr, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (rr) {
+         return []
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2233` → after: `L1634-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1634-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1634-L1719) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2233)

```diff
-     function ns(ss, ws, Gs) {
+     function UZ(rr, Wr, or, mr) {
+       if (0 >= or.remainingNodes) return {
+         stringValue: xx
+       };
+       if (or.remainingNodes--, ho(rr)) return {
+         boolValue: rr
+       };
+       if ("bigint" == typeof rr) return function(rr, Wr) {
+         const or = rr.toString(),
+           mr = BigInt("9223372036854775808");
+         return rr >= mr || -mr > rr ? (null == Wr || Wr.debug(`Attribute ${or} is outside the int64 range; encoding it as a string`), {
+           stringValue: or
+         }) : {
+           intValue: or
+         }
+       }(rr, Wr);
+ ... (70 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2235-L2247` → after: `L1721-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1721-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1721-L1764) · [Before (L2235-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2235-L2247)

```diff
-         cs = [],
-         Es = [];
-       for (const Ks of ss) !Ks.isError && Ks.name && ("inGame" === Ks.location.status && Ks.location.inLobbyName === ws || us(Gs, Ks.name) ? cs.push({
-         friend: Ks,
-         place: "here"
-       }) : "offline" === Ks.location.status ? Es.push({
-         friend: Ks,
-         place: "offline"
-       }) : ns.push({
-         friend: Ks,
-         place: "online"
-       }));
-       return [...ns, ...cs, ...Es]
+         Vr = Math.min(rr.length, 1e3);
+       let Zr = 0;
+       for (; Vr > Zr && or.remainingNodes > 0; Zr++) try {
+         const Vr = Zr in rr ? rr[Zr] : void 0;
+         if (wo(Vr)) continue;
+         xr.push(UZ(Vr, Wr, or, mr))
+       } catch (rr) {
+         xr.push({
+           stringValue: Vx
+         })
+       }
+       return rr.length > Zr && xr.push({
+         stringValue: xx
+       }), xr
+     }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2251-L2254` → after: `L1768-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1768-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1768-L1777) · [Before (L2251-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2251-L2254)

```diff
-       const ns = [],
-         cs = ss.flatMap((ss => "here" === ss.place ? [ss.friend.name] : []));
-       for (const Es of [...cs, ...ws]) us(ns, Es) || us(Gs, Es) || ns.push(Es);
-       return ns
+       return Lx(Lx(Lx(Lx({}, dx({}, rr.resourceAttributes)), {}, {
+         "service.name": rr.serviceName || "unknown_service"
+       }, rr.environment && {
+         "deployment.environment": rr.environment
+       }), rr.serviceVersion && {
+         "service.version": rr.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Wr,
+         "telemetry.sdk.version": or
+       })
```

#### 67. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2258` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1782-L1785) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2258)

```diff
-       return null === ss || void 0 === ss || !ss.canManage || us(ss.whitelist, ws) ? "none" : "whitelist" === ss.visibility ? "required" : "quiet"
+       const or = dx({}, rr),
+         mr = {};
+       for (const xr of KZ)({}).hasOwnProperty.call(or, xr) && (mr[xr] = or[xr], delete or[xr]);
+       return [...NZ(or, Wr), ...NZ(mr, Wr)]
```

#### 68. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2262-L2266` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1830-L1834) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2262-L2266)

```diff
-       if (null === ss) return !0;
-       const {
-         visibility: ws
-       } = ss;
-       return "public" === ws || "unlisted" === ws || "whitelist" === ws && ss.canManage
+       try {
+         return Zx(String(rr))
+       } catch (rr) {
+         return Vx
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2269` → after: `L1837-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1837-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1837-L1850) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2269)

```diff
-     function bs(ss, ws, Gs) {
+     function CZ(rr, Wr, or, mr) {
+       const xr = rr.level || "info",
+         {
+           text: Vr,
+           number: Zr
+         } = QZ[xr] || FZ,
+         dr = function() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(rr) + "000000"
+         }(Oo(mr) ? mr : void 0),
+         Rr = {};
+       Wr.distinctId && (Rr.posthogDistinctId = Wr.distinctId), Wr.sessionId && (Rr.sessionId = Wr.sessionId), Wr.windowId && (Rr["window.id"] = Wr.windowId), wo(Wr.sessionStartTimestamp) || (Rr.sessionStartTimestamp = String(Wr.sessionStartTimestamp)), wo(Wr.lastActivityTimestamp … [truncated]
+       const gr = Lx({}, Rr),
+         Xr = rr.attributes;
```

#### 70. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2271-L2274` → after: `L1852-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1852-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1852-L1870) · [Before (L2271-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2271-L2274)

```diff
-         const Gs = ws.filter((ws => !us(ss.whitelist, ws)));
-         return {
-           ...ss,
-           whitelist: [...ss.whitelist, ...Gs]
+         let rr = [];
+         try {
+           rr = Object.keys(Xr)
+         } catch (Wr) {
+           rr = []
+         }
+         for (const or of rr) {
+           let rr;
+           try {
+             rr = Xr[or]
+           } catch (Wr) {
+             rr = Vx
+           }
+           Object.defineProperty(gr, or, {
+             value: rr,
+             enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2278-L2279` → after: `L1892-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1892-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1892-L1903) · [Before (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2278-L2279)

```diff
-         ...ss,
-         whitelist: ss.whitelist.filter((ss => !us(ws, ss)))
+         resourceLogs: [{
+           resource: {
+             attributes: LZ(Wr)
+           },
+           scopeLogs: [{
+             scope: {
+               name: or,
+               version: mr
+             },
+             logRecords: rr
+           }]
+         }]
```

#### 72. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2283-L2286` → after: `L1926-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1926-L1927) · [Before (L2283-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2283-L2286)

```diff
-     function os(ss, ws) {
-       const Gs = [];
-       for (let us = 0; us < ss.length; us += ws) Gs.push(ss.slice(us, us + ws));
-       return Gs
+     function OZ() {
+       return .75 + .5 * Math.random()
```

#### 73. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2305-L2312` → after: `L1930-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L1930-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L1930-L2130) · [Before (L2305-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2305-L2312)

```diff
-     function cs() {
-       const ss = (0, ns.i)("lobbyLeaderboardInfo");
-       return (0, us.useMemo)((() => function(ss) {
-         if (null === ss) return null;
-         const ws = Object.entries(ss),
-           Gs = ws.filter((ss => {
-             let [, ws] = ss;
-             return void 0 !== ws
+     function kZ(rr, Wr, or, mr) {
+       const xr = Math.min(Math.max(0, Wr - 1), 6),
+         Vr = rr * Math.pow(2, xr);
+       return Math.round((void 0 === mr ? Vr : Math.min(Vr, Math.max(mr, rr))) * or)
+     }
+     var hZ = class {
+       constructor(rr, Wr, or, mr, xr) {
+         let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Zr = arguments.length > 6 ? arguments[6] : void 0;
+         var dr;
+         this._instance = rr, this._config = Wr, this._logger = or, this._getContext = mr, this._onReady = xr, this._waitForStoragePersist = Vr, this._scopeName = Zr, this._flushTimer = new wZ((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(go.LogsQueue, [])
+       }
+       reset() {
+ ... (185 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2314-L2318` → after: `L2132-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2132-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/295.js#L2132-L2881) · [Before (L2314-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/295.js#L2314-L2318)

```diff
-         if (Gs.length === ws.length) return ss;
-         const us = Object.fromEntries(Gs),
-           ns = Object.keys(ss).filter((ss => !Object.hasOwn(us, ss)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${ns.join(", ")}`), us
-       }(ss)), [ss])
+         return this._flushPromise = or, or
+       }
+       drainWindow() {
+         if (0 === this._series.size) return null;
+         const rr = this._series;
+         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(rr)
+       }
+       reset() {
+         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
+       }
+       _capture(rr) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const Wr = this._runBeforeSend(rr);
+         if (null === Wr) return;
+         if (!Wr.name || "string" != typeof Wr.name) return void this._logger.warn("Dropping metric with empty name");
+         if ("number" != typeof Wr.value || !Number.isFinite(Wr.value)) return void this._logger.warn(`Dropping metric '${Wr.name}': value must be a finite number`);
+ ... (734 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   44339: (ss, ws, Gs) => {
+   41098: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       default: () => Xs
+       getBlockFaces: () => Sr,
+       getIngameIconUrl: () => Nr,
+       getItemIconUrl: () => Br,
+       getItemTextureUrl: () => Er,
+       getParticleTextureUrl: () => Ur
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L81` → after: `L12-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L12-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L12-L37) · [Before (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L8-L81)

```diff
-     Gs(8685);
-     var us = Gs(67),
-       ns = Gs(44346),
-       cs = Gs(44588),
-       Es = Gs(44716),
-       Ks = Gs(44764),
-       bs = Gs(44775),
-       os = Gs(41189),
-       Zs = Gs(41090),
-       Us = Gs(44905),
-       Ps = Gs(44952),
-       xs = (Gs(44991), Gs(394)),
-       qs = Gs(838),
-       ks = Gs(1389),
-       Qs = Gs(22),
-       Ms = Gs(5103),
- ... (58 more removed lines; see GitHub link above)
+     var mr = or(11931),
+       xr = or(41100),
+       Vr = or(11841),
+       Zr = or(5513);
+     const dr = new Set,
+       Rr = new Set;
+     let gr = null;
+ 
+     function Xr(rr) {
+       dr.has(rr) || (dr.add(rr), Rr.add(rr), gr ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${Rr.size} names`, [...Rr]), Rr.clear(), gr = null
+       }), 1e3))
+     }
+ 
+     function nr(rr, Wr) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L83-L249` → after: `L39-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L39-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L39-L178) · [Before (L83-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L83-L249)

```diff
-         t: Xs
-       } = (0, ks.B)(), {
-         clientEscMenuOptions: Kw
-       } = (0, Qs.t)(["clientEscMenuOptions"]), ow = (0, us.useRef)(null), Zw = (0, us.useRef)(null), Uw = (0, us.useRef)(null), Pw = (0, Ms.e)(ow), [xw, qw] = (0, us.useState)(!1), [kw, Qw] = (0, us.useState)(!1), [Mw, lw] = (0, us.useState)(!0), Cw = (0, us.useRef)(!1), [mw, gw] … [truncated]
-       Bw[0] === ew[0] && Bw[1] === ew[1] && Bw[2] === ew[2] || (Hw(ew), null !== Ow && Iw({
-         ...Ow,
-         position: jw(Ow.position, jw(Bw, bw(ew, -1)))
-       }));
-       const Tw = (0, us.useMemo)((() => function(ss) {
-           return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
-         }(Ws)), [Ws]),
-         hw = (0, us.useMemo)((() => function(ss, ws) {
-           const Gs = [],
-             us = [];
-           for (const [ns, cs] of Object.entries(ss.frequencies)) {
-             const ss = Number(ns);
- ... (151 more removed lines; see GitHub link above)
+         textureInfo: dr,
+         texturePerSide: Rr
+       } = Vr, gr = rr => {
+         return "string" === typeof(Wr = Rr && Array.isArray(dr) ? dr[Rr[rr]] : dr) ? nr(Wr, Zr.h.BLOCK) : Wr && "object" === typeof Wr && "animTextures" in Wr ? nr((0, mr.l)(Wr), Zr.h.BLOCK) : null;
+         var Wr
+       }, Xr = gr(2);
+       return Xr ? {
+         top: Xr,
+         left: null !== (Wr = gr(4)) && void 0 !== Wr ? Wr : Xr,
+         right: null !== (or = gr(0)) && void 0 !== or ? or : Xr
+       } : null
+     }
+ 
+     function Er(rr) {
+       var Wr;
+       const or = xr.n[rr];
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L251-L255` → after: `L180-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L180-L195) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L251-L255)

```diff
-         return Uw.current = ws, ws.engine.runRenderLoop((() => {
-           const ss = ws.camera;
-           ss.fov !== ws.targetFieldOfView && (ss.fov += (ws.targetFieldOfView - ss.fov) * (ss.fov > ws.targetFieldOfView ? .3 : .2), Math.abs(ws.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = ws.targetFieldOfView), ws.needsRender = !0), ws.needsRender && (ws.Zq.render(), ws.need … [truncated]
-         })), () => {
-           Uw.current = null, ws.engine.dispose()
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L257-L280` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L197-L206) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L257-L280)

```diff
-       }), []), (0, us.useEffect)((() => {
-         const ss = Zw.current;
-         if (!ss) return;
-         const ws = () => {
-             Cw.current = !1, Qw(document.pointerLockElement === ss)
-           },
-           Gs = () => {
-             Cw.current && (Cw.current = !1, lw(!1))
-           },
-           us = ws => {
-             const Gs = !Lw.current.canLock && document.activeElement === ss && 0 !== (1 & ws.buttons);
-             if (document.pointerLockElement !== ss && !Gs) return;
-             const us = Lw.current.mouseSensitivity * Ds.g;
-             Iw((ss => function(ss, ws, Gs) {
-               const us = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L282-L609` → after: `L208-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L208-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/296.js#L208-L235) · [Before (L282-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/296.js#L282-L609)

```diff
-       }), []), (0, us.useEffect)((() => {
-         const ss = Uw.current;
-         null !== ss && 0 !== Pw.width && 0 !== Pw.height && (ss.engine.resize(), ss.needsRender = !0)
-       }), [Pw.width, Pw.height]), (0, us.useEffect)((() => {
-         const ss = Uw.current;
-         null !== ss && (ss.targetFieldOfView = Sw * (Dw ? zs : 1))
-       }), [Sw, Dw]), (0, us.useEffect)((() => {
-         const ss = Uw.current;
-         null !== ss && function(ss, ws, Gs, us) {
-           const ns = [],
-             cs = [],
-             Es = [],
-             Ks = [];
-           for (let bs = 0; bs < ws.count; bs++) {
-             const ss = ws.values[bs],
-               os = (0, ms.y)(ss, Gs, us);
- ... (312 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/297.js#L4-L7)

```diff
-   45417: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => bs,
-       f: () => Ks
+   41148: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       playDocsSound: () => Rr
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L506` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/297.js#L8-L11) · [Before (L9-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/297.js#L9-L506)

```diff
-     var us = Gs(4087),
-       ns = Gs(1389),
-       cs = Gs(40120),
-       Es = Gs(1481);
- 
-     function Ks(ss) {
-       return `AchievementDifficulty-${ss}`
-     }
- 
-     function bs(ss) {
-       let {
-         difficulty: ws,
-         labelShown: Gs = !0
-       } = ss;
-       const {
-         t: bs
- ... (482 more removed lines; see GitHub link above)
+     var mr = or(7071),
+       xr = or(40094),
+       Vr = or(1343),
+       Zr = or(40100);
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L509-L519` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/297.js#L14-L26) · [Before (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/297.js#L509-L519)

```diff
-     function Us(ss) {
-       let ws = Zs.get(ss);
-       if (!ws) {
-         ws = new Map;
-         for (const Gs of (0, ns.Y)(ss)) Gs.ids.forEach(((ss, us) => {
-           ws.set(ss, {
-             index: us + 1,
-             count: Gs.ids.length
-           })
-         }));
-         Zs.set(ss, ws)
+     function Rr(rr, Wr, or, Rr, gr) {
+       let Xr, nr = 0;
+       if (Wr) Xr = new mr.Howl({
+         src: [`${Vr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
+         html5: !0,
+         volume: or
+       });
+       else {
+         const Wr = (0, xr.u)(rr);
+         nr = Wr.ms / 1e3, Xr = dr.get(rr), Xr || (Xr = new mr.Howl({
+           src: [...Wr.src],
+           volume: 1
+         }), dr.set(rr, Xr))
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L521-L589` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/297.js#L28-L71) · [Before (L521-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/297.js#L521-L589)

```diff
-       return ws
-     }
- 
-     function Ps(ss, ws) {
-       var Gs;
-       const us = null === (Gs = ws.progress) || void 0 === Gs ? void 0 : Gs.counter;
-       return ss.scope === ns.db && void 0 !== us && ns.w.includes(us)
-     }
- 
-     function xs(ss, ws, Gs) {
-       var Ks, bs, os, Zs;
-       const xs = ws.achievements[Gs],
-         qs = (0, cs.h)(ws.scope, Gs),
-         ks = Object.hasOwn(ss.unlocks, qs) ? ss.unlocks[qs] : null,
-         Qs = null !== ks && !Object.hasOwn(ss.claims, qs),
-         Ms = null !== (Ks = null === (bs = xs.progress) || void 0 === bs ? void 0 : bs.target) && void 0 !== Ks ? Ks : 0,
- ... (53 more removed lines; see GitHub link above)
+       const Sr = Wr ? Xr.play() : Xr.play(Zr.e);
+       Xr.volume(or, Sr), Rr > 0 && Xr.seek(Rr, Sr);
+       const Er = () => {
+         const rr = Xr.duration();
+         return Wr || rr > 0 ? rr : nr
+       };
+       let Br = !1;
+       const Nr = rr => {
+           Br || (Br = !0, Xr.off("play", Ur, Sr), Xr.off("end", zr, Sr), Xr.off("loaderror", pr), Xr.off("playerror", Dr, Sr), Wr && Xr.unload(), gr.onEnd(rr))
+         },
+         Ur = () => {
+           gr.onPlay(Er())
+         },
+         zr = () => {
+           Nr(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L593-L699` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/297.js#L75) · [Before (L593-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/297.js#L593-L699)

```diff
- 
-     function ks(ss, ws) {
-       var Gs, ns, cs;
-       return null !== (Gs = (0, us.b)(null !== (ns = null === (cs = ss.otherPlayer) || void 0 === cs ? void 0 : cs.secrets) && void 0 !== ns ? ns : {}, ws)) && void 0 !== Gs ? Gs : 0
-     }
- 
-     function Qs(ss) {
-       const ws = new Map;
-       for (const {
-           definition: us
-         }
-         of ss) {
-         var Gs;
-         if (us.hint) ws.set(us.hint, (null !== (Gs = ws.get(us.hint)) && void 0 !== Gs ? Gs : 0) + 1)
-       }
-       return [...ws]
- ... (91 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L4-L7)

```diff
-   40921: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => gs,
-       g: () => ms
+   43200: rr => {
+     rr.exports = function(rr) {
+       return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
+     }
+   },
+   43181: (rr, Wr, or) => {
+     var mr = or(43189),
+       xr = or(43191),
+       Vr = or(43200);
+     or.g.__TYPEDARRAY_POOL || (or.g.__TYPEDARRAY_POOL = {
+       UINT8: xr([32, 0]),
+       UINT16: xr([32, 0]),
+       UINT32: xr([32, 0]),
+       INT8: xr([32, 0]),
+       INT16: xr([32, 0]),
+       INT32: xr([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L31` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L27-L31) · [Before (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L9-L31)

```diff
-     var us = Gs(3643),
-       ns = Gs(1730),
-       cs = Gs(67),
-       Es = Gs(8698),
-       Ks = Gs(3609),
-       bs = Gs(1490),
-       os = Gs(2309),
-       Zs = Gs(2277),
-       Us = Gs(1733),
-       Ps = Gs(1389),
-       xs = Gs(40929),
-       qs = Gs(1294),
-       ks = Gs.n(qs),
-       Qs = Gs(1583),
-       Ms = Gs(1656),
-       ls = Gs(1469),
- ... (7 more removed lines; see GitHub link above)
+     var Zr = "undefined" !== typeof Uint8ClampedArray,
+       dr = or.g.__TYPEDARRAY_POOL;
+     dr.UINT8C || (dr.UINT8C = xr([32, 0])), dr.BUFFER || (dr.BUFFER = xr([32, 0]));
+     var Rr = dr.DATA,
+       gr = dr.BUFFER;
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L33-L35` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L33-L37) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L33-L35)

```diff
-       function Ss() {
-         const ss = null !== qs && void 0 !== qs ? qs : "Rested Speed";
-         os.gameBridge.send("wakeUp", Os ? ss : null), hs.current = null, Gs(!1), gs(null), ys(1), zs(!1), Is(!1)
+     function Xr(rr) {
+       if (rr) {
+         var Wr = rr.length || rr.byteLength,
+           or = mr.log2(Wr);
+         Rr[or].push(rr)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L38-L193` → after: `L41-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L41-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L41-L93) · [Before (L38-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L38-L193)

```diff
-       function ts() {
-         return !Fs && (Ss(), !0)
-       }
-       return (0, ns.i)("PlayerPhysicsTypeUpdate", (ss => {
-         ss !== hs.current && (hs.current = ss, ss === Es.r.SLEEPING ? (Hs.current || (es.current = os.gameBridge.lookup("cameraZoom", null), Hs.current = !0), Bs.current = !0, os.gameBridge.send("setCameraZoom", 3), Gs(!0), ys(function() {
-           for (const ss of os.gameBridge.lookup("blocksStandingOn", null)) {
-             if (xs.c.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
-             if (xs.c.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
-             if (xs.c.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
-           }
-           return 1
-         }())) : (Hs.current = !1, Gs(!1), gs(null), ys(1)))
-       })), (0, cs.useEffect)((() => () => {
-         (0, bs.t)(ms)
-       }), []), (0, cs.useEffect)((() => {
-         ws ? (0, bs.x)(ms) : ((0, bs.t)(ms), Bs.current && (os.gameBridge.send("setCameraZoom", es.current), Bs.current = !1))
- ... (140 more removed lines; see GitHub link above)
+     function nr(rr) {
+       rr = mr.nextPow2(rr);
+       var Wr = mr.log2(rr),
+         or = Rr[Wr];
+       return or.length > 0 ? or.pop() : new ArrayBuffer(rr)
+     }
+ 
+     function Sr(rr) {
+       return new Uint8Array(nr(rr), 0, rr)
+     }
+ 
+     function Er(rr) {
+       return new Uint16Array(nr(2 * rr), 0, rr)
+     }
+ 
+     function Br(rr) {
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L195-L196` → after: `L95-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L95-L128) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+     }, Wr.freeUint8 = Wr.freeUint16 = Wr.freeUint32 = Wr.freeInt8 = Wr.freeInt16 = Wr.freeInt32 = Wr.freeFloat32 = Wr.freeFloat = Wr.freeFloat64 = Wr.freeDouble = Wr.freeUint8Clamped = Wr.freeDataView = function(rr) {
+       Xr(rr.buffer)
+     }, Wr.freeArrayBuffer = Xr, Wr.freeBuffer = function(rr) {
+       gr[mr.log2(rr.length)].push(rr)
+     }, Wr.malloc = function(rr, Wr) {
+       if (void 0 === Wr || "arraybuffer" === Wr) return nr(rr);
+       switch (Wr) {
+         case "uint8":
+           return Sr(rr);
+         case "uint16":
+           return Er(rr);
+         case "uint32":
+           return Br(rr);
+         case "int8":
+           return Nr(rr);
+         case "int16":
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L199-L205` → after: `L134-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L134-L172) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L199-L205)

```diff
-     class Os {
-       constructor(ss, ws) {
-         this.press = ss, this.release = ws, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(ss, ws, Gs, us) {
-         if (ss && null === this.downAtMs) return this.downAtMs = Gs, this.latched = us, void(this.token = this.press(us));
-         null !== this.downAtMs && (this.latched ? ss && this.end() : !ws && Gs - this.downAtMs >= 40 && this.end())
+   },
+   43189: (rr, Wr) => {
+     function or(rr) {
+       var Wr = 32;
+       return (rr &= -rr) && Wr--, 65535 & rr && (Wr -= 16), 16711935 & rr && (Wr -= 8), 252645135 & rr && (Wr -= 4), 858993459 & rr && (Wr -= 2), 1431655765 & rr && (Wr -= 1), Wr
+     }
+     Wr.INT_BITS = 32, Wr.INT_MAX = 2147483647, Wr.INT_MIN = -1 << 31, Wr.sign = function(rr) {
+       return (rr > 0) - (rr < 0)
+     }, Wr.abs = function(rr) {
+       var Wr = rr >> 31;
+       return (rr ^ Wr) - Wr
+     }, Wr.min = function(rr, Wr) {
+       return Wr ^ (rr ^ Wr) & -(rr < Wr)
+     }, Wr.max = function(rr, Wr) {
+       return rr ^ (rr ^ Wr) & -(rr < Wr)
+     }, Wr.isPow2 = function(rr) {
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L207-L208` → after: `L174-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L174-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L174-L201) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+     }(mr), Wr.reverse = function(rr) {
+       return mr[255 & rr] << 24 | mr[rr >>> 8 & 255] << 16 | mr[rr >>> 16 & 255] << 8 | mr[rr >>> 24 & 255]
+     }, Wr.interleave2 = function(rr, Wr) {
+       return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Wr = 1431655765 & ((Wr = 858993459 & ((Wr = 252645135 & ((Wr = 16711935 & ((Wr &= 65535) | Wr << 8)) | Wr << 4)) | Wr << 2)) | … [truncated]
+     }, Wr.deinterleave2 = function(rr, Wr) {
+       return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Wr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
+     }, Wr.interleave3 = function(rr, Wr, or) {
+       return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Wr = 1227133513 & ((Wr = 3272356035 & ((Wr = 251719695 & ((Wr = 4278190335 & ((Wr &= 1023) | Wr << 16)) | Wr << 8)) | W … [truncated]
+     }, Wr.deinterleave3 = function(rr, Wr) {
+       return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Wr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
+     }, Wr.nextCombination = function(rr) {
+       var Wr = rr | rr - 1;
+       return Wr + 1 | (~Wr & -~Wr) - 1 >>> or(rr) + 1
+     }
+   },
+   43174: (rr, Wr, or) => {
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L210-L211` → after: `L203-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L203-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L203-L221) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       var xr
+     };
+     var mr, xr = or(43181),
+       Vr = or(43206),
+       Zr = or(43211);
+ 
+     function dr(rr, Wr) {
+       for (var or = 0; or < rr; ++or)
+         if (!(Wr[or] <= Wr[or + rr])) return !0;
+       return !1
+     }
+ 
+     function Rr(rr, Wr, or, mr) {
+       for (var xr = 0, Vr = 0, Zr = 0, Rr = rr.length; Zr < Rr; ++Zr) {
+         var gr = rr[Zr];
+         if (!dr(Wr, gr)) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L213-L214` → after: `L223-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L223-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L223-L244) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       return Vr
+     }
+ 
+     function gr(rr, Wr, or, mr) {
+       var dr = rr.length,
+         gr = Wr.length;
+       if (!(dr <= 0 || gr <= 0)) {
+         var Xr = rr[0].length >>> 1;
+         if (!(Xr <= 0)) {
+           var nr, Sr = xr.mallocDouble(2 * Xr * dr),
+             Er = xr.mallocInt32(dr);
+           if ((dr = Rr(rr, Xr, Sr, Er)) > 0) {
+             if (1 === Xr && mr) Vr.init(dr), nr = Vr.sweepComplete(Xr, or, 0, dr, Sr, Er, 0, dr, Sr, Er);
+             else {
+               var Br = xr.mallocDouble(2 * Xr * gr),
+                 Nr = xr.mallocInt32(gr);
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L216-L218` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L246-L283) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L216-L218)

```diff
-       end() {
-         const ss = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(ss)
+     }
+ 
+     function Xr(rr, Wr) {
+       mr.push([rr, Wr])
+     }
+   },
+   43215: (rr, Wr) => {
+     var or = "d",
+       mr = "ax",
+       xr = "fp",
+       Vr = "es",
+       Zr = "rs",
+       dr = "re",
+       Rr = "rb",
+       gr = "bs",
+       Xr = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L221-L286` → after: `L289-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L289-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L289-L362) · [Before (L221-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L221-L286)

```diff
-     const Is = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       es = ss => {
-         let ws = null;
-         const Gs = new Fs.b,
-           us = () => {
-             ws && (((ss, ws, Gs) => {
-               switch (Gs.kind) {
-                 case "reload":
-                   return void ws.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void ws.specialActionUp(Gs.action);
-                 case "customButton":
-                   return void gs.gameBridge.send("pressCustomButton", {
- ... (50 more removed lines; see GitHub link above)
+     Wr.partial = Er(!1), Wr.full = Er(!0)
+   },
+   43211: (rr, Wr, or) => {
+     rr.exports = function(rr, Wr, or, Vr, Xr, Ar, fr, wr, Or) {
+       ! function(rr, Wr) {
+         var or = 8 * xr.log2(Wr + 1) * (rr + 1) | 0,
+           Vr = xr.nextPow2(Kr * or);
+         lr.length < Vr && (mr.free(lr), lr = mr.mallocInt32(Vr));
+         var Zr = xr.nextPow2(Lr * or);
+         Qr.length < Zr && (mr.free(Qr), Qr = mr.mallocDouble(Zr))
+       }(rr, Vr + fr);
+       var kr, hr = 0,
+         cr = 2 * rr;
+       Fr(hr++, 0, 0, Vr, 0, fr, or ? 16 : 0, -1 / 0, 1 / 0), or || Fr(hr++, 0, 0, fr, 0, Vr, 1, -1 / 0, 1 / 0);
+       for (; hr > 0;) {
+         var br = (hr -= 1) * Kr,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L313-L314` → after: `L366-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L366-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L366-L411) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+     };
+     var mr = or(43181),
+       xr = or(43189),
+       Vr = or(43215),
+       Zr = Vr.partial,
+       dr = Vr.full,
+       Rr = or(43206),
+       gr = or(43220),
+       Xr = or(43225),
+       nr = 128,
+       Sr = 1 << 22,
+       Er = 1 << 22,
+       Br = Xr("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       Nr = Xr("lo===p0", ["p0"]),
+       Ur = Xr("lo<p0", ["p0"]),
+       zr = Xr("hi<=p0", ["p0"]),
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L316-L512` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L413-L433) · [Before (L316-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L316-L512)

```diff
-       endZoom() {
-         var ss;
-         null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
-       }
-     }
-     var fs = Gs(11191),
-       Ns = Gs(11244);
-     const Xs = () => fs.e[(0, Ps.k)().tapHoldTime].wheelMs,
-       As = () => ((0, Zs.e)(), (0, Ns.c)("controllerMenuKey")),
-       ds = (ss, ws, Gs) => new Os((Gs => {
-         const us = ss.bodies();
-         return {
-           bodies: us,
-           press: ws(us, Gs)
-         }
-       }), (ss => {
- ... (181 more removed lines; see GitHub link above)
+     }
+ 
+     function Cr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
+       var Xr = 2 * rr,
+         nr = dr * Xr,
+         Sr = Rr[nr + Wr];
+       rr: for (var Er = mr, Br = mr * Xr; Er < xr; ++Er, Br += Xr) {
+         var Nr = Zr[Er];
+         if (Nr !== gr) {
+           var Ur = Vr[Br + Wr],
+             zr = Vr[Br + Wr + rr];
+           if (!(Sr < Ur || zr < Sr)) {
+             for (var Dr = Wr + 1; Dr < rr; ++Dr) {
+               Ur = Vr[Br + Dr], zr = Vr[Br + Dr + rr];
+               var pr = Rr[nr + Dr],
+                 Kr = Rr[nr + Dr + rr];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L516-L545` → after: `L438-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L438-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L438-L476) · [Before (L516-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L516-L545)

```diff
-   45065: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => qs,
-       c: () => Qs,
-       f: () => xs
-     });
-     var us = Gs(1490),
-       ns = Gs(5969),
-       cs = Gs(11320),
-       Es = Gs(40921),
-       Ks = Gs(2071),
-       bs = Gs(1383),
-       os = Gs(10739),
-       Zs = Gs(11236),
-       Us = Gs(11346);
-     const Ps = {
- ... (14 more removed lines; see GitHub link above)
+   43220: (rr, Wr, or) => {
+     rr.exports = function(rr, Wr, or, Zr, dr, Rr) {
+       if (Zr <= or + 1) return or;
+       var gr = or,
+         Xr = Zr,
+         nr = Zr + or >>> 1,
+         Sr = 2 * rr,
+         Er = nr,
+         Br = dr[Sr * nr + Wr];
+       for (; gr < Xr;) {
+         if (Xr - gr < xr) {
+           Vr(rr, Wr, gr, Xr, dr, Rr), Br = dr[Sr * nr + Wr];
+           break
+         }
+         var Nr = Xr - gr,
+           Ur = Math.random() * Nr + gr | 0,
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L549-L563` → after: `L496-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L496-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L496-L521) · [Before (L549-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L549-L563)

```diff
-   45059: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns,
-       e: () => bs,
-       g: () => Ks,
-       i: () => Zs,
-       k: () => Es,
-       m: () => cs,
-       n: () => os,
-       r: () => Us
-     });
-     var us = Gs(10674);
-     class ns {
-       constructor() {
-         this.fullTiltSinceMs = null
+   43225: rr => {
+     rr.exports = function(rr, or) {
+       var mr = "abcdef".split("").concat(or),
+         xr = [];
+       rr.indexOf("lo") >= 0 && xr.push("lo=e[k+n]");
+       rr.indexOf("hi") >= 0 && xr.push("hi=e[k+o]");
+       return mr.push(Wr.replace("_", xr.join()).replace("$", rr)), Function.apply(void 0, mr)
+     };
+     var Wr = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   43208: rr => {
+     rr.exports = function(rr, mr) {
+       mr <= 4 * Wr ? or(0, mr - 1, rr) : gr(0, mr - 1, rr)
+     };
+     var Wr = 32;
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L565-L603` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L523-L590) · [Before (L565-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L565-L603)

```diff
-       update(ss, ws, Gs) {
-         const ns = (0, us.l)(ss, ws.lookDeadzone);
-         if (Math.hypot(ns.x, ns.y) < .9 || Math.abs(ns.x) < Math.abs(ns.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Gs);
-         const cs = (Es = ws.lookSensitivityX, Math.min(1, 100 / Es));
-         var Es;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Gs - this.fullTiltSinceMs - 250 * cs) / (200 * cs)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
-       }
-     }
-     const cs = (ss, ws, Gs, ns, cs) => {
-         let Es = 1;
-         return "boost" === Gs.lookCurve ? Es = ss.update(ws, Gs, cs) : ss.reset(),
-           function(ss, ws) {
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function mr(rr, Wr, or) {
+       Wr *= 2;
+       var mr = or[rr *= 2],
+         xr = or[rr + 1];
+       or[rr] = or[Wr], or[rr + 1] = or[Wr + 1], or[Wr] = mr, or[Wr + 1] = xr
+     }
+ 
+     function xr(rr, Wr, or) {
+       Wr *= 2, or[rr *= 2] = or[Wr], or[rr + 1] = or[Wr + 1]
+     }
+ 
+     function Vr(rr, Wr, or, mr) {
+       Wr *= 2, or *= 2;
+       var xr = mr[rr *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L606-L611` → after: `L608-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L608-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L608-L641) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L606-L611)

```diff
-       Ks = (ss, ws) => ws ? {
-         move: ss.rightStick,
-         look: ss.leftStick
-       } : {
-         move: ss.leftStick,
-         look: ss.rightStick
+       sweepBipartite: function(rr, Wr, or, mr, xr, dr, Sr, Er, zr, Dr) {
+         for (var pr = 0, Kr = 2 * rr, Lr = rr - 1, lr = Kr - 1, Qr = or; Qr < mr; ++Qr) {
+           var Fr = dr[Qr],
+             ar = Kr * Qr;
+           Br[pr++] = xr[ar + Lr], Br[pr++] = -(Fr + 1), Br[pr++] = xr[ar + lr], Br[pr++] = Fr
+         }
+         for (Qr = Sr; Qr < Er; ++Qr) {
+           Fr = Dr[Qr] + Zr;
+           var Cr = Kr * Qr;
+           Br[pr++] = zr[Cr + Lr], Br[pr++] = -Fr, Br[pr++] = zr[Cr + lr], Br[pr++] = Fr
+         }
+         var Ar = pr >>> 1;
+         Vr(Br, Ar);
+         var fr = 0,
+           wr = 0;
+         for (Qr = 0; Qr < Ar; ++Qr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L613-L621` → after: `L643-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L643-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L643-L679) · [Before (L613-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L613-L621)

```diff
-       bs = (ss, ws) => {
-         const Gs = (0, us.l)(ss, ws),
-           ns = Math.min(1, Math.hypot(Gs.x, Gs.y));
-         return {
-           magnitude: ns,
-           speed: Math.min(1, ns / .8),
-           headingOffset: 0 === ns ? 0 : Math.atan2(Gs.x, -Gs.y),
-           x: Gs.x,
-           y: Gs.y
+       sweepComplete: function(rr, Wr, or, mr, xr, Zr, dr, zr, Dr, pr) {
+         for (var Kr = 0, Lr = 2 * rr, lr = rr - 1, Qr = Lr - 1, Fr = or; Fr < mr; ++Fr) {
+           var ar = Zr[Fr] + 1 << 1,
+             Cr = Lr * Fr;
+           Br[Kr++] = xr[Cr + lr], Br[Kr++] = -ar, Br[Kr++] = xr[Cr + Qr], Br[Kr++] = ar
+         }
+         for (Fr = dr; Fr < zr; ++Fr) {
+           ar = pr[Fr] + 1 << 1;
+           var Ar = Lr * Fr;
+           Br[Kr++] = Dr[Ar + lr], Br[Kr++] = 1 | -ar, Br[Kr++] = Dr[Ar + Qr], Br[Kr++] = 1 | ar
+         }
+         var fr = Kr >>> 1;
+         Vr(Br, fr);
+         var wr = 0,
+           Or = 0,
+           kr = 0;
+ ... (21 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L624-L648` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L682-L724) · [Before (L624-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L624-L648)

```diff
-       os = (ss, ws) => {
-         let {
-           sprintPressed: Gs,
-           magnitude: us,
-           autoSprint: ns,
-           nowMs: cs
-         } = ws;
-         const Es = Gs ? cs : ss.latchedAtMs,
-           Ks = (ss => {
-             let {
-               running: ws,
-               magnitude: Gs,
-               sprintPressed: us,
-               autoSprint: ns
-             } = ss;
-             return !(Gs < .5) && (!!us || !!(ns && Gs >= .9) || ws)
- ... (9 more removed lines; see GitHub link above)
+       scanBipartite: function(rr, Wr, or, mr, xr, dr, Xr, nr, Sr, Er, zr, Dr) {
+         var pr = 0,
+           Kr = 2 * rr,
+           Lr = Wr,
+           lr = Wr + rr,
+           Qr = 1,
+           Fr = 1;
+         mr ? Fr = Zr : Qr = Zr;
+         for (var ar = xr; ar < dr; ++ar) {
+           var Cr = ar + Qr,
+             Ar = Kr * ar;
+           Br[pr++] = Xr[Ar + Lr], Br[pr++] = -Cr, Br[pr++] = Xr[Ar + lr], Br[pr++] = Cr
+         }
+         for (ar = Sr; ar < Er; ++ar) {
+           Cr = ar + Fr;
+           var fr = Kr * ar;
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L651-L658` → after: `L727-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L727-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L727-L794) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L651-L658)

```diff
-       Zs = (ss, ws, Gs) => Gs && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== ws ? ss.gyroButton : null,
-       Us = (ss, ws) => ws ? {
-         ...ss,
-         isHeld: Gs => Gs !== ws && ss.isHeld(Gs),
-         wasPressed: Gs => Gs !== ws && ss.wasPressed(Gs),
-         wasReleased: Gs => Gs !== ws && ss.wasReleased(Gs),
-         value: Gs => Gs === ws ? 0 : ss.value(Gs)
-       } : ss
+       scanComplete: function(rr, Wr, or, mr, xr, dr, gr, Xr, nr, Sr, Er) {
+         for (var Nr = 0, Ur = 2 * rr, zr = Wr, Dr = Wr + rr, pr = mr; pr < xr; ++pr) {
+           var Kr = pr + Zr,
+             Lr = Ur * pr;
+           Br[Nr++] = dr[Lr + zr], Br[Nr++] = -Kr, Br[Nr++] = dr[Lr + Dr], Br[Nr++] = Kr
+         }
+         for (pr = Xr; pr < nr; ++pr) {
+           Kr = pr + 1;
+           var lr = Ur * pr;
+           Br[Nr++] = Sr[lr + zr], Br[Nr++] = -Kr
+         }
+         var Qr = Nr >>> 1;
+         Vr(Br, Qr);
+         var Fr = 0;
+         for (pr = 0; pr < Qr; ++pr) {
+           var ar = 0 | Br[2 * pr + 1];
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L660-L686` → after: `L796-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L796-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L796-L988) · [Before (L660-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L660-L686)

```diff
-   45078: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => ns,
-       f: () => us
-     });
-     const us = ss => {
-       let {
-         mode: ws,
-         sneakHeld: Gs,
-         sneakPressed: us,
-         sneakTogglePressed: ns,
-         descending: cs,
-         canCrouch: Es,
-         toggled: Ks
-       } = ss;
-       return Es ? cs ? {
- ... (11 more removed lines; see GitHub link above)
+   43191: rr => {
+     function Wr(rr, or, mr) {
+       var xr = 0 | rr[mr];
+       if (xr <= 0) return [];
+       var Vr, Zr = new Array(xr);
+       if (mr === rr.length - 1)
+         for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = or;
+       else
+         for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = Wr(rr, or, mr + 1);
+       return Zr
+     }
+     rr.exports = function(rr, or) {
+       switch ("undefined" === typeof or && (or = 0), typeof rr) {
+         case "number":
+           if (rr > 0) return function(rr, Wr) {
+             var or, mr;
+ ... (177 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L689` → after: `L991-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L991-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L991-L1004) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L689)

```diff
-     class ns {
+     var mr = or(43156)
+   },
+   43156: rr => {
+     function Wr(rr, Wr) {
+       var or = rr._map[Wr];
+       if (delete rr.hash[Wr], delete rr._map[Wr], or === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
+       else {
+         var mr = rr.list.pop();
+         rr.list[or] = mr;
+         var xr = rr._idList.pop();
+         rr._idList[or] = xr, rr._map[xr] = or
+       }
+     }
+     rr.exports = class {
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L691` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L1006) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L691)

```diff
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L693-L694` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L1008-L1012) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L693-L694)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+       add(rr, Wr) {
+         if ("number" === typeof this._map[rr]) {
+           var or = this._map[rr];
+           this.hash[rr] = Wr, this.list[or] = Wr, this._idList[or] = rr
+         } else this._map[rr] = this.list.length, this.hash[rr] = Wr, this.list.push(Wr), this._idList.push(rr)
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L696-L702` → after: `L1014-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1014-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L1014-L1024) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L696-L702)

```diff
-       filter(ss, ws) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = ws, this.graceEndsMs = ws + 500);
-         const Gs = ws < this.graceEndsMs;
-         return Gs && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ws + 300))), ss.sneakHeld ? Gs && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: ss.sneakHeld && !this.ignoringHeld,
-           sneakPressed: ss.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: ss.sneakTogglePressed && !Gs
+       remove(rr) {
+         var Wr = this._map[rr];
+         this.hash[rr] = null, this.list[Wr] = null, this._pendingRemovals.push(rr)
+       }
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       }
+       flush() {
+         for (var rr = 0; rr < this._pendingRemovals.length; rr++) {
+           var or = this._pendingRemovals[rr];
+           null === this.hash[or] && Wr(this, or)
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L707-L708` → after: `L1030-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1030-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L1030-L1034) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L707-L708)

```diff
-   45053: (ss, ws, Gs) => {
-     Gs(11403)
+   43095: rr => {
+     rr.exports = function(rr) {
+       for (var Wr = new Array(rr), or = 0; or < rr; ++or) Wr[or] = or;
+       return Wr
+     }
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L710-L800` → after: `L1036-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1036-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/298.js#L1036-L1190) · [Before (L710-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/298.js#L710-L800)

```diff
-   45056: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Cs
-     });
-     var us = Gs(25),
-       ns = Gs(11320),
-       cs = Gs(11324),
-       Es = Gs(10702),
-       Ks = Gs(10727),
-       bs = Gs(10710),
-       os = Gs(45059),
-       Zs = Gs(45065),
-       Us = Gs(10739),
-       Ps = Gs(10674),
-       xs = Gs(11236),
-       qs = Gs(11346);
- ... (75 more removed lines; see GitHub link above)
+   43101: rr => {
+     function Wr(rr) {
+       return !!rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
+     }
+     rr.exports = function(rr) {
+       return null != rr && (Wr(rr) || function(rr) {
+         return "function" === typeof rr.readFloatLE && "function" === typeof rr.slice && Wr(rr.slice(0, 0))
+       }(rr) || !!rr._isBuffer)
+     }
+   },
+   43286: (rr, Wr, or) => {
+     rr = or.nmd(rr);
+     var mr = "__lodash_hash_undefined__",
+       xr = 9007199254740991,
+       Vr = "[object Arguments]",
+       Zr = "[object Boolean]",
+ ... (139 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L23` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L4-L71) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L4-L23)

```diff
-   44327: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       getBlockFaces: () => Ps,
-       getIngameIconUrl: () => ks,
-       getItemIconUrl: () => qs,
-       getItemTextureUrl: () => xs,
-       getParticleTextureUrl: () => Qs
-     });
-     var us = Gs(6265),
-       ns = Gs(41027),
-       cs = Gs(11854),
-       Es = Gs(5498);
-     const Ks = new Set,
-       bs = new Set;
-     let os = null;
- 
- ... (4 more removed lines; see GitHub link above)
+   41544: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       h: () => Nr,
+       l: () => gr,
+       p: () => Rr
+     });
+     var mr = or(41312),
+       xr = or(41230),
+       Vr = or(41481),
+       Zr = or(41352);
+     class dr {
+       get i4() {
+         return this._isDisposed
+       }
+       constructor(rr, Wr, or) {
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L25-L30` → after: `L73-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L73-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L73-L132) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L25-L30)

```diff
- 
-     function Us(ss, ws) {
-       try {
-         return (0, cs.getDefaultTexture)(ss, ws).url
-       } catch {
-         return Zs(ss), null
+     class Rr {
+       get i4() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(rr) {
+         const Wr = 0 != rr;
+         this._instanceDivisor = rr, Wr !== this._instanced && (this._instanced = Wr, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const rr = this.getData();
+         return rr ? Array.isArray(rr) ? rr.length / (this.byteStride / 4) - this.byteOffset / 4 : (rr.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(rr, Wr, or, mr, xr, Zr, nr, Sr, Er, Br) {
+ ... (44 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L35-L49` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L184-L205) · [Before (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L35-L49)

```diff
-       var ws, Gs;
-       const cs = ns.m[ss];
-       if (!cs || cs.itemTexture || !cs.textureInfo) return null;
-       const {
-         textureInfo: Ks,
-         texturePerSide: bs
-       } = cs, os = ss => {
-         return "string" === typeof(ws = bs && Array.isArray(Ks) ? Ks[bs[ss]] : Ks) ? Us(ws, Es.g.BLOCK) : ws && "object" === typeof ws && "animTextures" in ws ? Us((0, us.l)(ws), Es.g.BLOCK) : null;
-         var ws
-       }, Zs = os(2);
-       return Zs ? {
-         top: Zs,
-         left: null !== (ws = os(4)) && void 0 !== ws ? ws : Zs,
-         right: null !== (Gs = os(0)) && void 0 !== Gs ? Gs : Zs
-       } : null
+       switch (rr) {
+         case Rr.UVKind:
+         case Rr.UV2Kind:
+         case Rr.UV3Kind:
+         case Rr.UV4Kind:
+         case Rr.UV5Kind:
+         case Rr.UV6Kind:
+           return 2;
+         case Rr.NormalKind:
+         case Rr.PositionKind:
+           return 3;
+         case Rr.ColorKind:
+         case Rr.ColorInstanceKind:
+         case Rr.MatricesIndicesKind:
+         case Rr.MatricesIndicesExtraKind:
+         case Rr.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L53-L55` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L209) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L53-L55)

```diff
-       var ws;
-       const Gs = ns.m[ss];
-       return Us(null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.itemTexture) && void 0 !== ws ? ws : "string" === typeof(null === Gs || void 0 === Gs ? void 0 : Gs.textureInfo) ? Gs.textureInfo : ss, Es.g.ITEM)
+       return rr instanceof Int8Array ? Rr.BYTE : rr instanceof Uint8Array ? Rr.UNSIGNED_BYTE : rr instanceof Int16Array ? Rr.SHORT : rr instanceof Uint16Array ? Rr.UNSIGNED_SHORT : rr instanceof Int32Array ? Rr.INT : rr instanceof Uint32Array ? Rr.UNSIGNED_INT : Rr.FLOAT
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L59-L60` → after: `L213-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L213-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L213-L303) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L59-L60)

```diff
-       var ws, Gs;
-       return ns.m[ss] ? null !== (ws = null === (Gs = Ps(ss)) || void 0 === Gs ? void 0 : Gs.top) && void 0 !== ws ? ws : xs(ss) : null
+       return (0, Vr.p)(rr)
+     }
+ 
+     function Sr(rr, Wr, or, mr, xr, Zr, dr, Rr) {
+       (0, Vr.h)(rr, Wr, or, mr, xr, Zr, dr, ((rr, Wr) => {
+         for (let or = 0; or < mr; or++) Rr(rr[or], Wr + or)
+       }))
+     }
+ 
+     function Er(rr, Wr, or, mr, xr, Zr, dr, Rr) {
+       return (0, Vr.m)(rr, Wr, or, mr, xr, Zr, dr, Rr)
+     }
+     Rr._Counter = 0, Rr.BYTE = 5120, Rr.UNSIGNED_BYTE = 5121, Rr.SHORT = 5122, Rr.UNSIGNED_SHORT = 5123, Rr.INT = 5124, Rr.UNSIGNED_INT = 5125, Rr.FLOAT = 5126, Rr.HALF_FLOAT = 5131, Rr.PositionKind = "position", Rr.NormalKind = "normal", Rr.TangentKind = "tangent", Rr.UVKind = " … [truncated]
+     let Br = !1;
+ 
+     function Nr() {
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L64` → after: `L307-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L307-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L307-L443) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L64)

```diff
-       return Us(ss, Es.g.ICON)
+       switch (rr) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${rr}'`)
+       }
+     }
+ ... (121 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L68-L71` → after: `L447-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L447-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L447-L1165) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L68-L71)

```diff
-       try {
-         return Gs(5650)(`./${ss}.png`)
-       } catch {
-         return Zs(ss), null
+       const Wr = rr.buffer;
+       if (Wr instanceof ArrayBuffer) return rr;
+       const or = new ArrayBuffer(rr.byteLength);
+       return new Uint8Array(or).set(new Uint8Array(Wr, rr.byteOffset, rr.byteLength)), or
+     }
+   },
+   41312: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => mr
+     });
+     class mr {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = mr._Counter++
+ ... (703 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L75` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L1169) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L75)

```diff
-   41055: (ss, ws, Gs) => {
+   41645: (rr, Wr, or) => {
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L79-L235` → after: `L1173-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L1173-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/299.js#L1173-L1295) · [Before (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/299.js#L79-L235)

```diff
-     const us = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (141 more removed lines; see GitHub link above)
+     var mr = or(41374);
+     class xr {
+       constructor(rr, Wr, or) {
+         this._cameraPosition = Wr, this._behavior = or, this.activeInput = !1, this.speed = 1, this.Kxr = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const rr = this._scene.pD().getDeltaTime(),
+           Wr = this._getEffectiveDeltaMs(rr);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.H0(0), this.rotationDeltaCurrentFrame.H0(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ior(this._calculateCurrentVelocity(this._p … [truncated]
+       }
+       resetRotationVelocity() {
+         this._rotationVelocity.H0(0), this.rotationAccumulatedPixels.H0(0)
+       }
+       resetPanVelocity() {
+ ... (107 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   41096: (ss, ws, Gs) => {
+   41614: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L172` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L6) · [Before (L6-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L6-L172)

```diff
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
-     function us(ss) {
-       return parseInt(ss.toString().replace(/\W/g, ""))
-     }
- 
-     function ns(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
- ... (151 more removed lines; see GitHub link above)
+       c: () => Cr
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L174-L175` → after: `L8-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L8-L1033) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L174-L175)

```diff
-     var us = Gs(41092);
-     (0, us.j)()
+     var mr = or(41414),
+       xr = or(41421),
+       Vr = or(41374),
+       Zr = or(41621),
+       dr = or(41657),
+       Rr = or(41583),
+       gr = or(41513);
+     let Xr = (() => {
+       var rr;
+       let Wr, or, Zr, dr, Xr, nr, Sr, Er, Br, Nr, Ur, zr = [],
+         Dr = [],
+         pr = [],
+         Kr = [],
+         Lr = [],
+         lr = [],
+         Qr = [],
+ ... (1010 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L177-L186` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1035) · [Before (L177-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L177-L186)

```diff
-   41101: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       const Gs = [];
-       for (let us = 0; us < ss; ++us) Gs.push(ws());
-       return Gs
-     }
- 
-     function ns(ss, ws) {
-       return us(ss, ws)
-     }
+   41835: (rr, Wr, or) => {
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L188-L190` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1037-L1038) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L188-L190)

```diff
-       b: () => us,
-       f: () => ns,
-       h: () => Es
+       e: () => Lr,
+       g: () => Fr
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L192-L201` → after: `L1040-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1040-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1040-L1381) · [Before (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L192-L201)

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
+     var mr = or(41457),
+       xr = or(41544),
+       Vr = or(41794),
+       Zr = or(41842),
+       dr = or(41690),
+       Rr = or(41440),
+       gr = or(41510),
+       Xr = or(41374),
+       nr = or(41759),
+       Sr = or(41754),
+       Er = or(41740),
+       Br = or(41731),
+       Nr = or(41767);
+     const Ur = {
+       effect: null,
+       subMesh: null
+ ... (326 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L203-L207` → after: `L1383-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1383-L1426) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L203-L207)

```diff
-         return us.next = ns, ns.previous = us, ss[ws] = ns, () => {
-           const Gs = ns.previous;
-           if (!Gs) return;
-           const us = ns.next;
-           us ? (Gs.next = us, us.previous = Gs) : (Gs.next = void 0, ss[ws] = Gs), ns.next = void 0, ns.previous = void 0
+         const or = Object.keys(this._options);
+         for (const mr of or) {
+           const rr = this._options[mr];
+           Array.isArray(rr) && (this._options[mr] = rr.slice(0))
+         }
+         this.stencil.copyTo(Wr.stencil);
+         for (const mr in this._textures) Wr.setTexture(mr, this._textures[mr]);
+         for (const mr in this._internalTextures) Wr.setInternalTexture(mr, this._internalTextures[mr]);
+         for (const mr in this._textureArrays) Wr.setTextureArray(mr, this._textureArrays[mr]);
+         for (const mr in this._externalTextures) Wr.setExternalTexture(mr, this._externalTextures[mr]);
+         for (const mr in this._ints) Wr.setInt(mr, this._ints[mr]);
+         for (const mr in this._uints) Wr.setUInt(mr, this._uints[mr]);
+         for (const mr in this._floats) Wr.setFloat(mr, this._floats[mr]);
+         for (const mr in this._floatsArrays) Wr.setFloats(mr, this._floatsArrays[mr]);
+         for (const mr in this._colors3) Wr.setColor3(mr, this._colors3[mr]);
+         for (const mr in this._colors3Arrays) Wr._colors3Arrays[mr] = this._colors3Arrays[mr];
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L209-L211` → after: `L1428-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1428-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1428-L1474) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L209-L211)

```diff
-       }(ss, Gs, ws)));
-       return () => {
-         for (const ss of Gs) ss?.()
+         this._textures = {}, this._internalTextures = {}, super.dispose(rr, Wr, or)
+       }
+       serialize() {
+         const rr = Rr.c.Serialize(this);
+         let Wr;
+         for (Wr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._texture … [truncated]
+         for (Wr in rr.textureArrays = {}, this._textureArrays) {
+           rr.textureArrays[Wr] = [];
+           const or = this._textureArrays[Wr];
+           for (let mr = 0; mr < or.length; mr++) rr.textureArrays[Wr].push(or[mr].serialize())
+         }
+         for (Wr in rr.ints = {}, this._ints) rr.ints[Wr] = this._ints[Wr];
+         for (Wr in rr.uints = {}, this._uints) rr.uints[Wr] = this._uints[Wr];
+         for (Wr in rr.floats = {}, this._floats) rr.floats[Wr] = this._floats[Wr];
+         for (Wr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Wr] = this._floatsArrays[Wr];
+         for (Wr in rr.colors3 = {}, this._colors3) {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L214-L223` → after: `L1477-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1477-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1477-L1570) · [Before (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L214-L223)

```diff
-   },
-   41135: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => cs,
-       c: () => ns
-     });
-     const us = {};
- 
-     function ns(ss, ws) {
-       us[ss] = ws
+     zr.SnippetUrl = "https://snippet.babylonjs.com";
+     var Dr, pr, Kr = or(41263);
+     class Lr extends Vr.e {
+       _isShaderMaterial(rr) {
+         return !!rr && "ShaderMaterial" === rr.getClassName()
+       }
+       constructor(rr) {
+         let Wr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Vr = arguments.length > 5 ? arguments[5] : void 0,
+           Zr = arguments.length > 6 ? arguments[6] : void 0,
+           dr = arguments.length > 7 ? arguments[7] : void 0;
+         super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Wr, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Vr, this.useVertexAlpha = Zr, this.color = new  … [truncated]
+         const Rr = {
+           attributes: [xr.p.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L225-L227` → after: `L1572-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/300.js#L1572-L1579) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/300.js#L225-L227)

```diff
- 
-     function cs(ss) {
-       return us[ss]
+     Lr.ForceGLSL = !1;
+     class lr extends Zr.b {
+       constructor(rr, Wr) {
+         super(rr, Wr), this.intersectionThreshold = Wr.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L3)

```diff
- export const ids = [301, 307];
+ export const ids = [301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L5-L25)

```diff
-   42256: ss => {
-     ss.exports = function(ss) {
-       return null != ss && null != ss.constructor && "function" === typeof ss.constructor.isBuffer && ss.constructor.isBuffer(ss)
-     }
-   },
-   42245: (ss, ws, Gs) => {
-     var us = Gs(42250),
-       ns = Gs(42254),
-       cs = Gs(42256);
-     Gs.g.__TYPEDARRAY_POOL || (Gs.g.__TYPEDARRAY_POOL = {
-       UINT8: ns([32, 0]),
-       UINT16: ns([32, 0]),
-       UINT32: ns([32, 0]),
-       INT8: ns([32, 0]),
-       INT16: ns([32, 0]),
-       INT32: ns([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41860: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => Io
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L27-L31` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L8-L12) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L27-L31)

```diff
-     var Es = "undefined" !== typeof Uint8ClampedArray,
-       Ks = Gs.g.__TYPEDARRAY_POOL;
-     Ks.UINT8C || (Ks.UINT8C = ns([32, 0])), Ks.BUFFER || (Ks.BUFFER = ns([32, 0]));
-     var bs = Ks.DATA,
-       os = Ks.BUFFER;
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr);
+     const Zr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       dr = 3e3;
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L34-L38` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L15) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L34-L38)

```diff
-       if (ss) {
-         var ws = ss.length || ss.byteLength,
-           Gs = us.log2(ws);
-         bs[Gs].push(ss)
-       }
+       return rr.down && rr.inPlay && !rr.bound
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L41-L49` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L18-L25) · [Before (L41-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L41-L49)

```diff
-     function Us(ss) {
-       ss = us.nextPow2(ss);
-       var ws = us.log2(ss),
-         Gs = bs[ws];
-       return Gs.length > 0 ? Gs.pop() : new ArrayBuffer(ss)
-     }
- 
-     function Ps(ss) {
-       return new Uint8Array(Us(ss), 0, ss)
+     function gr(rr, Wr) {
+       let or = 0,
+         mr = rr.length;
+       for (; or < mr;) {
+         const xr = or + mr >> 1;
+         rr[xr].atMs <= Wr ? or = xr + 1 : mr = xr
+       }
+       return or - 1
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L53` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L29-L33) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L53)

```diff
-       return new Uint16Array(Us(2 * ss), 0, ss)
+       let {
+         code: Wr,
+         unbound: or
+       } = rr;
+       return `${Wr}:${or}`
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L56-L58` → after: `L36-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L36-L72) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L56-L58)

```diff
-     function qs(ss) {
-       return new Uint32Array(Us(4 * ss), 0, ss)
-     }
+     function nr(rr, Wr) {
+       return Wr[1] - rr[1] || (rr[0] < Wr[0] ? -1 : 1)
+     }
+     const Sr = {
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L61` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L75-L79) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L61)

```diff
-       return new Int8Array(Us(ss), 0, ss)
+       var Wr;
+       const or = Sr[rr];
+       if (void 0 !== or) return or;
+       const mr = null !== (Wr = /^(?:Key|Digit)(.)$/.exec(rr)) && void 0 !== Wr ? Wr : /^Numpad(.+)$/.exec(rr);
+       return null !== mr ? rr.startsWith("Numpad") ? `Num ${mr[1]}` : mr[1] : rr
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L65` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L87-L91) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L65)

```diff
-       return new Int16Array(Us(2 * ss), 0, ss)
+       const Wr = Math.max(0, Math.floor(rr / 1e3)),
+         or = Math.floor(Wr / 3600),
+         mr = Math.floor(Wr % 3600 / 60),
+         xr = String(Wr % 60).padStart(2, "0");
+       return or > 0 ? `${or}:${String(mr).padStart(2,"0")}:${xr}` : `${mr}:${xr}`
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L68-L69` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L94-L95) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L68-L69)

```diff
-     function Ms(ss) {
-       return new Int32Array(Us(4 * ss), 0, ss)
+     function pr(rr, Wr) {
+       return getComputedStyle(rr).getPropertyValue(Wr).trim()
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L72-L73` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L98-L106) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L72-L73)

```diff
-     function ls(ss) {
-       return new Float32Array(Us(4 * ss), 0, ss)
+     function Kr(rr, Wr) {
+       switch (rr.kind) {
+         case "note":
+           return rr.label;
+         case "hidden":
+           return Wr.tabHidden;
+         default:
+           return Wr[rr.kind]
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L77` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L110-L127) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L77)

```diff
-       return new Float64Array(Us(8 * ss), 0, ss)
+       let {
+         draw: Wr,
+         className: or
+       } = rr;
+       const xr = (0, mr.useRef)(null);
+       return (0, mr.useEffect)((() => {
+         const rr = xr.current,
+           or = rr.getContext("2d");
+         if (null === Wr || null === or) return;
+         const {
+           clientWidth: mr,
+           clientHeight: Vr
+         } = rr, Zr = window.devicePixelRatio;
+         rr.width = Math.round(mr * Zr), rr.height = Math.round(Vr * Zr), or.setTransform(Zr, 0, 0, Zr, 0, 0), Wr(or, mr, Vr, rr)
+       }), [Wr]), (0, Ur.jsx)("canvas", {
+         ref: xr,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L81` → after: `L131-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L131-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L131-L350) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L81)

```diff
-       return Es ? new Uint8ClampedArray(Us(ss), 0, ss) : Ps(ss)
+       let {
+         controller: Wr,
+         frames: or,
+         input: xr,
+         markers: Vr,
+         inactiveRanges: Zr,
+         videoGaps: gr,
+         labels: Xr
+       } = rr;
+       const {
+         timeline: Sr
+       } = Wr, lr = (0, mr.useRef)(null), [Qr, Fr] = (0, mr.useState)(0), [ar, Cr] = (0, mr.useState)(null), Ar = (0, mr.useRef)(null), fr = Math.max(1, Sr.durationMs);
+       ! function(rr, Wr, or) {
+         (0, mr.useEffect)((() => {
+           let mr = 0,
+             xr = NaN;
+ ... (204 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L85-L128` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L365-L371) · [Before (L85-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L85-L128)

```diff
-       return new DataView(Us(ss), 0, ss)
-     }
-     ws.free = function(ss) {
-       if (cs(ss)) os[us.log2(ss.length)].push(ss);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ss) && (ss = ss.buffer), !ss) return;
-         var ws = ss.length || ss.byteLength,
-           Gs = 0 | us.log2(ws);
-         bs[Gs].push(ss)
-       }
-     }, ws.freeUint8 = ws.freeUint16 = ws.freeUint32 = ws.freeInt8 = ws.freeInt16 = ws.freeInt32 = ws.freeFloat32 = ws.freeFloat = ws.freeFloat64 = ws.freeDouble = ws.freeUint8Clamped = ws.freeDataView = function(ss) {
-       Zs(ss.buffer)
-     }, ws.freeArrayBuffer = Zs, ws.freeBuffer = function(ss) {
-       os[us.log2(ss.length)].push(ss)
-     }, ws.malloc = function(ss, ws) {
-       if (void 0 === ws || "arraybuffer" === ws) return Us(ss);
- ... (28 more removed lines; see GitHub link above)
+       const Wr = rr.filter((rr => rr.endMs > rr.startMs)).sort(((rr, Wr) => rr.startMs - Wr.startMs)),
+         or = [];
+       for (const mr of Wr) {
+         const rr = or.at(-1);
+         void 0 !== rr && mr.startMs <= rr.endMs ? rr.endMs = Math.max(rr.endMs, mr.endMs) : or.push({
+           ...mr
+         })
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L130-L132` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L373) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L130-L132)

```diff
-       return null
-     }, ws.mallocArrayBuffer = Us, ws.mallocUint8 = Ps, ws.mallocUint16 = xs, ws.mallocUint32 = qs, ws.mallocInt8 = ks, ws.mallocInt16 = Qs, ws.mallocInt32 = Ms, ws.mallocFloat32 = ws.mallocFloat = ls, ws.mallocFloat64 = ws.mallocDouble = Cs, ws.mallocUint8Clamped = ms, ws.mallocD … [truncated]
-       for (var ss = 0; ss < 32; ++ss) Ks.UINT8[ss].length = 0, Ks.UINT16[ss].length = 0, Ks.UINT32[ss].length = 0, Ks.INT8[ss].length = 0, Ks.INT16[ss].length = 0, Ks.INT32[ss].length = 0, Ks.FLOAT[ss].length = 0, Ks.DOUBLE[ss].length = 0, Ks.UINT8C[ss].length = 0, bs[ss].length  … [truncated]
+       return or
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L201` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L375-L380) · [Before (L134-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L134-L201)

```diff
-   },
-   42250: (ss, ws) => {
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
+     class Gr {
+       constructor(rr) {
+         this.zS = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zS = br(rr), this.positionStarts = [];
+         let Wr = 0;
+         for (const or of this.zS) this.positionStarts.push(Wr), Wr += or.endMs - or.startMs;
+         this.durationMs = Wr
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L203-L220` → after: `L382-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L382-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L382-L393) · [Before (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L203-L220)

```diff
-       var ns
-     };
-     var us, ns = Gs(42245),
-       cs = Gs(42262),
-       Es = Gs(42272);
- 
-     function Ks(ss, ws) {
-       for (var Gs = 0; Gs < ss; ++Gs)
-         if (!(ws[Gs] <= ws[Gs + ss])) return !0;
-       return !1
-     }
- 
-     function bs(ss, ws, Gs, us) {
-       for (var ns = 0, cs = 0, Es = 0, bs = ss.length; Es < bs; ++Es) {
-         var os = ss[Es];
-         if (!Ks(ws, os)) {
- ... (2 more removed lines; see GitHub link above)
+       get startMs() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.zS[0]) || void 0 === Wr ? void 0 : Wr.startMs) && void 0 !== rr ? rr : 0
+       }
+       get endMs() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.zS.at(-1)) || void 0 === Wr ? void 0 : Wr.endMs) && void 0 !== rr ? rr : 0
+       }
+       toPosition(rr) {
+         for (let Wr = 0; Wr < this.zS.length; Wr++) {
+           const or = this.zS[Wr];
+           if (rr < or.endMs) return this.positionStarts[Wr] + Math.max(0, rr - or.startMs)
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L223-L243` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L397-L409) · [Before (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L223-L243)

```diff
-       return cs
-     }
- 
-     function os(ss, ws, Gs, us) {
-       var Ks = ss.length,
-         os = ws.length;
-       if (!(Ks <= 0 || os <= 0)) {
-         var Zs = ss[0].length >>> 1;
-         if (!(Zs <= 0)) {
-           var Us, Ps = ns.mallocDouble(2 * Zs * Ks),
-             xs = ns.mallocInt32(Ks);
-           if ((Ks = bs(ss, Zs, Ps, xs)) > 0) {
-             if (1 === Zs && us) cs.init(Ks), Us = cs.sweepComplete(Zs, Gs, 0, Ks, Ps, xs, 0, Ks, Ps, xs);
-             else {
-               var qs = ns.mallocDouble(2 * Zs * os),
-                 ks = ns.mallocInt32(os);
- ... (5 more removed lines; see GitHub link above)
+       toTime(rr) {
+         const Wr = Math.max(0, Math.min(this.durationMs, rr));
+         for (let or = this.zS.length - 1; or >= 0; or--)
+           if (Wr >= this.positionStarts[or]) return this.zS[or].startMs + (Wr - this.positionStarts[or]);
+         return this.startMs
+       }
+       contains(rr) {
+         return this.zS.some((Wr => rr >= Wr.startMs && rr < Wr.endMs))
+       }
+       nextPlayableTime(rr) {
+         for (const Wr of this.zS) {
+           if (rr < Wr.startMs) return Wr.startMs;
+           if (rr < Wr.endMs) return rr
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L266-L393` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L416) · [Before (L266-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L266-L393)

```diff
-       var ws = "bruteForce" + (ss ? "Full" : "Partial"),
-         us = [],
-         Es = Ps.slice();
-       ss || Es.splice(3, 0, ns);
-       var Ks = ["function " + ws + "(" + Es.join() + "){"];
- 
-       function bs(ws, ns) {
-         var Es = function(ss, ws, us) {
-           var ns = "bruteForce" + (ss ? "Red" : "Blue") + (ws ? "Flip" : "") + (us ? "Full" : ""),
-             Es = ["function ", ns, "(", Ps.join(), "){", "var ", cs, "=2*", Gs, ";"],
-             Ks = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             bs = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (us ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return ss ? Es.push(Ks, "Q", ":", bs) : Es.push(bs, "Q", ":", Ks), us ? Es.push("if(y1<x0||x1<y0)continue;") : ws ? Es.push("if(y0<=x0||x1<y0)continue;") : Es.push("if(y0<x0||x1<y0)continue;"), Es.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: ns,
-             code: Es.join("")
-           }
- ... (112 more removed lines; see GitHub link above)
+       return [...rr].sort(((rr, Wr) => rr.startMs - Wr.startMs))
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L396-L411` → after: `L419-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L419-L432) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L396-L411)

```diff
-     function Fs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
-       var Us = 2 * ss,
-         Ps = bs * Us,
-         xs = os[Ps + ws];
-       ss: for (var qs = ns, ks = ns * Us; qs < cs; ++qs, ks += Us) {
-         var Qs = Es[ks + ws],
-           Ms = Es[ks + ws + ss];
-         if (!(xs < Qs || Ms < xs) && (!us || xs !== Qs)) {
-           for (var ls, Cs = Ks[qs], ms = ws + 1; ms < ss; ++ms) {
-             Qs = Es[ks + ms], Ms = Es[ks + ms + ss];
-             var gs = os[Ps + ms],
-               rs = os[Ps + ms + ss];
-             if (Ms < gs || rs < Qs) continue ss
-           }
-           if (void 0 !== (ls = us ? Gs(Zs, Cs) : Gs(Cs, Zs))) return ls
-         }
+     function er(rr, Wr) {
+       let or = 1 / 0,
+         mr = -1 / 0;
+       const xr = rr => {
+         or = Math.min(or, rr), mr = Math.max(mr, rr)
+       };
+       for (const Vr of [...rr.videoSegments, ...rr.telemetryChunks]) xr(Vr.startMs), xr(Vr.endMs);
+       for (const Vr of rr.domEvents) xr(Wr.toEpoch(Vr.timestamp));
+       return or < mr ? {
+         startMs: or,
+         endMs: mr
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L414-L434` → after: `L435-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L435-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L435-L465) · [Before (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L414-L434)

```diff
- 
-     function zs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
-       var Zs = 2 * ss,
-         Us = Ks * Zs,
-         Ps = bs[Us + ws];
-       ss: for (var xs = us, qs = us * Zs; xs < ns; ++xs, qs += Zs) {
-         var ks = Es[xs];
-         if (ks !== os) {
-           var Qs = cs[qs + ws],
-             Ms = cs[qs + ws + ss];
-           if (!(Ps < Qs || Ms < Ps)) {
-             for (var ls = ws + 1; ls < ss; ++ls) {
-               Qs = cs[qs + ls], Ms = cs[qs + ls + ss];
-               var Cs = bs[Us + ls],
-                 ms = bs[Us + ls + ss];
-               if (Ms < Cs || ms < Qs) continue ss
- ... (5 more removed lines; see GitHub link above)
+     class Ir {
+       constructor(rr, Wr) {
+         this.wallNowMs = Wr, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = rr, this.anchorWallMs = Wr()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(rr) {
+         return this.playingState ? this.anchorTimeMs + (rr - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L437-L476` → after: `L468-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L468-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L468-L478) · [Before (L437-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L437-L476)

```diff
-   },
-   42279: (ss, ws, Gs) => {
-     ss.exports = function(ss, ws, Gs, Es, Ks, bs) {
-       if (Es <= Gs + 1) return Gs;
-       var os = Gs,
-         Zs = Es,
-         Us = Es + Gs >>> 1,
-         Ps = 2 * ss,
-         xs = Us,
-         qs = Ks[Ps * Us + ws];
-       for (; os < Zs;) {
-         if (Zs - os < ns) {
-           cs(ss, ws, os, Zs, Ks, bs), qs = Ks[Ps * Us + ws];
-           break
-         }
-         var ks = Zs - os,
- ... (24 more removed lines; see GitHub link above)
+     const vr = "bloxd-clock";
+     class Mr {
+       constructor(rr) {
+         this.samples = void 0, this.samples = [];
+         for (const or of rr) {
+           var Wr;
+           const rr = or.data;
+           or.type === cr.d.Custom && (null === rr || void 0 === rr ? void 0 : rr.tag) === vr && "number" === typeof(null === (Wr = rr.payload) || void 0 === Wr ? void 0 : Wr.epochMs) && this.samples.push({
+             domMs: or.timestamp,
+             offsetMs: rr.payload.epochMs - or.timestamp
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L479-L492` → after: `L482-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L482-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L482-L494) · [Before (L479-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L479-L492)

```diff
-       return us(ss, ws, Gs, Us, Ks, bs, Ks[Ps * Us + ws])
-     };
-     var us = Gs(42283)("lo<p0", ["p0"]),
-       ns = 8;
- 
-     function cs(ss, ws, Gs, us, ns, cs) {
-       for (var Es = 2 * ss, Ks = Es * (Gs + 1) + ws, bs = Gs + 1; bs < us; ++bs, Ks += Es)
-         for (var os = ns[Ks], Zs = bs, Us = Es * (bs - 1); Zs > Gs && ns[Us + ws] > os; --Zs, Us -= Es) {
-           for (var Ps = Us, xs = Us + Es, qs = 0; qs < Es; ++qs, ++Ps, ++xs) {
-             var ks = ns[Ps];
-             ns[Ps] = ns[xs], ns[xs] = ks
-           }
-           var Qs = cs[Zs];
-           cs[Zs] = cs[Zs - 1], cs[Zs - 1] = Qs
+       toEpoch(rr) {
+         return rr + this.offsetAtDom(rr)
+       }
+       toDom(rr) {
+         return rr - this.offsetAtDom(rr)
+       }
+       offsetAtDom(rr) {
+         var Wr, or;
+         let mr = 0,
+           xr = this.samples.length - 1;
+         for (; mr < xr;) {
+           const Wr = Math.ceil((mr + xr) / 2);
+           this.samples[Wr].domMs <= rr ? mr = Wr : xr = Wr - 1
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L494-L510` → after: `L496-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L496-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L496-L508) · [Before (L494-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L494-L510)

```diff
-     }
-   },
-   42283: ss => {
-     ss.exports = function(ss, Gs) {
-       var us = "abcdef".split("").concat(Gs),
-         ns = [];
-       ss.indexOf("lo") >= 0 && ns.push("lo=e[k+n]");
-       ss.indexOf("hi") >= 0 && ns.push("hi=e[k+o]");
-       return us.push(ws.replace("_", ns.join()).replace("$", ss)), Function.apply(void 0, us)
-     };
-     var ws = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   42267: ss => {
-     ss.exports = function(ss, us) {
-       us <= 4 * ws ? Gs(0, us - 1, ss) : os(0, us - 1, ss)
-     };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Wr = null === (or = this.samples[mr]) || void 0 === or ? void 0 : or.offsetMs) && void 0 !== Wr ? Wr : 0
+       }
+     }
+     const Jr = new Set([cr.e.MouseMove, cr.e.MouseInteraction, cr.e.Scroll, cr.e.Input, cr.e.TouchMove, cr.e.Drag]),
+       qr = "bloxd-active",
+       Hr = "player_death",
+       ur = "error",
+       Tr = {
+         $exception: "error",
+         [ur]: "error",
+         death: "death",
+         [Hr]: "death"
+       };
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L513-L519` → after: `L511-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L511-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L511-L522) · [Before (L513-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L513-L519)

```diff
-       for (var us = 2 * (ss + 1), ns = ss + 1; ns <= ws; ++ns) {
-         for (var cs = Gs[us++], Es = Gs[us++], Ks = ns, bs = us - 2; Ks-- > ss;) {
-           var os = Gs[bs - 2],
-             Zs = Gs[bs - 1];
-           if (os < cs) break;
-           if (os === cs && Zs < Es) break;
-           Gs[bs] = os, Gs[bs + 1] = Zs, bs -= 2
+       return function(rr, Wr) {
+         const or = [];
+         for (const mr of rr) {
+           let rr = mr.startMs;
+           for (const xr of Wr) xr.endMs <= rr || xr.startMs >= mr.endMs || (xr.startMs > rr && or.push({
+             startMs: rr,
+             endMs: xr.startMs
+           }), rr = Math.max(rr, xr.endMs));
+           rr < mr.endMs && or.push({
+             startMs: rr,
+             endMs: mr.endMs
+           })
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L521-L529` → after: `L524-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L524-L535) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L521-L529)

```diff
-         Gs[bs] = cs, Gs[bs + 1] = Es
-       }
-     }
- 
-     function us(ss, ws, Gs) {
-       ws *= 2;
-       var us = Gs[ss *= 2],
-         ns = Gs[ss + 1];
-       Gs[ss] = Gs[ws], Gs[ss + 1] = Gs[ws + 1], Gs[ws] = us, Gs[ws + 1] = ns
+         return or
+       }(function(rr) {
+         const Wr = [];
+         for (const or of rr) {
+           const rr = Wr.at(-1);
+           void 0 !== rr && or.atMs - rr.endMs <= 5e3 ? rr.endMs = or.atMs : Wr.push({
+             startMs: or.atMs,
+             endMs: or.atMs
+           })
+         }
+         return Wr
+       }(rr), br([...Wr, ...or])).filter((rr => rr.endMs - rr.startMs >= 1e3))
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L532-L533` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L538-L540) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L532-L533)

```diff
-     function ns(ss, ws, Gs) {
-       ws *= 2, Gs[ss *= 2] = Gs[ws], Gs[ss + 1] = Gs[ws + 1]
+     function sr(rr) {
+       var Wr, or, mr;
+       return rr.type === cr.d.IncrementalSnapshot ? Jr.has(null !== (or = null === (mr = rr.data) || void 0 === mr ? void 0 : mr.source) && void 0 !== or ? or : -1) : rr.type === cr.d.Custom && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.tag) === qr
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L536-L540` → after: `L552-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L552-L561) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L536-L540)

```diff
-     function cs(ss, ws, Gs, us) {
-       ws *= 2, Gs *= 2;
-       var ns = us[ss *= 2],
-         cs = us[ss + 1];
-       us[ss] = us[ws], us[ss + 1] = us[ws + 1], us[ws] = us[Gs], us[ws + 1] = us[Gs + 1], us[Gs] = ns, us[Gs + 1] = cs
+     function Pr(rr) {
+       var Wr, or;
+       const mr = rr.data;
+       if (rr.type !== cr.d.IncrementalSnapshot || (null === mr || void 0 === mr ? void 0 : mr.source) !== cr.e.MouseInteraction) return null;
+       const xr = yr[null !== (Wr = mr.type) && void 0 !== Wr ? Wr : -1],
+         Vr = null !== xr && void 0 !== xr ? xr : ir[null !== (or = mr.type) && void 0 !== or ? or : -1];
+       return void 0 === Vr ? null : {
+         kind: 1 === mr.pointerType ? "touch" : Vr,
+         change: void 0 === xr ? -1 : 1
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L543-L544` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L564-L566) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L543-L544)

```diff
-     function Es(ss, ws, Gs, us, ns) {
-       ws *= 2, ns[ss *= 2] = ns[ws], ns[ws] = Gs, ns[ss + 1] = ns[ws + 1], ns[ws + 1] = us
+     function jr(rr) {
+       var Wr;
+       return rr.type === cr.d.IncrementalSnapshot && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.source) === cr.e.Scroll
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L548-L551` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L570-L601) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L548-L551)

```diff
-       ws *= 2;
-       var us = Gs[ss *= 2],
-         ns = Gs[ws];
-       return !(us < ns) && (us !== ns || Gs[ss + 1] > Gs[ws + 1])
+       const mr = [],
+         xr = {},
+         Vr = (rr, Wr) => {
+           const or = xr[rr];
+           void 0 !== or && (mr.push({
+             startMs: or.sinceMs,
+             endMs: Math.min(Wr, or.sinceMs + 6e4)
+           }), delete xr[rr])
+         };
+       let Zr = 0;
+       const dr = rr => {
+         for (; Zr < or.length && or[Zr].startMs <= rr; Zr++) Vr("mouse", or[Zr].startMs), Vr("touch", or[Zr].startMs)
+       };
+       for (const Rr of rr) {
+         const rr = Wr.toEpoch(Rr.timestamp);
+         dr(rr);
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L554-L556` → after: `L604-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L604-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L604-L623) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L554-L556)

```diff
-     function bs(ss, ws, Gs, us) {
-       var ns = us[ss *= 2];
-       return ns < ws || ns === ws && us[ss + 1] < Gs
+     function WW(rr, Wr) {
+       const or = [];
+       for (const Zr of rr)
+         if (Zr.type === cr.d.Custom) {
+           var mr;
+           const rr = null === (mr = Zr.data) || void 0 === mr ? void 0 : mr.tag,
+             xr = void 0 === rr ? void 0 : Tr[rr];
+           void 0 !== xr && or.push({
+             kind: xr,
+             atMs: Wr.toEpoch(Zr.timestamp)
+           })
+         } else if (Zr.type === cr.d.Plugin) {
+         var xr, Vr;
+         const rr = Zr.data;
+         "rrweb/console@1" !== (null === rr || void 0 === rr ? void 0 : rr.plugin) || "error" !== (null === (xr = rr.payload) || void 0 === xr ? void 0 : xr.level) && "assert" !== (null === (Vr = rr.payload) || void 0 === Vr ? void 0 : Vr.level) || or.push({
+           kind: "error",
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L558-L647` → after: `L625-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L625-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L625-L750) · [Before (L558-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L558-L647)

```diff
- 
-     function os(ss, Zs, Us) {
-       var Ps = (Zs - ss + 1) / 6 | 0,
-         xs = ss + Ps,
-         qs = Zs - Ps,
-         ks = ss + Zs >> 1,
-         Qs = ks - Ps,
-         Ms = ks + Ps,
-         ls = xs,
-         Cs = Qs,
-         ms = ks,
-         gs = Ms,
-         rs = qs,
-         Ds = ss + 1,
-         ys = Zs - 1,
-         Fs = 0;
- ... (74 more removed lines; see GitHub link above)
+     const oW = 3e6;
+     class mW {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oW;
+         this.fetchUrls = rr, this.onUrls = Wr, this.wallNowMs = or, this.refreshableAfterMs = mr, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = or()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const rr = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         rr > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (110 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L649-L652` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L752-L757) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L649-L652)

```diff
-         for (ys = Ks; ys < Ms; ++ys) {
-           Fs = Cs[ys] + 1 << 1;
-           var Os = gs * ys;
-           qs[ms++] = ls[Os + rs], qs[ms++] = 1 | -Fs, qs[ms++] = ls[Os + Ds], qs[ms++] = 1 | Fs
+       }
+       replaceUrls(rr) {
+         this.urls.reset(gW(rr));
+         for (const Wr of this.chunks) {
+           const or = rr.find((rr => rr.startMs === Wr.chunk.startMs && rr.endMs === Wr.chunk.endMs));
+           void 0 !== or && (Wr.chunk = or, "failed" === Wr.status && (Wr.status = "idle"))
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L654-L664` → after: `L759-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L759-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L759-L786) · [Before (L654-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L654-L664)

```diff
-         var Is = ms >>> 1;
-         cs(qs, Is);
-         var es = 0,
-           Bs = 0,
-           Hs = 0;
-         for (ys = 0; ys < Is; ++ys) {
-           var Ts = 0 | qs[2 * ys + 1],
-             hs = 1 & Ts;
-           if (ys < Is - 1 && Ts >> 1 === qs[2 * ys + 3] >> 1 && (hs = 2, ys += 1), Ts < 0) {
-             for (var Ss = -(Ts >> 1) - 1, ts = 0; ts < Hs; ++ts) {
-               if (void 0 !== (Rs = ws(Ps[ts], Ss))) return Rs
+       }
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
+       }
+       getUrl(rr) {
+         var Wr;
+         if (void 0 === rr.sequence) return null !== (Wr = rr.url) && void 0 !== Wr ? Wr : null;
+         const or = this.urls.get(rr.sequence);
+         return "string" === typeof or ? null : or.url
+       }
+       startLoad(rr, Wr, or) {
+         rr.status = "loading", rr.attempts++, this.loading++, or(Wr).then((Wr => {
+           this.destroyed || (rr.status = "loaded", rr.telemetry = Wr, this.merge(), this.onLoaded())
+         })).catch((Wr => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${rr.chunk.startMs}-${rr.chunk.endMs}.`, Wr), rr.status = rr.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L666-L678` → after: `L788-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L788-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L788-L792) · [Before (L666-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L666-L678)

```diff
-             if (0 !== hs)
-               for (ts = 0; ts < es; ++ts) {
-                 if (void 0 !== (Rs = ws(bs[ts], Ss))) return Rs
-               }
-             if (1 !== hs)
-               for (ts = 0; ts < Bs; ++ts) {
-                 var Rs;
-                 if (void 0 !== (Rs = ws(Zs[ts], Ss))) return Rs
-               }
-             0 === hs ? Qs(bs, os, es++, Ss) : 1 === hs ? Qs(Zs, Us, Bs++, Ss) : 2 === hs && Qs(Ps, xs, Hs++, Ss)
-           } else {
-             Ss = (Ts >> 1) - 1;
-             0 === hs ? ks(bs, os, es--, Ss) : 1 === hs ? ks(Zs, Us, Bs--, Ss) : 2 === hs && ks(Ps, xs, Hs--, Ss)
+             const xr = dW(mr.telemetry, mr.chunk);
+             void 0 !== rr && or && mr.chunk.startMs <= rr.endMs + 1e3 ? (rr.telemetry.push(xr), rr.endMs = mr.chunk.endMs) : (Wr.push({
+               telemetry: [xr],
+               endMs: mr.chunk.endMs
+             }), or = !0)
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L680-L722` → after: `L794-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L794-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L794-L804) · [Before (L680-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L680-L722)

```diff
-         }
-       },
-       scanBipartite: function(ss, ws, Gs, us, ns, Ks, Zs, Us, Ps, xs, Ms, ls) {
-         var Cs = 0,
-           ms = 2 * ss,
-           gs = ws,
-           rs = ws + ss,
-           Ds = 1,
-           ys = 1;
-         us ? ys = Es : Ds = Es;
-         for (var Fs = ns; Fs < Ks; ++Fs) {
-           var zs = Fs + Ds,
-             Os = ms * Fs;
-           qs[Cs++] = Zs[Os + gs], qs[Cs++] = -zs, qs[Cs++] = Zs[Os + rs], qs[Cs++] = zs
-         }
-         for (Fs = Ps; Fs < xs; ++Fs) {
- ... (27 more removed lines; see GitHub link above)
+           return Wr.map((rr => ({
+             telemetry: RW(ZW(rr.telemetry), rr.endMs),
+             endMs: rr.endMs
+           })))
+         }(this.chunks);
+         this.merged = ZW(rr.map((rr => rr.telemetry))), this.hidden = rr.flatMap((rr => function(rr, Wr) {
+           const or = [];
+           let mr = null;
+           for (const {
+               atMs: xr,
+               event: Vr
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L724-L770` → after: `L806-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L806-L814) · [Before (L724-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L724-L770)

```diff
-           } else ks(bs, os, Bs--, Hs - Ds)
-         }
-       },
-       scanComplete: function(ss, ws, Gs, us, ns, Ks, os, Zs, Us, Ps, xs) {
-         for (var ks = 0, Qs = 2 * ss, Ms = ws, ls = ws + ss, Cs = us; Cs < ns; ++Cs) {
-           var ms = Cs + Es,
-             gs = Qs * Cs;
-           qs[ks++] = Ks[gs + Ms], qs[ks++] = -ms, qs[ks++] = Ks[gs + ls], qs[ks++] = ms
-         }
-         for (Cs = Zs; Cs < Us; ++Cs) {
-           ms = Cs + 1;
-           var rs = Qs * Cs;
-           qs[ks++] = Ps[rs + Ms], qs[ks++] = -ms
-         }
-         var Ds = ks >>> 1;
-         cs(qs, Ds);
- ... (31 more removed lines; see GitHub link above)
+             of rr.events) "hidden" === Vr && null === mr ? mr = xr : "visible" === Vr && null !== mr && (or.push({
+             startMs: mr,
+             endMs: xr
+           }), mr = null);
+           return null !== mr && or.push({
+             startMs: mr,
+             endMs: Wr
+           }), br(or)
+         }(rr.telemetry, rr.endMs)))
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L792-L805` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L818-L826) · [Before (L792-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L792-L805)

```diff
-     function Qs(ss, ws, Gs, us) {
-       ss[Gs] = us, ws[us] = Gs
-     }
-   },
-   42254: ss => {
-     function ws(ss, Gs, us) {
-       var ns = 0 | ss[us];
-       if (ns <= 0) return [];
-       var cs, Es = new Array(ns);
-       if (us === ss.length - 1)
-         for (cs = 0; cs < ns; ++cs) Es[cs] = Gs;
-       else
-         for (cs = 0; cs < ns; ++cs) Es[cs] = ws(ss, Gs, us + 1);
-       return Es
+     function ZW(rr) {
+       return {
+         inputRecorded: rr.some((rr => rr.keys.length > 0)),
+         frames: rr.flatMap((rr => rr.frames)),
+         states: rr.flatMap((rr => rr.states)),
+         events: rr.flatMap((rr => rr.events)),
+         actions: rr.flatMap((rr => rr.actions)),
+         keys: rr.flatMap((rr => rr.keys))
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L837-L843` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L829-L838) · [Before (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L837-L843)

```diff
-       function bs(ss, Gs) {
-         var us = ws[Gs],
-           cs = ns[Gs],
-           Es = cs.hash[ss];
-         Es && (cs.remove(ss), us.uL && (us.multi ? (Es.forEach((ws => {
-           ws && us.uL(ss, ws)
-         })), Es.length = 0) : us.uL(ss, Es)), Ks.removals.push(cs), os())
+     function dW(rr, Wr) {
+       const {
+         actions: or
+       } = rr;
+       return !rr.inputRecorded || or.length > 0 && or[0].atMs <= Wr.startMs + 1 ? rr : {
+         ...rr,
+         actions: [{
+           atMs: Wr.startMs,
+           bits: 0
+         }, ...or]
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L846-L847` → after: `L842-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L842-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L842-L849) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L846-L847)

```diff
-       function os() {
-         Ks.timeout || (Ks.timeout = !0, setTimeout(Zs, 1))
+     function RW(rr, Wr) {
+       const or = rr.actions.at(-1);
+       return void 0 === or || 0 === or.bits ? rr : {
+         ...rr,
+         actions: [...rr.actions, {
+           atMs: Wr,
+           bits: 0
+         }]
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L850-L852` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L853-L864) · [Before (L850-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L850-L852)

```diff
-       function Zs() {
-         Ks.timeout = !1, Us()
-       }
+     function gW(rr) {
+       return rr.flatMap((rr => {
+         let {
+           sequence: Wr,
+           url: or
+         } = rr;
+         return void 0 === Wr || void 0 === or ? [] : [{
+           sequence: Wr,
+           url: or
+         }]
+       }))
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L854-L863` → after: `L866-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L866-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L866-L927) · [Before (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L854-L863)

```diff
-       function Us() {
-         Ks.multiComps.length && function(ss) {
-           for (var ws = 0; ws < ss.length; ws++) {
-             var {
-               entID: Gs,
-               data: us
-             } = ss[ws], ns = us.hash[Gs];
-             if (ns) {
-               for (var cs = 0; cs < ns.length; cs++) ns[cs] || (ns.splice(cs, 1), cs--);
-               0 === ns.length && (us.remove(Gs), Ks.removals.push(us))
+     function XW(rr, Wr) {
+       return rr < Wr.startMs ? Wr.startMs - rr : rr > Wr.endMs ? 2 * (rr - Wr.endMs) : 0
+     }
+     class nW {
+       constructor(rr, Wr, or, mr) {
+         this.data = rr, this.domClock = Wr, this.timeline = or, this.options = mr, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new VW(rr.telemetryChunks, mr.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), mr.onTelemetryFailed, mr.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+ ... (46 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L866-L1001` → after: `L930-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L930-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L930-L960) · [Before (L866-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L866-L1001)

```diff
-           ss.length = 0
-         }(Ks.multiComps), Ks.removals.length && function(ss) {
-           for (var ws = 0; ws < ss.length; ws++) {
-             ss[ws].flush()
-           }
-           ss.length = 0
-         }(Ks.removals)
-       }
-       this.Rx = ns, this._systems = cs, this._renderSystems = Es, this.wws = function(ws) {
-         var us = Gs++;
-         return Array.isArray(ws) && ws.forEach((ws => ss.n_(us, ws))), us
-       }, this.deleteEntity = function(ws) {
-         return Object.keys(ns).forEach((ss => {
-           ns[ss].hash[ws] && bs(ws, ss)
-         })), ss
-       }, this.Rcs = function(ss) {
- ... (120 more removed lines; see GitHub link above)
+           return br(xr).filter((rr => rr.endMs - rr.startMs >= mr))
+         }(this.activity.zS, Wr, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(rr) {
+           const {
+             timeline: Wr
+           } = rr;
+           return [...WW(rr.domEvents, rr.domClock), ...rr.telemetry.events.filter((rr => {
+             let {
+               event: Wr
+             } = rr;
+             return "contextLost" === Wr
+           })).map((rr => {
+             let {
+               atMs: Wr
+             } = rr;
+             return {
+               kind: "graphicsCrash",
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1004` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L963-L967) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1004)

```diff
-     ss.exports = class {
+ 
+     function SW(rr) {
+       return Wr => rr >= Wr.startMs && rr < Wr.endMs
+     }
+     class EW {
```

#### 45. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1006-L1016` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L969-L978) · [Before (L1006-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1006-L1016)

```diff
-         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
-       }
-       add(ss, ws) {
-         if ("number" === typeof this._map[ss]) {
-           var Gs = this._map[ss];
-           this.hash[ss] = ws, this.list[Gs] = ws, this._idList[Gs] = ss
-         } else this._map[ss] = this.list.length, this.hash[ss] = ws, this.list.push(ws), this._idList.push(ss)
-       }
-       remove(ss) {
-         var ws = this._map[ss];
-         this.hash[ss] = null, this.list[ws] = null, this._pendingRemovals.push(ss)
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (rr, Wr, or) => {
+             let {
+               replayer: mr
+             } = or;
+             this.record(rr), Wr && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(mr)
+             })))
+           }
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1018-L1019` → after: `L980-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L980-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L980-L992) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1018-L1019)

```diff
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       settle(rr) {
+         const Wr = rr.iframe.contentDocument;
+         if (null === Wr || void 0 === Wr || !Wr.documentElement.classList.contains("rrweb-paused")) return;
+         const or = rr.getMetaData().startTime + rr.getCurrentTime();
+         ! function(rr, Wr, or, mr) {
+           for (const xr of rr) {
+             const rr = xr.effect,
+               Vr = or.get(Wr.getId(rr.target)),
+               Zr = void 0 === Vr ? 1 / 0 : mr - Vr,
+               dr = Math.min(Math.max(Zr, Number(xr.currentTime)), Number(rr.getComputedTiming().endTime));
+             Number.isFinite(dr) && (xr.currentTime = dr)
+           }
+         }(Wr.getAnimations(), rr.getMirror(), this.addedAt, or)
```

#### 47. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1021-L1024` → after: `L994-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L994-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L994-L1004) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1021-L1024)

```diff
-       flush() {
-         for (var ss = 0; ss < this._pendingRemovals.length; ss++) {
-           var Gs = this._pendingRemovals[ss];
-           null === this.hash[Gs] && ws(this, Gs)
+       record(rr) {
+         if (rr.type === cr.d.FullSnapshot) this.addedAt.clear();
+         else if (rr.type === cr.d.IncrementalSnapshot && rr.data.source === cr.e.Mutation) {
+           for (const {
+               id: Wr
+             }
+             of rr.data.removes) this.addedAt.delete(Wr);
+           for (const {
+               node: Wr
+             }
+             of rr.data.adds) this.addedAt.set(Wr.id, rr.timestamp)
```

#### 48. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1026-L1069` → after: `L1006-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1006-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1006-L1018) · [Before (L1026-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1026-L1069)

```diff
-         this._pendingRemovals.length = 0
-       }
-     }
-   },
-   42031: (ss, ws, Gs) => {
-     ss = Gs.nmd(ss);
-     var us = "__lodash_hash_undefined__",
-       ns = 9007199254740991,
-       cs = "[object Arguments]",
-       Es = "[object Boolean]",
-       Ks = "[object Date]",
-       bs = "[object Function]",
-       os = "[object GeneratorFunction]",
-       Zs = "[object Map]",
-       Us = "[object Number]",
-       Ps = "[object Object]",
- ... (28 more removed lines; see GitHub link above)
+       }
+     }
+     const BW = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       NW = new Set(["srcset", "imagesrcset"]),
+       UW = new Set(["to", "from", "by", "values"]),
+       zW = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       DW = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       pW = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       KW = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       LW = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       lW = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       QW = /^data:image\/(?!svg)/i,
+       FW = "about:invalid";
```

#### 49. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1072` → after: `L1021-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1021-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1021-L1033) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1072)

```diff
-       return ss.set(ws[0], ws[1]), ss
+       let {
+         hosts: or
+       } = Wr, mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const xr = rr.trim();
+       if (/[\\\u0000-\u001f]/.test(xr)) return !1;
+       if (!lW.test(xr)) return !0;
+       let Vr;
+       try {
+         Vr = new URL(xr.startsWith("//") ? `https:${xr}` : xr)
+       } catch {
+         return !1
+       }
+       return "data:" === Vr.protocol ? mr ? "text/css" !== xr.slice(5).split(/[,;]/)[0].trim().toLowerCase() : QW.test(xr) : "blob:" === Vr.protocol || ("http:" === Vr.protocol || "https:" === Vr.protocol) && or.some((rr => Vr.hostname === rr || Vr.hostname.endsWith(`.${rr}`)))
```

#### 50. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1076` → after: `L1037-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1037-L1042) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1076)

```diff
-       return ss.add(ws), ss
+       return rr.replace(DW, (function(rr) {
+         for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
+         if (aW(mr.slice(0, 7).find((rr => "string" === typeof rr)), Wr, !0)) return rr;
+         const Vr = rr.slice(0, 4).toLowerCase();
+         return "url(" === Vr ? `url("${FW}")` : "@imp" === Vr ? `@import "${FW}"` : `"${FW}"`
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1079-L1083` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1045-L1046) · [Before (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1079-L1083)

```diff
-     function Ys(ss, ws, Gs, us) {
-       var ns = -1,
-         cs = ss ? ss.length : 0;
-       for (us && cs && (Gs = ss[++ns]); ++ns < cs;) Gs = ws(Gs, ss[ns], ns, ss);
-       return Gs
+     function AW(rr) {
+       return LW.test(rr.replace(DW, '""'))
```

#### 52. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1086-L1090` → after: `L1049-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1049-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/301.js#L1049-L1061) · [Before (L1086-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/301.js#L1086-L1090)

```diff
-     function as(ss) {
-       var ws = !1;
-       if (null != ss && "function" != typeof ss.toString) try {
-         ws = !!(ss + "")
-       } catch (Gs) {}
+     function fW(rr) {
+       let Wr = "between";
+       for (let or = 0; or < rr.length; or++) {
+         const mr = rr[or];
+         if ("/" === mr && "*" === rr[or + 1]) {
+           if (or = rr.indexOf("*/", or + 2), -1 === or) return "open";
+           or++, Wr = "between"
+         } else if ('"' === mr || "'" === mr) {
+           for (or++; or < rr.length && rr[or] !== mr && !/[\n\r\f]/.test(rr[or]); or++) "\\" === rr[or] && or++;
+           if (or >= rr.length) return "open";
+           Wr = "token"
+         } else "\\" === mr ? (or++, Wr = "token") : ";" === mr || "{" === mr || "}" === mr ? Wr = "between" : /\s/.test(mr) || (Wr = "token")
+       }
```
