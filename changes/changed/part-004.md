# Changed — Bundle Modifications Report (Part 004 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `4 / 79` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (383 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 243. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15888-L15891` → after: `L5425-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5425-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5425-L5426) · [Before (L15888-L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15888-L15891)

```diff
-         function Nr() {
-           const rr = performance.now() - Kr,
-             tr = 1e3 * Lr / rr;
-           Sr && !Rr && (null === kr && (kr = tr), WK.d.setFps(tr, kr)), Lr = 0, Kr = performance.now()
+         function GD(UU) {
+           return Number(UU.toPrecision(12))
```

#### 244. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15895-L15896` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5429-L5433) · [Before (L15895-L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15895-L15896)

```diff
-         function ar() {
-           Lr = 0, Kr = performance.now(), clearInterval(yr), yr = setInterval(Nr, PK.c)
+         function YD(UU, oU) {
+           const yU = [];
+           for (let qU = Math.floor(Math.log10(UU)); qU <= Math.ceil(Math.log10(oU)); qU++)
+             for (const UU of [1, 2, 5]) yU.push(GD(UU * 10 ** qU));
+           return yU
```

#### 245. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15899-L15924` → after: `L5436-L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5436-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5436-L5438) · [Before (L15899-L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15899-L15924)

```diff
-         function er() {
-           const rr = Sr;
-           Sr = !document.hidden, !rr && Sr && ar()
-         }
-         document.addEventListener("visibilitychange", er);
-         const Zr = (0, qr.o)(Zp.s, (rr => {
-           const Lr = Rr;
-           Rr = (0, Zp.t)(rr), Lr && !Rr && ar()
-         }));
-         return () => {
-           sr(), document.removeEventListener("visibilitychange", er), Zr(), clearInterval(yr)
-         }
-       }))), [kr]), oK((() => {
-         var rr;
-         if (tr) {
-           const rr = document.createTextNode("");
- ... (10 more removed lines; see GitHub link above)
+         function QD(UU) {
+           let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return YD(UU, 10 * UU).find((yU => oU ? yU >= UU : yU > UU))
```

#### 246. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16100-L16119` → after: `L5441-L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5441-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5441-L5447) · [Before (L16100-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16100-L16119)

```diff
-       function Zr() {
-         if (null !== ar.current) return;
-         if (0 === yr.current.length) return;
-         const {
-           width: rr,
-           level: Lr
-         } = yr.current.shift();
-         let tr;
-         if (Lr !== qr.current.level && Lr > qr.current.level !== rr > qr.current.width) {
-           const pr = Lr > qr.current.level;
-           tr = pr ? rr : 100 - rr, Nr.current.style.transition = "none", Nr.current.style.width = pr ? "0%" : "100%", Nr.current.offsetWidth
-         } else tr = Math.abs(rr - qr.current.width);
-         const pr = 100 * tr / 20;
-         Nr.current.style.transition = `width ${pr}ms linear`, br(rr), qr.current = {
-           width: rr,
-           level: Lr
- ... (4 more removed lines; see GitHub link above)
+         function AD(UU, oU) {
+           const yU = UU.findIndex((UU => UU.isTop));
+           if (-1 !== yU && oU > UU[yU].from) return yU;
+           const qU = -1 === yU ? UU.length : yU,
+             RU = UU.slice(0, qU).findIndex((UU => oU < UU.to));
+           return -1 === RU ? qU - 1 : RU
+         }
```

#### 247. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16121-L16170` → after: `L5449-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5449-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5449-L5475) · [Before (L16121-L16170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16121-L16170)

```diff
-       function vr(rr) {
-         return Math.floor(rr / tr) === Lr ? 100 : rr % tr / tr * 100
-       }
-       return (0, sr.useEffect)((() => () => {
-         clearTimeout(ar.current), clearTimeout(er.current), ar.current = null, er.current = null
-       }), []), (0, dr.c)("aura", (rr => {
-         if (er.current && clearTimeout(er.current), null === rr) return clearTimeout(ar.current), er.current = null, ar.current = null, yr.current = [], qr.current = {
-           width: 0,
-           level: 0
-         }, Kr(void 0), void br(0);
-         er.current = setTimeout((() => {
-           const Lr = Math.floor(pr / tr),
-             sr = Math.floor(rr / tr),
-             Cr = vr(rr);
-           rr > pr && rC.c.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), sr > Lr ? (sr % 5 === 0 && rC.c.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Sr(), yr.current.push({
-             width: 100,
- ... (34 more removed lines; see GitHub link above)
+         function HD(UU) {
+           var oU;
+           let {
+             gameAnalyticsId: yU,
+             selection: qU,
+             eventLabel: RU,
+             isPerPlayer: DU
+           } = UU;
+           const {
+             t: VU
+           } = (0, pU.J)(), {
+             userContext: kU,
+             isUserContextUpdating: MU
+           } = (0, mU.c)(), ZU = DU ? "latest" : "total", nU = fy((() => LU.d.getGameEventValueSpread(kU, {
+             gameAnalyticsId: yU,
+             gameCategoryId: qU.gameCategory,
+ ... (11 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16173-L16316` → after: `L5597-L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5597-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5597-L5691) · [Before (L16173-L16316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16173-L16316)

```diff
-         })]
-       })
-     }
-     var KC = tr(3935);
- 
-     function CC(rr) {
-       rr.timed && (rr.endedAnimation = rr.timed.animation, rr.timed = null)
-     }
-     const bC = (0, sr.memo)((function() {
-       const rr = (0, sr.useRef)(null),
-         Lr = (0, sr.useRef)(null),
-         tr = (0, sr.useRef)({
-           timed: null,
-           endedAnimation: null
-         });
-       return (0, kr.d)("middleScreenBarInitiate", (rr => {
- ... (128 more removed lines; see GitHub link above)
+         }
+         const bD = 1.5;
+ 
+         function xD(UU, oU) {
+           const yU = tU(UU.summary, oU),
+             qU = iR(UU.summary, oU),
+             RU = [];
+           yU.playerCount < ER && RU.push({
+             kind: "fewPlayers",
+             players: yU.playerCount
+           }), yU.max > qU.above && RU.push({
+             kind: "biggest",
+             biggest: yU.max,
+             p95: qU.p95
+           }), yU.min < qU.below && RU.push({
+             kind: "smallest",
+ ... (79 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16318-L16410` → after: `L5693-L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5693-L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5693-L5715) · [Before (L16318-L16410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16318-L16410)

```diff
-         }) : null
-       }));
-     var ZC = tr(3939);
-     const vC = (0, sr.memo)((function() {
-       var rr;
-       const {
-         interactPrompt: Lr
-       } = (0, dr.i)("crosshairTarget"), {
-         openInGameMenuName: tr,
-         openEverythingMenuName: pr
-       } = (0, xr.q)(["openInGameMenuName", "openEverythingMenuName"]), sr = (0, kr.g)("aimingOverlay", "none"), Kr = (0, rL.g)(), Cr = (0, ZC.d)();
-       return null === Lr || null !== tr || null !== pr || "sniper" === sr || Kr || Cr ? null : (0, Rr.jsx)(wC, {
-         label: null !== (rr = Lr.label) && void 0 !== rr ? rr : aC
-       })
-     }));
- 
- ... (77 more removed lines; see GitHub link above)
+         }
+ 
+         function zD(UU, oU) {
+           switch (UU.kind) {
+             case "fewPlayers":
+               return 1 === UU.players ? oU("studioEventValues:fewPlayersOne") : oU("studioEventValues:fewPlayers", {
+                 players: qD(UU.players)
+               });
+             case "biggest":
+               return oU("studioEventValues:biggestFarOut", {
+                 biggest: UD(UU.biggest),
+                 p95: UD(UU.p95)
+               });
+             case "smallest":
+               return oU("studioEventValues:smallestFarOut", {
+                 smallest: UD(UU.smallest),
+ ... (7 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16412-L16432` → after: `L5717-L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5717-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5717-L5734) · [Before (L16412-L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16412-L16432)

```diff
-         },
-         Br = Lr => {
-           console.error("Screenshot mode: the photo wasn't saved", Lr), yr(rr(Lr instanceof xC.e ? "screenshotMode:blank" : "screenshotMode:failed"))
-         };
-       return (0, Rr.jsxs)("div", {
-         className: "ScreenshotModeOverlay",
-         children: [(0, Rr.jsx)("div", {
-           className: "ScreenshotModeViewfinder",
-           "aria-hidden": !0
-         }), (0, Rr.jsx)("div", {
-           className: "ScreenshotModeCentre",
-           "aria-hidden": !0
-         }), pr > 0 && (0, Rr.jsx)("div", {
-           className: "ScreenshotModeFlash"
-         }, pr), (0, Rr.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }
+ 
+         function vD(UU) {
+           let {
+             stats: oU,
+             percentiles: yU
+           } = UU;
+           const {
+             t: qU
+           } = (0, pU.J)(), RU = xD(oU, yU);
+           return 0 === RU.length ? null : (0, QU.jsx)("div", {
+             className: "StudioEventValuesWarnings",
+             children: RU.map((UU => (0, QU.jsxs)("div", {
+               className: "StudioEventValuesWarning",
+               children: [(0, QU.jsx)(eU.c, {
+                 name: "triangle-exclamation"
+ ... (2 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16434-L16449` → after: `L5736-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5736-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5736-L5800) · [Before (L16434-L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16434-L16449)

```diff
-         }), (0, Rr.jsx)("button", {
-           type: "button",
-           className: "ScreenshotModeButton ScreenshotModeShutter",
-           "aria-label": rr("screenshotMode:takePhoto"),
-           "aria-busy": Lr,
-           onClick: () => {
-             (async () => {
-               if (!Lr) {
-                 tr(!0), yr(null);
-                 try {
-                   const rr = await (0, xC.o)();
-                   Kr((rr => rr + 1)), qr(await (0, gC.e)(rr), rr)
-                 } catch (rr) {
-                   Br(rr)
-                 } finally {
-                   tr(!1)
+         }
+ 
+         function tD(UU) {
+           const {
+             cx: oU,
+             cy: yU,
+             index: qU,
+             payload: RU
+           } = UU;
+           return void 0 !== oU && null !== oU && void 0 !== yU && null !== yU && void 0 !== RU && RU.isToday ? (0, QU.jsx)("circle", {
+             cx: oU,
+             cy: yU,
+             r: 3,
+             fill: yD,
+             fillOpacity: CD
+           }, qU) : (0, QU.jsx)("g", {}, qU)
+ ... (49 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16451-L16557` → after: `L5802-L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5802-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5802-L5828) · [Before (L16451-L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16451-L16557)

```diff
-               }
-             })()
-           },
-           children: (0, Rr.jsx)(Wr.d, {
-             name: "camera-alt"
-           })
-         }), null !== Cr ? (0, Rr.jsx)("div", {
-           className: "ScreenshotModeNote",
-           role: "status",
-           children: Cr
-         }) : kr.length > 0 && (0, Rr.jsxs)("button", {
-           type: "button",
-           className: "ScreenshotModeNote ScreenshotModeSaveNote",
-           onClick: () => {
-             if (Nr.current) return;
-             Nr.current = !0;
- ... (91 more removed lines; see GitHub link above)
+               }), (0, QU.jsx)(WU.e, {
+                 dataKey: "todayTotal",
+                 stroke: yD,
+                 strokeOpacity: CD,
+                 strokeWidth: 2,
+                 strokeDasharray: "4 4",
+                 dot: tD,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, QU.jsx)(WU.e, {
+                 dataKey: "solidTotal",
+                 stroke: yD,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+ ... (11 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16559-L16581` → after: `L5830-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5830-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5830-L5840) · [Before (L16559-L16581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16559-L16581)

```diff
-         })
-       })
-     }));
-     var WC = tr(10216),
-       PC = tr(36074),
-       oC = tr(39117),
-       OC = tr(39120),
-       AC = tr(39127),
-       dC = tr(10371);
-     let IC = !1;
-     async function XC(rr, Lr) {
-       var tr, pr;
-       const {
-         files: sr
-       } = Lr, Kr = sr.replayKey();
-       if (null === Kr) return "none";
- ... (7 more removed lines; see GitHub link above)
+         }
+ 
+         function LD(UU) {
+           var oU;
+           let {
+             stats: yU,
+             dayMs: RU,
+             percentiles: DU,
+             eventLabel: VU,
+             isPerPlayer: kU
+           } = UU;
```

#### 254. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16583-L16585` → after: `L5842-L5897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5842-L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5842-L5897) · [Before (L16583-L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16583-L16585)

```diff
-             files: pr
-           } = Lr, sr = () => pr.replayKey() === tr, Kr = (rr, Lr) => {
-             sr() && pr.markSaved(rr, Lr)
+             t: MU
+           } = (0, pU.J)(), [ZU, nU] = (0, qU.useState)(!1), TU = nD(RU), hU = FD(kU), PU = yU.byDay.length - 1, mU = yU.byDay.map(((UU, oU) => ({
+             label: TU.short[oU],
+             tooltipTitle: TU.long[oU],
+             point: UU,
+             tooltipNotes: null === UU ? [] : hU(UU)
+           }))), CU = sD(mU), wU = rD({
+             points: mU,
+             scale: CU,
+             partialLabel: MU("Today so far")
+           }), KU = yU.byDay.findIndex((UU => null !== UU)), eU = yU.byDay.map(((UU, oU) => null !== UU ? UU.sum : -1 !== KU && oU > KU && oU < PU ? 0 : null)), lU = null !== eU[PU], sU = eU.slice(0, PU).findLastIndex((UU => null !== UU)), rU = mU.map(((UU, oU) => {
+             const yU = oU === PU;
+             return {
+               label: UU.label,
+               tooltipTitle: UU.tooltipTitle,
+               tooltipNotes: UU.tooltipNotes,
+ ... (40 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16588-L16594` → after: `L6005-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6005-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6005-L6009) · [Before (L16588-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16588-L16594)

```diff
-           if (Lr.pickerSupported()) {
-             try {
-               if (Cr = await Lr.chooseFile(rr ? null : pr.fileHandle()), null === Cr) return "Dr"
-             } catch (kr) {
-               Lr.onFallback(kr)
-             }
-             if (!sr()) throw new Error(dC.d.saveClosed.text)
+           return () => {
+             const yU = oU ??= UU();
+             return yU.catch((() => {
+               oU === yU && (oU = null)
+             })), yU
```

#### 256. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16596-L16599` → after: `L6011-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6011-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6011-L6053) · [Before (L16596-L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16596-L16599)

```diff
-           const br = await pr.encode();
-           if (null === br) {
-             if (null !== Cr) throw new Error(dC.d.saveClosed.text);
-             return "none"
+         }
+ 
+         function kV(UU, oU) {
+           for (const qU of Object.values(null !== oU && void 0 !== oU ? oU : {}))
+             for (const [oU, RU] of Object.entries(qU)) {
+               var yU;
+               const qU = null !== (yU = UU.get(oU)) && void 0 !== yU ? yU : new Set;
+               for (const UU of Object.keys(RU)) "" !== UU && qU.add(UU);
+               UU.set(oU, qU)
+             }
+         }
+ 
+         function MV(UU) {
+           var oU, yU, qU;
+           const RU = new Map;
+           kV(RU, null === (oU = UU.playerTotals) || void 0 === oU ? void 0 : oU.playerTotals), kV(RU, null === (yU = UU.customEvents) || void 0 === yU ? void 0 : yU.byEvent), kV(RU, null === (qU = UU.eventValues) || void 0 === qU ? void 0 : qU.eventValues);
+ ... (27 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16601-L16604` → after: `L6055-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6055-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6055-L6101) · [Before (L16601-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16601-L16604)

```diff
-           if (null !== Cr) try {
-             return await Lr.write(Cr, br), Kr(Cr), "written"
-           } catch (kr) {
-             Lr.onFallback(kr)
+         }
+         const ZV = "(?![\\w-]|[.,]\\d)",
+           nV = "[`'\"\u201c\u201d\u2018\u2019]?",
+           TV = new RegExp(`^${nV}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${nV}\\d|(?:and|or|,)\\s*${nV}\\d+${nV}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           hV = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const PV = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
+ 
+         function pV(UU, oU, yU) {
+           var qU;
+           const RU = SD(yU),
+             DU = oU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             VU = /^\d+$/.test(yU) && !PV.test(DU) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             kU = /^[A-Za-z]{1,2}$/.test(yU) ? "g" : "gi",
+             MU = new RegExp(`${SD(oU)}${nV}${VU}${nV}${RU}${ZV}`, kU),
+             ZU = (0, ID.j)("\\w-"),
+             nU = (0, ID.g)(UU, MU, ZU),
+ ... (31 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16606-L16710` → after: `L6103-L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6103-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6103-L6104) · [Before (L16606-L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16606-L16710)

```diff
-           return Kr(null, Lr.download(br)), "downloaded"
-         }(rr, Lr, Kr)
-       } finally {
-         IC = !1
-       }
-     }
-     var MC = tr(39160),
-       hC = tr(10366),
-       mC = tr(5684);
-     const GC = [1, 2, 4, 8, 16, 32, 64];
- 
-     function QC(rr, Lr) {
-       return Math.max(0, Math.min(rr, Lr))
-     }
- 
-     function VC(rr, Lr, tr) {
- ... (89 more removed lines; see GitHub link above)
+         }
+         const wV = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
```

#### 259. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16712-L16741` → after: `L6106-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6106-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6106-L6158) · [Before (L16712-L16741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16712-L16741)

```diff
-     function yb(rr, Lr, tr, pr, sr) {
-       return {
-         x: (0, Kb.t)(rr, tr, sr),
-         y: (0, Kb.t)(Lr, pr, sr)
-       }
-     }
-     const qb = (0, sr.memo)((function(rr) {
-       let {
-         value: Lr,
-         onChange: tr
-       } = rr;
-       const pr = (0, sr.useRef)(null),
-         Kr = (0, sr.useRef)(null),
-         [Cr, br] = (0, sr.useState)(null),
-         kr = (0, sr.useCallback)((() => {
-           const rr = pr.current;
- ... (14 more removed lines; see GitHub link above)
+         function KV(UU, oU) {
+           var yU;
+           const qU = yU => Object.hasOwn(oU, yU) && (null === UU.eventType || Object.hasOwn(oU[yU], UU.eventType));
+           return null !== UU.gameCategory ? qU(UU.gameCategory) ? UU.gameCategory : null : null === UU.eventType ? null : qU(Dq) ? Dq : null !== (yU = Object.keys(oU).sort().find(qU)) && void 0 !== yU ? yU : null
+         }
+ 
+         function FV(UU, oU) {
+           if (null !== UU.gameCategory) return UU;
+           const yU = UU.eventType,
+             qU = (null !== oU && void 0 !== oU ? oU : []).filter((UU => null !== yU && UU.eventTypes.includes(yU)));
+           return 1 === qU.length ? {
+             ...UU,
+             gameCategory: qU[0].gameCategory
+           } : null
+         }
+         const eV = /[.!?](?=\s)|\n/g;
+ ... (37 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16743-L16809` → after: `L6160-L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6160-L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6160-L6166) · [Before (L16743-L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16743-L16809)

```diff
-           tr.stroke();
-           const Br = (rr, Lr, pr) => {
-             tr.beginPath(), tr.arc(rr, Lr, pr ? 6 : 5, 0, 2 * Math.PI), tr.fillStyle = pr ? "#ffb914" : "#fcd373", tr.fill(), tr.strokeStyle = "#1a1f2e", tr.lineWidth = 1.5, tr.stroke()
-           };
-           Br(yr.cx, yr.cy, "p1" === Cr), Br(qr.cx, qr.cy, "p2" === Cr)
-         }), [Cr, Lr]);
-       (0, sr.useEffect)((() => {
-         kr()
-       }), [kr]);
-       const Sr = (0, sr.useCallback)(((rr, sr) => {
-           const Cr = pr.current,
-             br = Kr.current;
-           if (!Cr || !br) return;
-           const kr = Cr.getBoundingClientRect(),
-             {
-               x: Sr,
- ... (51 more removed lines; see GitHub link above)
+         }
+         var OV = yU(4935);
+         const JV = 1500,
+           GV = 1e4,
+           YV = 3e3,
+           QV = "StudioOpenedStat",
+           AV = ["wheel", "touchstart", "keydown", "pointerdown"];
```

#### 261. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16811-L16830` → after: `L6168-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6168-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6168-L6195) · [Before (L16811-L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16811-L16830)

```diff
-     function vb(rr, Lr) {
-       const [tr, pr] = (0, sr.useState)(null);
-       return (0, sr.useLayoutEffect)((() => {
-         const tr = rr.current;
-         if (!tr) return;
-         const {
-           width: sr,
-           height: Kr
-         } = tr.getBoundingClientRect();
-         pr(function(rr, Lr, tr) {
-           const pr = window.innerWidth,
-             sr = window.innerHeight,
-             Kr = Lr / 2;
-           let Cr = rr.left + rr.width / 2;
-           Cr = Math.max(eb + Kr, Math.min(Cr, pr - eb - Kr));
-           const br = rr.top - 8 - eb,
- ... (4 more removed lines; see GitHub link above)
+         function HV(UU) {
+           let oU = UU.getBoundingClientRect().top;
+           for (let yU = UU.parentElement; null !== yU; yU = yU.parentElement) oU += yU.scrollTop;
+           return oU
+         }
+         const bV = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function xV() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [oU, yU] = (0, qU.useState)(null), [RU, DU] = (0, qU.useState)(0), VU = (0, qU.useRef)(0), kU = (0, qU.useCallback)((UU => {
+             yU((oU => (null === oU || void 0 === oU ? void 0 : oU.id) === UU ? null : oU))
+           }), []), MU = (0, qU.useCallback)((UU => {
+ ... (12 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16832-L16834` → after: `L6197-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6197-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6197-L6201) · [Before (L16832-L16834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16832-L16834)

```diff
-             left: Cr,
-             top: Rr,
-             placeBelow: Sr
+             request: oU,
+             onRequest: MU,
+             onApplied: kU,
+             answerId: RU,
+             onAnswerShown: ZU
```

#### 263. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L16836-L17051` → after: `L6203-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6203-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6203-L6233) · [Before (L16836-L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L16836-L17051)

```diff
-         }(Lr, sr, Kr))
-       }), [Lr, rr]), tr
-     }
- 
-     function wb(rr, Lr, tr) {
-       (0, sr.useEffect)((() => (0, ab.d)("pointerdown", (pr => {
-         var sr, Kr;
-         const Cr = pr.target;
-         Cr instanceof Node && (null !== (sr = rr.current) && void 0 !== sr && sr.contains(Cr) || null !== tr && void 0 !== tr && null !== (Kr = tr.current) && void 0 !== Kr && Kr.contains(Cr) || (0, Bb.l)(Cr) || Lr())
-       }))), [tr, Lr, rr])
-     }
- 
-     function xb(rr) {
-       let {
-         label: Lr,
-         value: tr,
- ... (200 more removed lines; see GitHub link above)
+         }
+ 
+         function NV(UU, oU, yU) {
+           (0, qU.useEffect)((() => {
+             null !== UU && yU(UU) && oU(UU.id)
+           }))
+         }
+ 
+         function zV(UU, oU) {
+           const yU = (0, qU.useRef)(null),
+             RU = (0, qU.useRef)(0);
+           return (0, qU.useEffect)((() => () => {
+             var UU;
+             null === (UU = yU.current) || void 0 === UU || UU.call(yU)
+           }), []), (0, qU.useCallback)((function(qU) {
+             var DU;
+ ... (15 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17053-L17059` → after: `L6235-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6235-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6235-L6243) · [Before (L17053-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17053-L17059)

```diff
-               children: (0, Rr.jsx)("span", {
-                 children: " Delete all keyframes "
-               })
-             }), br && (0, Rr.jsx)(Bp.I, {
-               className: "ReplayViewerActionButton Quiet",
-               onClick: () => {
-                 Br()
+               PU = (UU, oU, yU, qU) => {
+                 if (performance.now() - yU > YV || !UU.isConnected) return void hU();
+                 const RU = HV(UU);
+                 Math.abs(RU - qU) > 1 && UU.scrollIntoView({
+                   behavior: oU,
+                   block: "start"
+                 }), ZU = requestAnimationFrame((() => {
+                   PU(UU, oU, yU, RU)
+                 }))
```

#### 265. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17061-L17240` → after: `L6245-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6245-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6245-L6269) · [Before (L17061-L17240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17061-L17240)

```diff
-               children: (0, Rr.jsx)("span", {
-                 children: " Clear range "
-               })
-             })]
-           })
-         })
-       }));
-     var cb = tr(4556);
- 
-     function lb(rr) {
-       rr.stopPropagation()
-     }
- 
-     function fb(rr) {
-       let {
-         cluster: Lr,
- ... (164 more removed lines; see GitHub link above)
+               pU = () => {
+                 const UU = document.getElementById(kU.anchorId);
+                 if (null === UU) return void(performance.now() - MU < GV && (ZU = requestAnimationFrame(pU)));
+                 const oU = (0, OV.d)();
+                 UU.classList.remove(QV), UU.offsetWidth, UU.classList.add(QV);
+                 const yU = oU ? "auto" : "smooth";
+                 UU.scrollIntoView({
+                   behavior: yU,
+                   block: "start"
+                 }), TU = UU, nU = window.setTimeout((() => {
+                   UU.classList.remove(QV)
+                 }), JV);
+                 for (const DU of AV) window.addEventListener(DU, hU, {
+                   capture: !0,
+                   passive: !0
+                 });
+ ... (9 more added lines; see GitHub link above)
```

#### 266. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17242-L17262` → after: `L6271-L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6271-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6271-L6301) · [Before (L17242-L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17242-L17262)

```diff
-           }({
-             maxTick: pr,
-             zoomLevel: cr,
-             centerTick: Wr
-           })), [pr, cr, Wr]);
-         (0, sr.useEffect)((() => {
-           if (null !== Tr || null !== ir.current || null !== nr.current || null !== Dr.current) return;
-           if (Hr.current) return void(Hr.current = !1);
-           if (Er.current) return void(Er.current = !1);
-           const rr = Yr.current !== cr;
-           Yr.current = cr, rr && Pr(Kr)
-         }), [cr, Kr, Tr]);
-         const zr = (0, sr.useCallback)((rr => {
-             let Lr = QC(rr, pr);
-             return Sr && (Lr = Math.max(Sr.inTick, Math.min(Lr, Sr.outTick))), Lr
-           }), [pr, Sr]),
- ... (5 more removed lines; see GitHub link above)
+           }), [UU, oU])
+         }
+ 
+         function vV(UU) {
+           var oU, yU, RU, DU;
+           let {
+             gameAnalyticsId: VU,
+             picks: kU,
+             onPicksChange: MU,
+             includesPlayersFromBeforeTracking: ZU,
+             setIncludesPlayersFromBeforeTracking: nU,
+             statRequest: TU,
+             onStatRequestApplied: hU
+           } = UU;
+           const {
+             t: PU
+ ... (15 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17264-L17266` → after: `L6303-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6303-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6303-L6305) · [Before (L17264-L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17264-L17266)

```diff
-                 ON: Math.max(0, rr - 3 * Lr),
-                 clearMark: sr && Kr,
-                 pastMark: sr && !Kr
+                 gameCategory: yU,
+                 eventType: UU.eventType,
+                 eventValue: qU
```

#### 268. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17268-L17388` → after: `L6307-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6307-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6307-L6345) · [Before (L17268-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17268-L17388)

```diff
-             }(rr, br, Sr, null !== (Lr = null === Nr || void 0 === Nr ? void 0 : Nr.gameMark) && void 0 !== Lr ? Lr : null);
-             tr.clearMark && gr(), tr.pastMark ? (qr(), yr(tr.ON, {
-               ignorePlaybackMark: !0
-             })) : yr(tr.ON)
-           }), [null === Nr || void 0 === Nr ? void 0 : Nr.gameMark, gr, qr, yr, Sr, br]),
-           rL = (0, sr.useCallback)(((rr, Lr) => {
-             const tr = zr(rr);
-             yr(tr), Lr && Pr(tr)
-           }), [zr, yr]),
-           LL = (0, sr.useCallback)(((rr, Lr) => {
-             const tr = zr(rr);
-             Jr(tr), Br(tr), rL(tr, Lr)
-           }), [zr, rL, Br]),
-           tL = (0, sr.useCallback)((() => {
-             Jr((rr => (null !== rr && Pr(rr), null))), Br(null)
-           }), [Br]),
- ... (105 more removed lines; see GitHub link above)
+             }(UU.selection, aU.eventValues);
+             return null !== oU && MU(oU), !0
+           }));
+           const AU = (0, QU.jsxs)("div", {
+               className: "StudioEventValuesMeasure",
+               children: [(0, QU.jsx)(FU.S, {
+                 active: KU,
+                 onClick: () => {
+                   eU(!0)
+                 },
+                 children: PU("Per player")
+               }), (0, QU.jsx)(FU.S, {
+                 active: !KU,
+                 onClick: () => {
+                   eU(!1)
+                 },
+ ... (23 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17390-L17412` → after: `L6347-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6347-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6347-L6354) · [Before (L17390-L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17390-L17412)

```diff
-           }), [sL]),
-           aL = (0, sr.useCallback)((rr => {
-             const Lr = ir.current;
-             if (!Lr || Lr.pointerId !== rr.pointerId) return;
-             if (ir.current = null, rr.currentTarget.releasePointerCapture(rr.pointerId), !Lr.didSelect) return pL(), void rL(Lr.startTick, !0);
-             const tr = sL(rr.clientX),
-               pr = Math.min(Lr.startTick, tr),
-               sr = Math.max(Lr.startTick, tr),
-               Kr = {
-                 startTick: pr,
-                 endTick: sr
-               };
-             Xr(Kr);
-             const Cr = fr.current;
-             if (!Cr) return;
-             const br = Cr.getBoundingClientRect(),
- ... (7 more removed lines; see GitHub link above)
+           }
+           const NU = null !== (RU = null === JU || void 0 === JU ? void 0 : JU.eventValues[YU.gameCategory]) && void 0 !== RU ? RU : null,
+             zU = null === NU || void 0 === NU || null === (DU = NU[YU.eventType]) || void 0 === DU ? void 0 : DU[YU.eventValue];
+           if (null === JU || null === NU || void 0 === zU) {
+             let UU = bU(PU("No player has a latest value for this event yet."));
+             return "loading" === OU.status ? UU = xU : "error" === OU.status && (UU = bU(PU("studio:statsUnavailable"))), (0, QU.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [HU, UU]
```

#### 270. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17483-L17640` → after: `L6357-L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6357-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6357-L6379) · [Before (L17483-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17483-L17640)

```diff
-         }), [pr, lr, Vr, Qr, cr]);
-         const HL = VC(Gr, Qr, Vr),
-           EL = pb(Gr, pr),
-           YL = pb(Qr, pr),
-           FL = pr > 0 ? pb(Vr, pr) : 100,
-           iL = null !== Sr,
-           nL = null !== (Lr = null === Sr || void 0 === Sr ? void 0 : Sr.inTick) && void 0 !== Lr ? Lr : 0,
-           DL = null !== (tr = null === Sr || void 0 === Sr ? void 0 : Sr.outTick) && void 0 !== tr ? tr : pr,
-           TL = pb(nL, pr),
-           JL = Math.max(pb(DL, pr) - TL, 0),
-           WL = VC(Math.max(nL, Qr), Qr, Vr),
-           PL = VC(Math.min(DL, Vr), Qr, Vr),
-           oL = Math.max(PL - WL, 0),
-           OL = iL && DL >= Qr && nL <= Vr,
-           AL = VC(nL, Qr, Vr),
-           dL = VC(DL, Qr, Vr),
- ... (142 more removed lines; see GitHub link above)
+           let vU = PU(1 === zU.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: qD(zU.summary.count),
+             events: qD(zU.eventCount),
+             players: qD(zU.summary.playerCount)
+           });
+           KU && (vU = PU(1 === zU.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: qD(zU.summary.playerCount),
+             events: qD(zU.eventCount)
+           }));
+           const tU = RD(YU.eventType, YU.eventValue, PU("general:default"));
+           return (0, QU.jsxs)("div", {
+             className: "StudioEventValues",
+             children: [HU, (0, QU.jsx)(ND, {
+               byEventType: NU,
+               percentiles: JU.percentiles,
+               selection: YU,
+ ... (7 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17642-L17704` → after: `L6381-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6381-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6381-L6398) · [Before (L17642-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17642-L17704)

```diff
-               ref: fr,
-               className: "ReplayTimelineDetailTrack",
-               onPointerDown: qL,
-               onPointerMove: BL,
-               onPointerUp: aL,
-               onPointerCancel: aL,
-               role: "slider",
-               "aria-label": "Recording timeline",
-               "aria-valuemin": Qr,
-               "aria-valuemax": Vr,
-               "aria-valuenow": Gr,
-               tabIndex: 0,
-               children: [rt.map((rr => {
-                 const Lr = VC(rr, Qr, Vr);
-                 return (0, Rr.jsx)("div", {
-                   className: "ReplayTimelineSecondMarker Detail",
- ... (47 more removed lines; see GitHub link above)
+               className: "StudioEventValuesCharts",
+               children: [(0, QU.jsx)(HD, {
+                 gameAnalyticsId: VU,
+                 selection: YU,
+                 eventLabel: tU,
+                 isPerPlayer: KU
+               }), (0, QU.jsx)(LD, {
+                 stats: zU,
+                 dayMs: JU.dayMs,
+                 percentiles: JU.percentiles,
+                 eventLabel: tU,
+                 isPerPlayer: KU
+               }), (0, QU.jsx)(JD, {
+                 stats: zU,
+                 eventLabel: tU,
+                 isPerPlayer: KU,
+ ... (2 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17741-L17777` → after: `L6402-L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6402-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6402-L6475) · [Before (L17741-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L17741-L17777)

```diff
-         }), [Lr]),
-         Nr = (0, sr.useCallback)((rr => {
-           tr.current && (tr.current = !1, br(!1), pr.current = null, rr.currentTarget.releasePointerCapture(rr.pointerId))
-         }), []);
-       return Lr ? (0, Rr.jsx)("div", {
-         className: Cr()("ReplayViewerCameraDragSurface", {
-           Dragging: Kr
-         }),
-         onPointerDown: kr,
-         onPointerMove: Sr,
-         onPointerUp: Nr,
-         onPointerCancel: Nr,
-         "aria-hidden": !0
-       }) : null
-     }));
-     var ib = tr(39172),
- ... (21 more removed lines; see GitHub link above)
+         }
+         const tV = [yo.ccu, yo.plays, yo.sessionsPerPlayer, yo.avgSession, yo.dropoff];
+ 
+         function gV(UU, oU) {
+           const yU = [oU, ...tV.filter((UU => UU !== oU))],
+             qU = yU[UU % yU.length],
+             RU = Math.floor(UU / yU.length);
+           if (0 === RU) return qU;
+           return function(UU, oU, yU) {
+             return `#${[1,3,5].map((qU=>{const RU=parseInt(UU.slice(qU,qU+2),16),DU=parseInt(oU.slice(qU,qU+2),16);return Math.round(RU+(DU-RU)*yU).toString(16).padStart(2,"0")})).join("")}`
+           }(qU, RU % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(RU / 2), .8))
+         }
+ 
+         function LV(UU, oU) {
+           const yU = oU("general:default");
+           return [vR(UU.gameCategory, oU), ...[UU.eventType, UU.eventValue].map((UU => "" === UU ? yU : UU))].join(" / ")
+ ... (58 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18101-L18132` → after: `L6478-L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6478-L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6478-L6516) · [Before (L18101-L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18101-L18132)

```diff
-             "written" !== Lr && "downloaded" !== Lr || (() => {
-               const rr = gt.NotificationProvider.showAlertPopup({
-                 title: "Recording saved",
-                 disableBackground: !0
-               });
-               setTimeout((() => {
-                 rr.tearDownNotification()
-               }), 1e3)
-             })()
-           }), []),
-           aL = (0, sr.useCallback)((rr => {
-             Br.gameBridge.send("replayAction", rr)
-           }), []),
-           eL = (0, sr.useCallback)((rr => {
-             wr((Lr => Lb(Lr, rr)))
-           }), []),
- ... (16 more removed lines; see GitHub link above)
+             for (let UU = 0; UU < 3; UU++) qU[UU] = Math.min(qU[UU], MU.min[UU]), RU[UU] = Math.max(RU[UU], MU.max[UU]);
+             DU += MU.totalCount
+           }
+           return {
+             min: qU,
+             max: RU,
+             frequencies: yU,
+             totalCount: DU,
+             maxCount: VU
+           }
+         }
+ 
+         function cV(UU) {
+           return {
+             minX: UU.min[0],
+             maxX: UU.max[0],
+ ... (23 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18134-L18519` → after: `L6518-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6518-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6518-L6539) · [Before (L18134-L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18134-L18519)

```diff
-           }), [qL, BL, eL]);
-         (0, dr.c)("replayUiActionRequested", ZL);
-         const vL = (0, sr.useCallback)((rr => {
-             Br.gameBridge.send("setReplayCameraMode", rr)
-           }), []),
-           wL = Er ? Bp.d : Bp.j,
-           xL = hr && !mr ? Bp.j : Bp.d,
-           jL = hr && mr ? Bp.j : Bp.d;
-         return (0, Rr.jsxs)("div", {
-           className: "ReplayViewerOverlay",
-           children: [(0, Rr.jsx)(Fb, {
-             enabled: Qr
-           }), Vr && (0, Rr.jsx)(Pb, {}), (0, Rr.jsx)("input", {
-             ref: Zr,
-             type: "file",
-             accept: OC.d,
- ... (370 more removed lines; see GitHub link above)
+             yU[UU] = DU
+           }
+           return {
+             ...oU,
+             values: yU
+           }
+         }
+ 
+         function Uk(UU, oU) {
+           const yU = {};
+           let qU = 0,
+             RU = 0;
+           const DU = (UU, yU) => UU >= oU.min[yU] && UU <= oU.max[yU];
+           for (const [VU, kU] of Object.entries(UU.frequencies)) {
+             const UU = Number(VU);
+             if (!DU(UU, 0)) continue;
+ ... (6 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18521-L18612` → after: `L6541-L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6541-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6541-L6563) · [Before (L18521-L18612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18521-L18612)

```diff
-             of ib.h) pr && !Lr[tr] && (rr[pr] = "true");
-           return rr
-         }()
-     }
-     var Qb = tr(35913),
-       Vb = tr(2418),
-       zb = tr(10167);
-     const Ub = new Set(Object.values(os.p));
-     var rk = tr(10159),
-       Lk = tr(2425);
-     const tk = (0, sr.memo)((function() {
-       var rr, Lr, tr;
-       const pr = (0, jr.g)("customButtons");
-       (0, sr.useEffect)((() => pr ? (Br.gameBridge.send("bindCustomButtonKeys", pr.filter(zb.h).map((rr => {
-         let {
-           id: Lr,
- ... (76 more removed lines; see GitHub link above)
+           }
+           return {
+             ...UU,
+             frequencies: yU,
+             totalCount: qU,
+             maxCount: RU
+           }
+         }
+ 
+         function yk(UU, oU) {
+           return oU > 0 ? Math.min(1, UU / oU) : 1
+         }
+ 
+         function qk(UU, oU, yU) {
+           const qU = {};
+           for (const [VU, kU] of Object.entries(UU.values)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18614-L18752` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6565) · [Before (L18614-L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18614-L18752)

```diff
-             null === pr.current && Br.gameBridge.send("pressCustomButton", {
-               id: Lr.id,
-               down: !0
-             }), pr.current = rr.pointerId
-           },
-           onPointerUp: br,
-           onPointerCancel: br,
-           showTouchTutorialPubSubId: !1,
-           showRedDotPubSubId: !1
-         }), Lr.description && (0, Rr.jsx)("div", {
-           className: "CustomIconDescription SmallTextBold",
-           children: Lr.description
-         })]
-       })
-     }
-     const sk = {
- ... (123 more removed lines; see GitHub link above)
+             qU[UU] = MU
```

#### 277. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18754-L18803` → after: `L6567-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6567-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6567-L6606) · [Before (L18754-L18803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18754-L18803)

```diff
-           sr > 0 && rr.style.setProperty("translate", `0 ${-Math.ceil(sr)}px`)
-         };
-         Kr.current = Lr, Lr();
-         const sr = new ResizeObserver(Lr);
-         return sr.observe(rr), sr.observe(rr.parentElement), window.addEventListener("resize", Lr), () => {
-           Kr.current = null, sr.disconnect(), window.removeEventListener("resize", Lr), rr.style.removeProperty("translate")
-         }
-       }), [pr]), (0, Rr.jsx)("div", {
-         ref: tr,
-         className: "SpectatorControlsBar",
-         children: Lr
-       })
-     }
- 
-     function qk(rr) {
-       Br.gameBridge.send("pressCustomButton", {
- ... (34 more removed lines; see GitHub link above)
+           return {
+             ...UU,
+             values: qU
+           }
+         }
+ 
+         function Rk(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (UU.max <= 0) return [];
+           if ("positions" !== oU) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (yU = UU.max / 4, yU >= 10 ? Math.round(yU) : Number(yU.toPrecision(2))),
+             position: .5
+           }, {
+ ... (24 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18805-L18810` → after: `L6608-L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6608-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6608-L6613) · [Before (L18805-L18810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18805-L18810)

```diff
-               className: "SpectatorButtonLabel",
-               children: tr
-             }), (0, Rr.jsx)(BC.d, {
-               className: "SpectatorButtonKey",
-               keyCode: Lr.keycode,
-               padHidesKey: !0
+               className: "StudioHeatmapChipName",
+               title: oU.label,
+               children: oU.label
+             }), null !== oU.count && (0, QU.jsx)("span", {
+               className: "StudioHeatmapChipCount",
+               children: (0, MU.J)(oU.count)
```

#### 279. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18812-L18824` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6615) · [Before (L18812-L18824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18812-L18824)

```diff
-           })]
-         })
-       })
-     }
-     var ak = tr(3629),
-       ek = tr(258);
-     const Zk = {
-       frame: rr => {
-         const Lr = requestAnimationFrame((() => {
-           rr()
-         }));
-         return () => {
-           cancelAnimationFrame(Lr)
+           })
```

#### 280. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18826-L18830` → after: `L6617-L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6617-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6617-L6708) · [Before (L18826-L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18826-L18830)

```diff
-       },
-       afterFrame: rr => {
-         const Lr = setTimeout(rr, 0);
-         return () => {
-           clearTimeout(Lr)
+ 
+         function Vk(UU) {
+           let {
+             eventTypes: oU,
+             selection: yU,
+             onPick: RU
+           } = UU;
+           const {
+             t: DU
+           } = (0, pU.J)(), VU = (0, qU.useRef)(null), {
+             chips: kU,
+             moreTypes: ZU
+           } = function(UU, oU) {
+             let yU = UU,
+               qU = [];
+             if (UU.length > uV) {
+ ... (76 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18832-L18908` → after: `L6710-L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6710-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6710-L6750) · [Before (L18832-L18908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18832-L18908)

```diff
-       }
-     };
-     class vk {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ek.b,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zk,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = rr, this.frames = Lr, this.onHiddenMount = tr, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
-       }
-       request(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (rr(), () => {}) : (Lr ? this.waiting.unshift(rr) : this.waiting.push(rr), this.schedule(), () => {
-           const Lr = this.waiting.indexOf(rr);
-           Lr >= 0 && (this.waiting.splice(Lr, 1), this.settle())
-         })
-       }
- ... (61 more removed lines; see GitHub link above)
+ 
+         function kk(UU) {
+           let {
+             eventType: oU,
+             selection: yU,
+             onPick: qU
+           } = UU;
+           const {
+             t: RU
+           } = (0, pU.J)(), DU = function(UU, oU, yU) {
+             return 0 === UU.values.length ? [] : [{
+               selection: {
+                 eventType: UU.eventType,
+                 eventValue: null
+               },
+               label: yU,
+ ... (25 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18910-L18941` → after: `L6752-L6765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6752-L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6752-L6765) · [Before (L18910-L18941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18910-L18941)

```diff
-         })
-       })),
-       gk = (0, sr.memo)((function() {
-         const {
-           isUiHidden: rr,
-           isUiHiddenByCamera: Lr,
-           isUiHiddenByPostMatch: tr,
-           worldPanelHud: pr,
-           isTouchScreen: Kr
-         } = (0, xr.q)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "worldPanelHud", "isTouchScreen"]), br = (0, TK.d)(), kr = Gb(), Sr = (0, er.l)(), Nr = (0, sr.useRef)(null), yr = (0, jr.g)("showKillfeed");
-         return function() {
-             const rr = (0, er.l)();
-             (0, sr.useEffect)((() => rr.whenShown(Zr)), [rr])
-           }(),
-           function() {
-             const rr = (0, jr.g)("inventoryColourOverride");
- ... (16 more removed lines; see GitHub link above)
+         }
+ 
+         function Mk(UU) {
+           var oU;
+           let {
+             eventTypes: yU,
+             selection: qU,
+             onPick: RU
+           } = UU;
+           const {
+             t: DU
+           } = (0, pU.J)(), VU = null !== (oU = yU.find((UU => UU.eventType === (null === qU || void 0 === qU ? void 0 : qU.eventType)))) && void 0 !== oU ? oU : null;
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLayerBar",
```

#### 283. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L18943-L19054` → after: `L6767-L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6767-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6767-L6776) · [Before (L18943-L19054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L18943-L19054)

```diff
-               ref: Nr,
-               className: Cr()("InGameUi", {
-                 PreMounted: !Sr.shown,
-                 Hidden: rr,
-                 HiddenByCamera: Lr,
-                 HiddenByPostMatch: tr,
-                 HiddenByWorldPanel: null !== pr,
-                 WorldPanelTouchControl: "touchControls" === pr
-               }),
-               ...kr,
-               children: [(0, Rr.jsxs)(xk, {
-                 children: [(0, Rr.jsx)(Sk, {}), (0, Rr.jsx)(qs.e, {}), (0, Rr.jsx)(vs, {})]
-               }), (0, Rr.jsx)(er.j, {
-                 children: (0, Rr.jsx)(ws, {})
-               }), (0, Rr.jsxs)(xk, {
-                 children: [(0, Rr.jsx)(bC, {}), (0, Rr.jsx)(eC, {}), Kr && (0, Rr.jsx)(vC, {})]
- ... (96 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLayerTitle",
+               children: [(0, QU.jsx)("span", {
+                 className: "SmallTextLight",
+                 children: DU("Events")
+               }), null !== qU && (0, QU.jsx)(FU.S, {
+                 className: "StudioHeatmapClear",
+                 onClick: () => {
+                   RU(null)
+                 },
+                 children: DU("Clear")
```

#### 284. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19061-L19064` → after: `L6779-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6779-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6779-L6788) · [Before (L19061-L19064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19061-L19064)

```diff
-               first: !0,
-               children: (0, Rr.jsx)(DK.e, {})
-             }), (0, Rr.jsx)(er.j, {
-               children: (0, Rr.jsx)(ck, {})
+               eventTypes: yU,
+               selection: qU,
+               onPick: RU
+             }), (0, QU.jsx)("div", {
+               className: "StudioHeatmapLayerLine",
+               children: null !== qU && null !== VU && (0, QU.jsx)(kk, {
+                 eventType: VU,
+                 selection: qU,
+                 onPick: RU
+               })
```

#### 285. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19067-L19133` → after: `L6791-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6791-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6791-L6862) · [Before (L19067-L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19067-L19133)

```diff
-       }));
- 
-     function ck() {
-       return (0, sr.useEffect)((() => {
-         const rr = setTimeout((() => {
-           (0, qr.k)()
-         }), 0);
-         return () => {
-           clearTimeout(rr), qr.l.pw(!1)
-         }
-       }), []), null
-     }
-     const lk = (0, sr.memo)((function() {
-         const rr = (0, kr.g)("aimingOverlay", "none");
-         (0, Hr.d)();
-         const Lr = (0, jr.k)("middleTextUpper"),
- ... (51 more removed lines; see GitHub link above)
+         }
+         yU(7922);
+         var Zk = yU(4404);
+         const nk = .002;
+         const Tk = 48,
+           hk = 4096,
+           Pk = 16e6,
+           pk = .25,
+           mk = 8,
+           Ck = [.5, .25, .125, 0],
+           wk = 1.5,
+           Kk = 70,
+           Fk = 14,
+           ek = 18,
+           lk = 44;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19135` → after: `L6864-L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6864-L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6864-L6876) · [Before (L19135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19135)

```diff
-               Cr = br(Lr), Kr = pr.getBoundingClientRect().width
+             }
+           }(DU, kU)), [DU, kU]), vU = (0, qU.useMemo)((() => {
+             if (null === TU) return null;
+             return {
+               grid: qk(TU, RU, (UU => (0, dV.u)(UU, ZU, nU) > 0)),
+               scale: (0, dV.y)((0, dV.g)(TU))
+             }
+           }), [TU, RU, ZU, nU]), tU = Jk(DU, kU, rU, HU), gU = null !== aU && void 0 !== aU ? aU : tU, LU = 0 === rU.width || 0 === rU.height ? null : function(UU, oU) {
+             const yU = {
+               minX: Math.max(UU.minX, oU.minX),
+               maxX: Math.min(UU.maxX, oU.maxX),
+               minZ: Math.max(UU.minZ, oU.minZ),
+               maxZ: Math.min(UU.maxZ, oU.maxZ)
```

#### 287. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19137-L19218` → after: `L6878-L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6878-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6878-L6902) · [Before (L19137-L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19137-L19218)

```diff
-           kr();
-           let Sr = 0;
-           const Rr = () => {
-               cancelAnimationFrame(Sr), Sr = requestAnimationFrame(kr)
-             },
-             Nr = new ResizeObserver((() => {
-               const {
-                 width: rr,
-                 height: Lr
-               } = pr.getBoundingClientRect();
-               rr === Kr && Lr === Cr || Rr()
-             }));
-           return Nr.observe(pr), window.addEventListener("resize", Rr), () => {
-             Nr.disconnect(), window.removeEventListener("resize", Rr), cancelAnimationFrame(Sr), sr.style.removeProperty("zoom")
-           }
-         }), [rr, Lr, tr, pr])
- ... (66 more removed lines; see GitHub link above)
+             return yU.minX > yU.maxX || yU.minZ > yU.maxZ ? null : yU
+           }(function(UU, oU, yU) {
+             return {
+               minX: UU.maxX - Math.ceil((yU.width - oU.x) / oU.scale) + 1,
+               maxX: UU.maxX - Math.floor(-oU.x / oU.scale),
+               minZ: UU.minZ + Math.floor(-oU.y / oU.scale),
+               maxZ: UU.minZ + Math.ceil((yU.height - oU.y) / oU.scale) - 1
+             }
+           }(DU, gU, rU), DU);
+           let IU = null;
+           if (null !== LU) {
+             const UU = Math.max((BU = gU.scale * (window.devicePixelRatio || 1), Math.max(1, Math.floor(1 / BU))), Ak(LU));
+             IU = function(UU, oU, yU) {
+               let qU = null;
+               for (const RU of UU) null === RU || RU.blocksPerPixel > yU || !Yk(RU.region, oU) || (null === qU || sk(RU.region) * rk(RU.region) < sk(qU.region) * rk(qU.region)) && (qU = RU);
+               return qU
+ ... (9 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19220-L19235` → after: `L6904-L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6904-L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6904-L6953) · [Before (L19220-L19235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19220-L19235)

```diff
-         }), []), KK(Er), (0, Rr.jsxs)(Rr.Fragment, {
-           children: [(0, Rr.jsxs)("div", {
-             className: Cr()(Us.g, {
-               Touchscreen: br
-             }),
-             ref: Er,
-             children: [(0, Rr.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, Rr.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: rr => {
-                   rr.stopPropagation(), rr.preventDefault()
-                 },
-                 onClick: () => {
-                   xr.d.set({
-                     openEverythingMenuName: os.o.SETTINGS
+           var BU;
+           const jU = (0, qU.useMemo)((() => {
+               if (null === IU) return null;
+               let UU = NU.current;
+               null !== UU && UU.grid === RU && UU.backdrop === TU && UU.scale === ZU && UU.fullyOpaqueFrom === nU || (UU = {
+                 grid: RU,
+                 backdrop: TU,
+                 scale: ZU,
+                 fullyOpaqueFrom: nU,
+                 images: new Map
+               }, NU.current = UU);
+               const oU = Hk(IU),
+                 yU = UU.images.get(oU);
+               if (void 0 !== yU) return yU;
+               const qU = new Set([bU, zU.fitted, zU.whole, IU].flatMap((UU => null === UU ? [] : [Hk(UU)])));
+               for (const RU of UU.images.keys()) qU.has(RU) || UU.images.delete(RU);
+ ... (34 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19238-L19270` → after: `L6969-L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6969-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6969-L6993) · [Before (L19238-L19270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19238-L19270)

```diff
-                 children: [(0, Rr.jsx)(VK.e, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
-               }), (0, Rr.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Rr.jsxs)("div", {
-                 className: "InGameHeaderGameName",
-                 children: [null === wr && (0, Rr.jsx)(VK.e, {}), null !== wr && (0, Rr.jsxs)(Rr.Fragment, {
-                   children: [wr, ur && ` ${ur}`]
-                 })]
-               }), (0, Rr.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Rr.jsx)("div", {
-                 className: "InGameHeaderLobbyName",
-                 children: Zr
- ... (17 more removed lines; see GitHub link above)
+                 ZU = UU => {
+                   RU.current.delete(UU.pointerId), VU(RU.current.size > 0)
+                 };
+               return {
+                 isDragging: DU,
+                 pointerHandlers: {
+                   onPointerDown: UU => {
+                     kU && (UU.currentTarget.setPointerCapture(UU.pointerId), RU.current.set(UU.pointerId, MU(UU)), VU(!0), oU.onHover(null))
+                   },
+                   onPointerMove: UU => {
+                     const yU = MU(UU),
+                       qU = RU.current,
+                       DU = qU.get(UU.pointerId);
+                     if (void 0 !== DU) {
+                       var VU;
+                       if (1 === qU.size) null === (VU = oU.onDrag) || void 0 === VU || VU.call(oU, yU.x - DU.x, yU.y - DU.y);
+ ... (9 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19272-L19300` → after: `L6995-L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6995-L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L6995-L7081) · [Before (L19272-L19300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19272-L19300)

```diff
-                     },
-                     isLoading: null === gr
-                   })
-                 })
-               }), (0, Rr.jsx)(JC, {})]
-             }), (0, Rr.jsx)(XK, {
-               show: pr.showFPS,
-               asText: Kr
-             }), !Nr && pr.showCoordinates && (0, Rr.jsx)(mK, {}), !Nr && pr.showChunkCoordinates && (0, Rr.jsx)(GK, {}), (0, Rr.jsx)(DC, {})]
-           }), (0, Rr.jsx)("div", {
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, Rr.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: Lr && (0, Rr.jsx)(Ur.e, {})
- ... (13 more removed lines; see GitHub link above)
+                       qU.set(UU.pointerId, yU)
+                     } else oU.onHover(yU)
+                   },
+                   onPointerUp: ZU,
+                   onPointerCancel: ZU,
+                   onPointerLeave: () => {
+                     oU.onHover(null)
+                   }
+                 }
+               }
+             }(sU, {
+               onDrag: CU ? (UU, oU) => {
+                 OU((yU => {
+                   const qU = null !== yU && void 0 !== yU ? yU : tU;
+                   return {
+                     ...qU,
+ ... (71 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19302-L19309` → after: `L7083-L7122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7083-L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7083-L7122) · [Before (L19302-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19302-L19309)

```diff
-             className: "RightInfoStack",
-             children: [pr && (0, Rr.jsx)(Tr, {
-               goals: pr
-             }), (0, Rr.jsx)(iC, {
-               text: tr,
-               className: "RightInfoDiv",
-               children: (0, Rr.jsx)("div", {
-                 className: "RightInfoDivInner",
+             children: [(0, QU.jsx)("canvas", {
+               className: VU()("StudioHeatmapMapCanvas", {
+                 StudioHeatmapMapCanvasPannable: CU,
+                 StudioHeatmapMapCanvasDragging: uU
+               }),
+               ref: sU,
+               ...XU
+             }), null !== YU && (0, QU.jsx)("div", {
+               className: "StudioHeatmapMapReadout SmallTextLight",
+               style: HU ? {
+                 left: `calc(${lk}px + 0.5rem)`
+               } : void 0,
+               children: null === mU ? KU("studio:heatmapColumnReadout", {
+                 x: YU.x,
+                 z: YU.z,
+                 count: (0, MU.J)(EU)
+ ... (24 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19311` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7124) · [Before (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19311)

```diff
-                   text: tr.content
+                   name: "eye"
```

#### 293. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19313` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7126) · [Before (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19313)

```diff
-               })
+               })]
```

#### 294. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19316-L19591` → after: `L7129-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7129-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7129-L7140) · [Before (L19316-L19591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19316-L19591)

```diff
-         }) : null
-       }))
-   },
-   6111: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => br
-     });
-     var pr = tr(72),
-       sr = tr(375),
-       Kr = tr(2227),
-       Cr = tr(1423);
- 
-     function br(rr) {
-       let {
-         text: Lr
-       } = rr;
- ... (260 more removed lines; see GitHub link above)
+         }
+ 
+         function Jk(UU, oU, yU, qU) {
+           const RU = qU ? lk : 0,
+             DU = qU ? ek : 0,
+             VU = Math.max(1, yU.width - RU - (qU ? ek : 0)),
+             kU = Math.max(1, yU.height - 2 * DU),
+             MU = Math.min(VU / sk(oU), kU / rk(oU));
+           return {
+             x: RU + (VU - sk(oU) * MU) / 2 - (UU.maxX - oU.maxX) * MU,
+             y: DU + (kU - rk(oU) * MU) / 2 - (oU.minZ - UU.minZ) * MU,
+             scale: MU
```

#### 295. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19593-L19612` → after: `L7142-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7142-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7142-L7229) · [Before (L19593-L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19593-L19612)

```diff
-         }), [rr, Lr, tr])
-       }(kr, er, tr);
-       const [vr, xr] = (0, Kr.d)("changedHotbarUsingNumkeys", !0), jr = (0, wr.g)("hotbar", (rr => rr.selectedSlot)), Er = null !== jr && void 0 !== jr ? jr : rr, Jr = (0, sr.c)(), Wr = (0, pr.useRef)(null), Pr = (0, yr.g)("pointerLockUpdate", Boolean(document.pointerLockElement) … [truncated]
-       (0, yr.d)("inventoryDraggedItemUpdated", (rr => {
-         Wr.current = rr, Jr()
-       })), (0, wr.c)("hotbarScrolled", (rr => {
-         null === jr && Or(rr)
-       })), (0, wr.c)("hotbarSlotRequested", (rr => {
-         or(rr), xr(!1)
-       })), (0, wr.c)("numberKeyPressed", (() => {
-         xr(!1)
-       })), (0, wr.c)("hotbarDropRequested", (rr => {
-         const Lr = ur.gameBridge.latest("hotbar").items[Er];
-         if (Lr) {
-           var tr;
-           const pr = rr && null !== (tr = Lr.amount) && void 0 !== tr ? tr : 1;
- ... (4 more removed lines; see GitHub link above)
+         }
+ 
+         function Gk(UU, oU, yU, qU, RU) {
+           const DU = Math.min(RU, Math.max(qU, UU.scale * oU)),
+             VU = DU / UU.scale;
+           return {
+             x: yU.x - (yU.x - UU.x) * VU,
+             y: yU.y - (yU.y - UU.y) * VU,
+             scale: DU
+           }
+         }
+ 
+         function Yk(UU, oU) {
+           return UU.minX <= oU.minX && UU.maxX >= oU.maxX && UU.minZ <= oU.minZ && UU.maxZ >= oU.maxZ
+         }
+ 
+ ... (72 more added lines; see GitHub link above)
```

#### 296. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19615-L19639` → after: `L7232-L7260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7232-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7232-L7260) · [Before (L19615-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19615-L19639)

```diff
-       }));
-       const or = rr => {
-           ur.gameBridge.send("selectHotbarSlot", rr), Lr(rr)
-         },
-         Or = rr => {
-           or((Er + rr + Hr.p) % Hr.p)
-         };
-       let Xr, Mr = null,
-         mr = null,
-         Gr = rr => rr => {},
-         Qr = rr => Lr => {
-           or(rr)
-         },
-         Vr = rr => rr => {},
-         zr = [];
-       if (qr) {
- ... (9 more removed lines; see GitHub link above)
+ 
+         function Nk(UU) {
+           let {
+             category: oU,
+             label: yU,
+             onPick: RU
+           } = UU;
+           const DU = (0, qU.useMemo)((() => (0, dV.T)(oU.heatmap)), [oU.heatmap]),
+             VU = (0, qU.useMemo)((() => cV(oU.heatmap)), [oU]),
+             kU = (0, qU.useMemo)((() => (0, dV.e)(DU)), [DU]),
+             MU = (0, qU.useMemo)((() => (0, dV.y)((0, dV.g)(DU))), [DU]);
+           return (0, QU.jsxs)("button", {
+             className: "StudioHeatmapTile",
+             onClick: RU,
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapTileName SmallTextLight",
+ ... (13 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19641-L19661` → after: `L7262-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7262-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7262-L7287) · [Before (L19641-L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19641-L19661)

```diff
-         });
-         Mr = rr.draggedInfo, mr = rr.specialItemInfo, Gr = rr.setHovered, Qr = rr.pointerDown, Vr = rr.pointerUp, Xr = rr.variation, zr = null !== (Ur = rr.craftFlyAnims) && void 0 !== Ur ? Ur : []
-       }
-       return (0, gr.jsxs)("div", {
-         className: ar()("HotBarContainer", {
-           Touch: kr,
-           PopupOpen: kr && Rr,
-           KeysAbove: er
-         }),
-         children: [(0, gr.jsxs)("div", {
-           className: ar()("HotBar", {
-             HoverDisabled: Pr
-           }),
-           children: [kr && (0, gr.jsxs)(gr.Fragment, {
-             children: [(0, gr.jsx)(dr, {
-               useFullInventory: tr,
- ... (5 more removed lines; see GitHub link above)
+         }
+ 
+         function zk(UU) {
+           let {
+             hasSchematic: oU,
+             status: yU,
+             onUpload: RU,
+             pB: DU
+           } = UU;
+           const {
+             t: VU
+           } = (0, pU.J)(), kU = (0, qU.useRef)(null);
+           return (0, QU.jsxs)(QU.Fragment, {
+             children: [null !== yU && (0, QU.jsx)("span", {
+               className: "StudioHeatmapSchematicStatus SmallTextLight",
+               children: yU
+ ... (10 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19663-L19697` → after: `L7289-L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7289-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7289-L7296) · [Before (L19663-L19697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19663-L19697)

```diff
-             })]
-           }), !kr && (0, gr.jsxs)(gr.Fragment, {
-             children: [(0, gr.jsx)(Ir, {}), (0, gr.jsx)("div", {
-               className: "HotBarFiller"
-             })]
-           }), (0, gr.jsx)("div", {
-             className: "HotBarGameItemsContainer",
-             children: new Array(10).fill(0).map(((rr, Lr) => (0, gr.jsx)(Zr.e, {
-               idx: Lr,
-               draggedInfo: Mr,
-               specialItemInfo: mr,
-               craftFlyHoldbackInfo: (0, lr.h)(zr, Lr),
-               setHovered: Gr(Lr),
-               pointerDown: Qr(Lr),
-               pointerUp: Vr(Lr),
-               variation: Xr,
- ... (19 more removed lines; see GitHub link above)
+             }), oU && (0, QU.jsxs)(FU.S, {
+               onClick: DU,
+               children: [(0, QU.jsx)(eU.c, {
+                 name: "xmark"
+               }), VU("Remove schematic")]
+             }), (0, QU.jsxs)(FU.S, {
+               onClick: () => {
+                 (0, mq.f)(kU.current)
```

#### 299. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19699` → after: `L7298-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7298-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7298-L7300) · [Before (L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19699)

```diff
-               children: (0, gr.jsx)(hr, {})
+               children: [(0, QU.jsx)(eU.c, {
+                 name: "upload"
+               }), VU("Upload schematic")]
```

#### 300. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L19791-L20028` → after: `L7303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7303) · [Before (L19791-L20028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L19791-L20028)

```diff
-         })
-       }));
- 
-     function Xr(rr) {
-       let {
-         player: Lr
-       } = rr;
-       return Lr.some((rr => null !== rr && Rr.rd.includes(rr.name)))
-     }
- 
-     function Mr(rr) {
-       rr.creative || qr.h.getItem("LogInInventoryRedDotTutorialComplete") || (Xr(rr) ? (Nr.l.qN("RedDotOpenInventoryIcon", !0), Nr.l.qN("TouchTutorialOpenInventoryIcon", !0)) : (Nr.l.qN("RedDotOpenInventoryIcon", !1), Nr.l.qN("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const hr = (0, pr.memo)((function(rr) {
-       let {
-         touchKey: Lr = !1
- ... (222 more removed lines; see GitHub link above)
+         }
```

#### 301. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20030-L20084` → after: `L7305-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7305-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7305-L7315) · [Before (L20030-L20084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20030-L20084)

```diff
-             function Zr(rr, tr) {
-               if (Sr[rr] && void 0 !== Sr[rr][tr]) {
-                 if ("name" === tr) {
-                   const {
-                     name: pr,
-                     cosmetics: sr
-                   } = Lr.byId[rr];
-                   return (0, lr.jsxs)("div", {
-                     className: "PlayerPfpAndName",
-                     children: [sr && (0, lr.jsx)(wr.d, {
-                       cosmetics: sr
-                     }), " ", (0, lr.jsx)(Kr.c, {
-                       text: Sr[rr][tr],
-                       friendBadgeFor: (0, vr.h)(pr, br) ? pr : void 0
-                     })]
-                   })
- ... (39 more removed lines; see GitHub link above)
+         function vk(UU) {
+           const oU = Math.floor(UU / 3600),
+             yU = Math.floor(UU % 3600 / 60),
+             qU = String(UU % 60).padStart(2, "0");
+           return oU > 0 ? `${oU}:${String(yU).padStart(2,"0")}:${qU}` : `${yU}:${qU}`
+         }
+ 
+         function tk(UU, oU, yU) {
+           return null === yU ? function(UU, oU) {
+             return 1 === oU ? UU("studio:heatmapPositionCountOne") : UU("studio:heatmapPositionCount", {
+               count: (0, MU.J)(oU)
```

#### 302. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20086-L20113` → after: `L7317-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7317-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7317-L7341) · [Before (L20086-L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20086-L20113)

```diff
-           }()
-         })
-       })
-     }));
- 
-     function ur(rr) {
-       let {
-         playerId: Lr,
-         playerName: tr,
-         isOtherPlayer: sr,
-         opensProfileCard: Kr,
-         lobbyLeaderboardInfo: Cr,
-         getPlayerValue: kr,
-         playerColors: vr
-       } = rr;
-       const wr = (0, pr.useRef)(null);
- ... (12 more removed lines; see GitHub link above)
+           }(UU, oU) : function(UU, oU) {
+             return 1 === oU ? UU("studio:heatmapEventCountOne") : UU("studio:heatmapEventCount", {
+               count: (0, MU.J)(oU)
+             })
+           }(UU, oU)
+         }
+ 
+         function gk(UU) {
+           return String(Number(UU.toPrecision(2)))
+         }
+ 
+         function Lk(UU, oU) {
+           return (yU, qU, RU) => {
+             var DU, VU;
+             if (null === oU) return UU("studio:heatmapEventColumnReadout", {
+               x: yU,
+ ... (9 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20116-L20230` → after: `L7344-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7344-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7344-L7362) · [Before (L20116-L20230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20116-L20230)

```diff
-         },
-         jr = () => ({
-           ...(0, yr.e)(Lr, tr),
-           showLocation: !1,
-           status: null,
-           extraActions: [xr],
-           moderationActions: null === tr ? [] : (0, er.b)(tr),
-           friendRequestSource: "leaderboard"
-         });
-       return (0, lr.jsxs)("tr", {
-         ref: wr,
-         "data-pad-focusable": Kr || void 0,
-         [Nr.f]: Kr || void 0,
-         onClick: Kr ? () => {
-           var rr;
-           Nr.b.toggle(wr, {
- ... (99 more removed lines; see GitHub link above)
+         }
+ 
+         function Ik(UU, oU) {
+           return (yU, qU, RU, DU) => {
+             var VU, kU, ZU;
+             if (null === oU) return UU("studio:heatmapEventBlockReadout", {
+               x: yU,
+               y: qU,
+               z: RU,
+               count: (0, MU.J)(DU)
+             });
+             const nU = null !== (VU = null === (kU = oU.frequencies[yU]) || void 0 === kU || null === (ZU = kU[qU]) || void 0 === ZU ? void 0 : ZU[RU]) && void 0 !== VU ? VU : 0;
+             return UU("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: yU,
+               y: qU,
+               z: RU,
+ ... (3 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20232-L20234` → after: `L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7364) · [Before (L20232-L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20232-L20234)

```diff
-         }(rr)))
-       }
-     }
+         }
```

#### 305. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20236-L20271` → after: `L7366-L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7366-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7366-L7376) · [Before (L20236-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20236-L20271)

```diff
-     function Rr(rr, Lr) {
-       if (null === rr) return [];
-       const tr = [],
-         pr = function(rr, Lr) {
-           var tr, pr;
-           return null !== (tr = null !== (pr = rr.here.find((rr => rr.name === Lr))) && void 0 !== pr ? pr : rr.away.find((rr => rr.name === Lr))) && void 0 !== tr ? tr : null
-         }(rr, Lr);
-       var Kr, br;
-       null !== pr && void 0 !== pr && pr.can.kick && tr.push((Kr = Lr, br = pr.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
- ... (20 more removed lines; see GitHub link above)
+         function Bk(UU, oU, yU) {
+           return (qU, RU, DU) => {
+             var VU, kU, ZU, nU;
+             return UU("studio:heatmapPerPositionColumnReadout", {
+               x: qU,
+               z: RU,
+               share: gk(DU),
+               count: (0, MU.J)(null !== (VU = null === (kU = oU.values[qU]) || void 0 === kU ? void 0 : kU[RU]) && void 0 !== VU ? VU : 0),
+               players: (0, MU.J)(null !== (ZU = null === (nU = yU.values[qU]) || void 0 === nU ? void 0 : nU[RU]) && void 0 !== ZU ? ZU : 0)
+             })
+           }
```

#### 306. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20273-L20357` → after: `L7378-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7378-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7378-L7390) · [Before (L20273-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20273-L20357)

```diff
-       }), tr
-     }
- 
-     function Nr(rr) {
-       var Lr;
-       return Rr(null !== (Lr = pr.e.get("lobbyManage")) && void 0 !== Lr ? Lr : null, rr)
-     }
-   },
-   38790: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Rr,
-       h: () => kr
-     });
-     var pr = tr(1703),
-       sr = tr(2266),
-       Kr = tr(2237);
- ... (69 more removed lines; see GitHub link above)
+ 
+         function jk(UU, oU, yU) {
+           return (qU, RU, DU, VU) => {
+             var kU, ZU, nU, TU, hU, PU;
+             return UU("studio:heatmapPerPositionBlockReadout", {
+               x: qU,
+               y: RU,
+               z: DU,
+               share: gk(VU),
+               count: (0, MU.J)(null !== (kU = null === (ZU = oU.frequencies[qU]) || void 0 === ZU || null === (nU = ZU[RU]) || void 0 === nU ? void 0 : nU[DU]) && void 0 !== kU ? kU : 0),
+               players: (0, MU.J)(null !== (TU = null === (hU = yU.frequencies[qU]) || void 0 === hU || null === (PU = hU[RU]) || void 0 === PU ? void 0 : PU[DU]) && void 0 !== TU ? TU : 0)
+             })
+           }
```

#### 307. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20359-L20365` → after: `L7392-L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7392-L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7392-L7394) · [Before (L20359-L20365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20359-L20365)

```diff
-         return rr
-       }
-       statusOf(rr, Lr) {
-         const tr = this.statuses.get(rr);
-         return !tr || tr.until <= Lr ? null : {
-           ok: tr.ok,
-           text: tr.text
+ 
+         function Sk(UU, oU) {
+           return null !== oU && void 0 !== oU ? oU : UU("Positions per Block")
```

#### 308. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20417-L20647` → after: `L7397-L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7397-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7397-L7400) · [Before (L20417-L20647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20417-L20647)

```diff
-     function br(rr, Lr) {
-       const tr = rr.here.find((rr => rr.name === Lr));
-       if (tr) return {
-         section: "here",
-         player: tr
-       };
-       const pr = rr.banned.find((rr => rr.name === Lr));
-       if (pr) return {
-         section: "banned",
-         bannedAt: pr.at
-       };
-       const sr = rr.away.find((rr => rr.name === Lr));
-       return sr ? {
-         section: "away",
-         player: sr
-       } : {
- ... (215 more removed lines; see GitHub link above)
+         function dk(UU, oU, yU, qU, RU) {
+           return UU("studio:heatmapTimeSliderText", {
+             time: vk(oU * yU),
+             count: tk(UU, qU, RU)
```

#### 309. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20649-L20926` → after: `L7402-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7402-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7402-L7406) · [Before (L20649-L20926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20649-L20926)

```diff
-         })]
-       })
-     }
-   },
-   38842: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => cr,
-       f: () => Zr,
-       h: () => jr
-     });
-     const pr = !0;
-     var sr = tr(289),
-       Kr = tr(1525),
-       Cr = (tr(2266), tr(2237), tr(4617)),
-       br = tr(1669),
-       kr = tr(3212),
- ... (262 more removed lines; see GitHub link above)
+         }
+ 
+         function uk(UU) {
+           let {
+             title: oU,
```

#### 310. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20928-L20979` → after: `L7408-L7414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7408-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7408-L7414) · [Before (L20928-L20979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20928-L20979)

```diff
-             rotation: ar,
-             Tp: er
-           } = null !== Lr && void 0 !== Lr ? Lr : {},
-           Zr = (0, br.g)();
-         return (0, pr.useEffect)((() => {
-           const rr = Zr.onFrame((() => {
-             var rr, Lr;
-             const pr = Zr.getState();
-             if (!pr.isActive || !sr.current) return;
-             const Cr = pr.state,
-               br = null !== (rr = Cr.timeRemaining) && void 0 !== rr ? rr : 0,
-               kr = null !== (Lr = Cr.np) && void 0 !== Lr ? Lr : 1,
-               Sr = yr * (1 - br / kr);
-             sr.current.style.strokeDashoffset = `${Sr}`, tr.current && (tr.current.style.opacity = br > 0 ? "1" : "0"), Kr.current && qr && (Kr.current.textContent = `${(br/1e3).toFixed(1)}s`)
-           }));
-           return () => {
- ... (36 more removed lines; see GitHub link above)
+             kind: qU = "positions"
+           } = UU;
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegendKey",
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: oU
```

#### 311. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20981-L20998` → after: `L7416-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7416-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7416-L7431) · [Before (L20981-L20998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L20981-L20998)

```diff
-               className: "QTETimedClickCenterContent",
-               children: (0, kr.jsx)(Cr.c, {
-                 text: [{
-                   icon: Rr
-                 }],
-                 className: Nr()("QTETimedClickInnerText", {
-                   QTETimedClickBreathe: er
-                 })
-               })
-             })]
-           }), (0, kr.jsxs)("div", {
-             className: "QTETimedClickRightTextContainer",
-             children: [(0, kr.jsx)(Cr.c, {
-               text: Sr,
-               className: "QTETimedClickLabelText"
-             }), qr && (0, kr.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, dV.r)()
+               }
+             }), null !== yU && yU.max > 0 && (0, QU.jsx)("div", {
+               className: "StudioHeatmapLegendTicks",
+               children: Rk(yU, qU).map((UU => {
+                 const oU = 100 * UU.position + "%";
+                 return (0, QU.jsx)("span", {
+                   style: {
+                     left: oU,
+                     transform: `translateX(-${oU})`
+                   },
+                   children: "perPosition" === qU ? gk(UU.count) : (0, MU.J)(UU.count)
+                 }, UU.count)
+               }))
```

#### 312. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21000-L21043` → after: `L7433-L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7433-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7433-L7444) · [Before (L21000-L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21000-L21043)

```diff
-           })]
-         })
-       })),
-       Br = (0, pr.memo)((function(rr) {
-         let {
-           initialParameters: Lr
-         } = rr;
-         const tr = (0, pr.useRef)(null),
-           sr = (0, pr.useRef)(null),
-           Kr = (0, pr.useRef)(null),
-           Sr = (0, pr.useRef)(!1),
-           Rr = Lr.description,
-           Nr = null === Lr || void 0 === Lr ? void 0 : Lr.icon,
-           yr = (0, br.g)();
-         return (0, pr.useEffect)((() => {
-           const rr = yr.onFrame((() => {
- ... (28 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function Xk() {
+           const {
+             t: UU
+           } = (0, pU.J)();
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: UU("Where players were")
```

#### 313. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21045-L21105` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7446) · [Before (L21045-L21105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21045-L21105)

```diff
-               className: "QTEGravityBarMover",
-               ref: sr,
-               children: (0, kr.jsx)("span", {
-                 children: Nr && (0, kr.jsx)(Cr.c, {
-                   text: [{
-                     icon: Nr,
-                     style: {
-                       fontSize: "4rem"
-                     }
-                   }]
-                 })
-               })
-             })]
-           })]
-         })
-       }));
- ... (45 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLegendGradient",
```

#### 314. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21107-L21108` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7448) · [Before (L21107-L21108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21107-L21108)

```diff
-                 left: `${yr}%`,
-                 width: `${qr}%`
+                 background: (0, dV.i)()
```

#### 315. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21210-L21431` → after: `L7451-L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7451-L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7451-L7452) · [Before (L21210-L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21210-L21431)

```diff
-           }), Sr.length > 0 && (0, kr.jsx)("div", {
-             className: "QTERhythmClickProgress",
-             children: Sr.map(((rr, Lr) => (0, kr.jsx)("div", {
-               className: "QTERhythmClickDot" + ("miss" === rr ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
-             }, Lr)))
-           }), (0, kr.jsx)("div", {
-             className: "QTERhythmClickLabel",
-             children: (0, kr.jsx)(Cr.c, {
-               text: Nr
-             })
-           })]
-         })
-       }));
- 
-     function vr(rr) {
-       let {
- ... (206 more removed lines; see GitHub link above)
+           })
+         }
```

#### 316. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21433-L21530` → after: `L7454-L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7454-L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7454-L7466) · [Before (L21433-L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21433-L21530)

```diff
-       function Jr() {
-         return !fr && (Tr(), !0)
-       }
-       return (0, sr.d)("PlayerPhysicsTypeUpdate", (rr => {
-         rr !== Dr.current && (Dr.current = rr, rr === Cr.k.SLEEPING ? (ir.current || (Yr.current = Sr.gameBridge.lookup("cameraZoom", null), ir.current = !0), Fr.current = !0, Sr.gameBridge.send("setCameraZoom", 3), tr(!0), lr(function() {
-           for (const rr of Sr.gameBridge.lookup("blocksStandingOn", null)) {
-             if (qr.c.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
-             if (qr.c.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
-             if (qr.c.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
-           }
-           return 1
-         }())) : (ir.current = !1, tr(!1), jr(null), lr(1)))
-       })), (0, Kr.useEffect)((() => () => {
-         (0, kr.r)(xr)
-       }), []), (0, Kr.useEffect)((() => {
-         Lr ? (0, kr.u)(xr) : ((0, kr.r)(xr), Fr.current && (Sr.gameBridge.send("setCameraZoom", Yr.current), Fr.current = !1))
- ... (82 more removed lines; see GitHub link above)
+         function Ek() {
+           const {
+             t: UU
+           } = (0, pU.J)();
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegend SmallTextLight",
+             children: [(0, QU.jsx)(uk, {
+               title: Sk(UU, null),
+               scale: null
+             }), (0, QU.jsx)(IU.e, {
+               className: "StudioHeatmapLegendInfo",
+               hoverInfo: UU("Each map is coloured against its own busiest block. Click a map to see it larger."),
+               placement: "top"
```

#### 317. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21533-L21684` → after: `L7469-L7509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7469-L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7469-L7509) · [Before (L21533-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21533-L21684)

```diff
-         })
-       })
-     }
-     const gr = (0, Kr.memo)((function(rr) {
-       let {
-         children: Lr,
-         restedEffect: tr,
-         jC: pr,
-         setChosenRestedEffect: sr
-       } = rr;
-       return tr === pr ? (0, wr.jsx)(Nr.j, {
-         onClick: rr => {
-           rr.stopPropagation()
-         },
-         children: Lr
-       }) : (0, wr.jsx)(Nr.e, {
- ... (136 more removed lines; see GitHub link above)
+         }
+         const Wk = 48,
+           ck = [10, 20, 30, 60, 120, 300, 600, 900, 1800, 3600];
+ 
+         function ik(UU, oU, yU) {
+           const qU = null !== UU && void 0 !== UU ? UU : oU > 0 ? -1 : yU + 1;
+           return Math.min(yU, Math.max(0, qU + oU))
+         }
+ 
+         function fk(UU) {
+           var oU, yU;
+           let {
+             timeline: RU,
+             eventName: DU,
+             pickedInterval: kU,
+             onPick: MU
+ ... (25 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21686-L21823` → after: `L7511-L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7511-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7511-L7515) · [Before (L21686-L21823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21686-L21823)

```diff
-             className: "SoundCue SoundCueIdle"
-           }, Lr)))
-         })
-       })),
-       Hr = (0, pr.memo)((function() {
-         const {
-           clientEscMenuOptions: rr
-         } = (0, sr.q)(["clientEscMenuOptions"]);
-         return rr.showSoundDirections ? (0, Nr.jsxs)(Nr.Fragment, {
-           children: [(0, Nr.jsx)(ur, {}), (0, Nr.jsx)(Er, {})]
-         }) : null
-       })),
-       Er = (0, pr.memo)((function() {
-         const [rr, Lr] = (0, pr.useState)((() => {
-           var rr;
-           return null === (rr = Sr.gameBridge.latest("localPlayerAlive")) || void 0 === rr || rr
- ... (122 more removed lines; see GitHub link above)
+             onPointerMove: UU => {
+               if (hU.current) {
+                 const oU = eU(UU.clientX);
+                 oU !== kU && MU(oU)
+               }
```

#### 319. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21825-L21829` → after: `L7517-L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7517-L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7517-L7518) · [Before (L21825-L21829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21825-L21829)

```diff
-             children: Cr("tutorial:back")
-           }), !sr && (0, qr.jsx)(kr.d, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, yr.f)(tr)
+             onPointerUp: () => {
+               hU.current = !1
```

#### 320. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21831-L21836` → after: `L7520-L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7520-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7520-L7521) · [Before (L21831-L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21831-L21836)

```diff
-             padDefaultFocus: !0,
-             children: Cr(br ? "tutorial:done" : "tutorial:next")
-           }), !br && (0, qr.jsx)(kr.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, yr.n)(Lr)
+             onPointerCancel: () => {
+               hU.current = !1
```

#### 321. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L21838-L21963` → after: `L7523-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7523-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7523-L7568) · [Before (L21838-L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L21838-L21963)

```diff
-             children: Cr("tutorial:skip")
-           })]
-         })]
-       })
-     }
-     const xr = 6;
- 
-     function jr(rr) {
-       let {
-         rect: Lr,
-         margin: tr
-       } = rr;
-       const pr = Math.max(0, Lr.top - tr),
-         sr = Lr.bottom + tr,
-         Kr = Math.max(0, Lr.left - tr),
-         Cr = Lr.right + tr;
- ... (110 more removed lines; see GitHub link above)
+             children: (0, QU.jsxs)("div", {
+               className: "StudioHeatmapTimeAxisTrack",
+               ref: nU,
+               children: [(0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === kU ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: kU / CU * 100 + "%",
+                   right: 100 * (1 - (kU + 1) / CU) + "%"
+                 }
+               }), rU.map((UU => (0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
+ ... (30 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L22007-L22086` → after: `L7571-L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7571-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7571-L7574) · [Before (L22007-L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L22007-L22086)

```diff
-         })
-       }), (0, Sr.q)()) : null
-     }
-   },
-   6049: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => br
-     });
-     var pr = tr(72);
-     const sr = {
-         open: 0,
-         interrupting: 0
-       },
-       Kr = new Set;
- 
-     function Cr() {
- ... (64 more removed lines; see GitHub link above)
+         }
+         var UM = yU(7928);
+         const oM = 500;
+         const yM = (0, qU.lazy)((() => Promise.all([yU.e(290), yU.e(289), yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(319), yU.e(287), yU.e(311)]).then((() => yU(43212)))));
```

#### 323. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L22088-L22575` → after: `L7576-L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7576-L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7576-L7577) · [Before (L22088-L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L22088-L22575)

```diff
-     function Sr(rr) {
-       return Kr.add(rr), () => {
-         Kr.delete(rr)
-       }
-     }
-   },
-   38865: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr,
-       e: () => sr,
-       h: () => Kr
-     });
-     var pr = tr(72);
- 
-     function sr(rr) {
-       return br(rr, kr)
- ... (472 more removed lines; see GitHub link above)
+         function qM(UU) {
+           var oU, yU;
```

#### 324. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L22577-L22998` → after: `L7579-L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7579-L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7579-L7613) · [Before (L22577-L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L22577-L22998)

```diff
-             quiet: pr = !1,
-             onAnswer: Cr
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const br = yr.current;
-           if (null === br) return !1;
-           xr(tr(br)), Br.current > 0 && (ar.current = !0), Br.current++;
-           const kr = await sr.c.setSocialSettings(rr, Lr);
-           Br.current--;
-           const Sr = !("error" in kr);
-           if (!er.current) return Sr;
-           if (null === Cr || void 0 === Cr || Cr(kr), pr);
-           else if ("error" in kr) Kr.g.showMessage({
-             translationKey: kr.error
-           });
-           else
-             for (const rr of kr.notFound) Kr.g.showMessage({
- ... (406 more removed lines; see GitHub link above)
+             category: RU,
+             eventName: DU,
+             timelineState: kU,
+             timelineProgress: MU,
+             playersTimeline: ZU,
+             pickedInterval: nU,
+             onPickInterval: TU,
+             is3D: hU,
+             onChangeIs3D: PU,
+             isPerPosition: mU,
+             onChangeIsPerPosition: CU,
+             fullyOpaqueFrom: wU,
+             onChangeFullyOpaqueFrom: KU,
+             schematic: lU,
+             schematicStatus: sU,
+             onUploadSchematic: rU,
+ ... (19 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L23000-L24426` → after: `L7615-L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7615-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7615-L7626) · [Before (L23000-L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L23000-L24426)

```diff
-             let Cr = wr > 0 ? -Kr.declineSemitones * (er / wr) : 0;
-             Cr += cr(`${fr(Zr.text)}|${sr}`) * Kr.variationSemitones;
-             const ar = Math.min(1, Kr.variationSemitones);
-             let vr = qr.glideSemitones,
-               xr = 1;
-             tr && (Cr += Kr.exclaimLiftSemitones, xr *= br), Lr && er === wr && (Cr += Kr.questionRiseSemitones * (pr > 1 ? .5 + .5 * sr / (pr - 1) : 1), sr === pr - 1 && (vr = Math.abs(vr) + Kr.questionRiseSemitones / 2)), rr && ur(Zr.text) && (Cr += Sr * ar, xr *= kr), pr > 1 & … [truncated]
-               atMs: Yr + sr * Br,
-               semitones: Cr,
-               glideSemitones: vr,
-               durationMs: sr < pr - 1 ? Math.min(qr.durationMs, Br * yr) : qr.durationMs,
-               level: xr
-             })
-           }
-           Yr += pr * Br + (ar.test(Zr.text) ? Cr : vr.test(Zr.text) ? Kr : 0)
-         }
-       }
- ... (1411 more removed lines; see GitHub link above)
+             const [VU, kU] = (0, qU.useState)(!1), MU = null !== yU, ZU = () => {
+               !VU && MU ? ((null === oU || oU >= yU && "complete" === RU) && DU(0), kU(!0)) : kU(!1)
+             }, nU = null !== yU, TU = null !== yU && null !== oU && oU < yU, hU = "complete" === RU;
+             (0, qU.useEffect)((() => {
+               if (!VU) return;
+               if (!nU || null === oU) return void kU(!1);
+               if (!TU) return void(hU && kU(!1));
+               const UU = setTimeout((() => {
+                 DU(oU + 1)
+               }), oM);
+               return () => {
+                 clearTimeout(UU)
```

#### 326. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24428-L24435` → after: `L7628-L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7628-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7628-L7635) · [Before (L24428-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24428-L24435)

```diff
-               static decode(rr) {
-                 const Lr = rr.toString();
-                 let tr = "";
-                 for (let pr = yL[0]; pr < Lr.length; pr += yL[18]) {
-                   let rr = Number(Lr.substr(pr, yL[18]));
-                   rr <= 30 ? (tr += String.fromCharCode(Number(Lr.substr(pr, yL[17]))), pr++) : tr += String.fromCharCode(rr)
-                 }
-                 return tr
+             }), [VU, oU, nU, TU, hU, DU]);
+             const PU = (0, qU.useRef)(ZU);
+             return PU.current = ZU, (0, qU.useEffect)((() => {
+               const UU = UU => {
+                 UU.defaultPrevented || UU.repeat || UU.ctrlKey || UU.metaKey || UU.altKey || "Tab" !== UU.code && (0, UM.e)("replayPlayPause", UU.code) && !(0, no.isTextEntry)(UU.target) && (UU.preventDefault(), PU.current())
+               };
+               return document.addEventListener("keydown", UU), () => {
+                 document.removeEventListener("keydown", UU)
```

#### 327. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24438-L24456` → after: `L7641-L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7641-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7641-L7657) · [Before (L24438-L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24438-L24456)

```diff
-             module.exports = Lr
-           }();
-           let pr = yL[0];
-           for (let sr = yL[17]; sr >= yL[0]; sr--) {
-             function Kr(rr) {
-               var Lr, tr, pr, sr, Kr, Cr, br;
-               for (aL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = yL[0], Kr = yL[0], Cr = -yL[1]), br = yL[0]; br < tr; br++) {
-                 var kr = 'w5+?&4!~^[|#Eszvy$%=@chf<laeGDLo86:;FJjnxQmUT*Z1K/XY,_9V2.}NOdruP>7k(t{]b"i)C3MHqpgA0IRBS`W'.indexOf(Lr[br]);
-                 if (kr !== -yL[1])
-                   if (Cr < yL[0]) Cr = kr;
-                   else {
-                     aL(Cr += kr * yL[12], sr |= Cr << Kr, Kr += (Cr & yL[13]) > yL[14] ? yL[15] : yL[16]);
-                     do {
-                       aL(pr.push(sr & yL[3]), sr >>= yL[2], Kr -= yL[2])
-                     } while (Kr > yL[9]);
-                     Cr = -yL[1]
- ... (3 more removed lines; see GitHub link above)
+           }({
+             pickedInterval: nU,
+             lastInterval: null !== (oU = null === bU || void 0 === bU ? void 0 : bU.lastInterval) && void 0 !== oU ? oU : null,
+             progress: MU,
+             onPickInterval: TU
+           }), zU = () => {
+             TU(null)
+           }, vU = null !== HU && void 0 !== HU ? HU : AU, tU = (0, qU.useMemo)((() => (0, dV.T)(AU)), [AU]), gU = (0, qU.useMemo)((() => null === HU ? tU : (0, dV.T)(HU)), [HU, tU]), LU = (0, qU.useMemo)((() => {
+             const UU = cV(vU);
+             return null === ZU ? UU : iV(UU, ZU.area)
+           }), [vU, ZU]), BU = (0, qU.useMemo)((() => {
+             var UU, oU;
+             const yU = Math.min(vU.min[1], null !== (UU = null === ZU || void 0 === ZU ? void 0 : ZU.Oo) && void 0 !== UU ? UU : 1 / 0),
+               qU = Math.max(vU.max[1], null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.Jo) && void 0 !== oU ? oU : -1 / 0);
+             return {
+               min: [LU.minX, yU, LU.minZ],
+ ... (1 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24458-L24460` → after: `L7659-L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7659-L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7659-L7679) · [Before (L24458-L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24458-L24460)

```diff
- 
-             function Cr(rr) {
-               return typeof RL[rr] === yL[5] ? RL[rr] = Kr(NL[rr]) : RL[rr]
+           }), [LU, vU, ZU]), jU = (0, qU.useMemo)((() => {
+             var UU;
+             return fV(null === nU || null === bU ? tU : null !== (UU = bU.allHeightsGrids[nU]) && void 0 !== UU ? UU : {
+               ...LU,
+               values: {}
+             }, LU)
+           }), [tU, bU, nU, LU]), SU = (0, qU.useMemo)((() => {
+             var UU;
+             if (null === nU || null === bU) return Uk(AU, BU);
+             return Uk(null !== (UU = bU.heatmapsByInterval[nU]) && void 0 !== UU ? UU : {
+               min: AU.min,
+               max: AU.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
+             }, BU)
+ ... (5 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24462-L24470` → after: `L7681-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7681-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7681-L7688) · [Before (L24462-L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24462-L24470)

```diff
-             pr = pr << yL[2] | tr[rr(101) + Cr(102)](Lr * yL[22] + sr)
-           }
-           return pr >>> yL[0]
-         })),
-         sr = (rr, Lr) => rr << Lr | rr >>> 32 - Lr,
-         Kr = (Lr, tr, pr, Kr, Cr) => {
-           rr(103) in BL && function() {
-             function rr(rr) {
-               return rr[yL[1]] * yL[21] + (rr[yL[0]] < yL[0] ? yL[20] | rr[yL[0]] : rr[yL[0]])
+           }), [gU, ZU, nU, LU]), XU = (0, qU.useMemo)((() => {
+             var UU;
+             return null === nU ? vU : null !== (UU = null === ZU || void 0 === ZU ? void 0 : ZU.heatmapsByInterval[nU]) && void 0 !== UU ? UU : {
+               min: vU.min,
+               max: vU.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
```

#### 330. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24472-L24482` → after: `L7690-L7698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7690-L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7690-L7698) · [Before (L24472-L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24472-L24482)

```diff
- 
-             function Lr(rr) {
-               switch (((rr & yL[20]) !== yL[0]) * yL[1] + (rr < yL[0]) * yL[18]) {
-                 case yL[0]:
-                   return [rr % yL[20], Math.trunc(rr / yL[21])];
-                 case yL[1]:
-                   return [rr % yL[20] - yL[20], Math.trunc(rr / yL[21]) + yL[1]];
-                 case yL[18]:
-                   return [((rr + yL[20]) % yL[20] + yL[20]) % yL[20], Math.round(rr / yL[21])];
-                 case yL[17]:
-                   return [rr % yL[20], Math.trunc(rr / yL[21])]
+           }), [vU, ZU, nU]), EU = (0, qU.useMemo)((() => dU ? function(UU, oU) {
+             const yU = {};
+             for (const [DU, VU] of Object.entries(UU.values)) {
+               const UU = Number(DU),
+                 kU = {};
+               for (const [yU, DU] of Object.entries(VU)) {
+                 var qU, RU;
+                 const VU = Number(yU);
+                 kU[VU] = yk(DU, null !== (qU = null === (RU = oU.values[UU]) || void 0 === RU ? void 0 : RU[VU]) && void 0 !== qU ? qU : 0)
```

#### 331. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24485-L24508` → after: `L7702-L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7702-L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7702-L7704) · [Before (L24485-L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24485-L24508)

```diff
-             let tr = rr([yL[18], yL[22]]),
-               pr = rr([yL[1], yL[18]]),
-               sr = tr + pr,
-               Kr = sr - pr,
-               Cr = Kr * yL[18],
-               br = Cr / yL[18];
-             aL(console.log(Lr(sr)), console.log(Lr(Kr)), console.log(Lr(Cr)), console.log(Lr(br)))
-           }(), aL(Lr[tr] += Lr[pr], Lr[Cr] = sr(Lr[Cr] ^ Lr[tr], yL[23]), Lr[Kr] += Lr[Cr], Lr[pr] = sr(Lr[pr] ^ Lr[Kr], yL[10]), Lr[tr] += Lr[pr], Lr[Cr] = sr(Lr[Cr] ^ Lr[tr], yL[2]), Lr[Kr] += Lr[Cr], Lr[pr] = sr(Lr[pr] ^ Lr[Kr], yL[9]))
-         };
-       kL = (rr, tr, sr, Cr) => {
-         function br(rr) {
-           return typeof RL[rr] === yL[5] ? RL[rr] = function(rr) {
-             var Lr, tr, pr, sr, Kr, Cr, br;
-             for (aL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = yL[0], Kr = yL[0], Cr = -yL[1]), br = yL[0]; br < tr; br++) {
-               var kr = 'vw{?.$:%7=]m>&YG5lMUS)4/^F`9jTyk[AIWRi+"bJKt#oZ}_2(OhBdX@gQe<6pu~q8!n*r;s0Lz|1NaHEC3xV,cfDP'.indexOf(Lr[br]);
-               if (kr !== -yL[1])
- ... (8 more removed lines; see GitHub link above)
+             return {
+               ...UU,
+               values: yU
```

#### 332. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24510-L24530` → after: `L7706-L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7706-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7706-L7719) · [Before (L24510-L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24510-L24530)

```diff
-             return Cr > -yL[1] && pr.push((sr | Cr << Kr) & yL[3]), qL(pr)
-           }(NL[rr]) : RL[rr]
-         }
-         const kr = new DataView(tr[br(yL[29])], tr[br(105) + br(106)], SL),
-           Sr = new Uint32Array(Lr);
-         aL(Sr[br(yL[24])](pr), Sr[br(yL[24])](rr, yL[22]), Sr[yL[15]] = kr[br(yL[26]) + br(yL[27])](yL[0], yL[25]), Sr[yL[16]] = kr[br(yL[26]) + br(yL[27])](yL[22], yL[25]), Sr[yL[28]] = kr[br(yL[26]) + br(yL[27])](yL[2], yL[25]));
-         const Rr = new Uint32Array(Lr),
-           Nr = new Uint8Array(Rr[br(yL[29])]);
-         for (let yr = yL[0], qr = sr; yr < Cr[br(110)]; yr += Lr * yL[22], qr++) {
-           function Br(rr) {
-             var Lr, tr, pr, sr, Kr, Cr, br;
-             for (aL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = yL[0], Kr = yL[0], Cr = -yL[1]), br = yL[0]; br < tr; br++) {
-               var kr = 'VwB]novKT_r*Ab?CSpa>HhcW4M:IR,gkF/O[dJ0Z}lU$ED@5s8u9e(jt%=`Q#y+<YPXqGm6L7fiN)";x2^{|.1&!~3z'.indexOf(Lr[br]);
-               if (kr !== -yL[1])
-                 if (Cr < yL[0]) Cr = kr;
-                 else {
- ... (5 more removed lines; see GitHub link above)
+           }(jU, uU) : jU), [dU, jU, uU]), WU = (0, qU.useMemo)((() => dU ? function(UU, oU) {
+             const yU = {};
+             let qU = 0;
+             for (const [kU, MU] of Object.entries(UU.frequencies)) {
+               const UU = Number(kU),
+                 ZU = yU[UU] = {};
+               for (const [yU, kU] of Object.entries(MU)) {
+                 const MU = Number(yU),
+                   nU = ZU[MU] = {};
+                 for (const [yU, ZU] of Object.entries(kU)) {
+                   var RU, DU, VU;
+                   const kU = Number(yU),
+                     TU = yk(ZU, null !== (RU = null === (DU = oU.frequencies[UU]) || void 0 === DU || null === (VU = DU[MU]) || void 0 === VU ? void 0 : VU[kU]) && void 0 !== RU ? RU : 0);
+                   nU[kU] = TU, qU = Math.max(qU, TU)
```

#### 333. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24533-L24534` → after: `L7723-L31688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R7723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L7723-L31688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L7723-L31688) · [Before (L24533-L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24533-L24534)

```diff
-             return Cr > -yL[1] && pr.push((sr | Cr << Kr) & yL[3]), qL(pr)
-           }
+             return {
+               ...UU,
+               frequencies: yU,
+               maxCount: qU
+             }
+           }(SU, XU) : SU), [dU, SU, XU]), cU = (0, qU.useMemo)((() => (0, dV.y)(hU ? (0, dV.A)(WU) : (0, dV.g)(EU))), [hU, WU, EU]), iU = (0, pq.A)(), fU = (0, qU.useMemo)((() => (0, dV.e)(gU)), [gU]), Uo = (0, qU.useMemo)((() => (0, dV.q)(vU)), [vU]), oo = hU ? SU.totalCount : ( … [truncated]
+             hasSchematic: null !== lU,
+             status: sU,
+             onUpload: rU,
+             pB: aU
+           }), qo = YU("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), Ro = hU ? YU("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+           return (0, QU.jsxs)("div", {
+             ref: iU.ref,
+             className: VU()("StudioHeatmapExpanded", {
+               StudioHeatmapExpandedFullscreen: iU.isFullscreen
+             }),
+ ... (23950 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24536-L24696` → after: `L31690-L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31690-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31690-L31693) · [Before (L24536-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24536-L24696)

```diff
-           function ar(rr) {
-             return typeof RL[rr] === yL[5] ? RL[rr] = Br(NL[rr]) : RL[rr]
-           }
-           aL(Sr[yL[10]] = qr, Rr[br(yL[24])](Sr));
-           for (let Zr = yL[0]; Zr < yL[30]; Zr++) aL(Kr(Rr, yL[0], yL[22], yL[2], yL[10]), Kr(Rr, yL[1], yL[31], yL[33], yL[15]), Kr(Rr, yL[18], yL[7], yL[30], yL[16]), Kr(Rr, yL[17], yL[9], yL[32], yL[28]), Kr(Rr, yL[0], yL[31], yL[30], yL[28]), Kr(Rr, yL[1], yL[7], yL[32], yL[1 … [truncated]
-           for (let vr = yL[0]; vr < Lr; vr++) Rr[vr] += Sr[vr];
-           const er = Math[ar(111)](Lr * yL[22], Cr[ar(112)] - yr);
-           for (let wr = yL[0]; wr < er; wr++) Cr[yr + wr] ^= Nr[wr]
-         }
-       }
-     })();
-     const vL = [1, 2, 0, "h", 80, "i", "g", "e", 6, 4, 8, 255, "length", "c", "d", "a", "undefined", void 0, "b", 89, 111, 63, "fromCodePoint", 7, 12, "push", 3, 201, 161, 91, 5, "f", 8191, 88, 13, 14, 36, !1, 192, 171, 212, 132, 9, 145, 222, 70, 137, 69, 104, 164, 52, 26, 127, 1 … [truncated]
- 
-     function wL(...rr) {
-       return rr[vL[12]] = vL[0], typeof Rt !== vL[16] && Rt ? (new Rt).decode(new Nt(rr[vL[2]])) : typeof yt !== vL[16] && yt ? yt.from(rr[vL[2]]).toString("utf-8") : et(rr[vL[2]])
-     }
- ... (145 more removed lines; see GitHub link above)
+                             function DU(UU) {
+                               return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const VU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${qU.source}`, "g");
```

#### 335. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24698-L24700` → after: `L31695-L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31695-L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31695-L31697) · [Before (L24698-L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24698-L24700)

```diff
-               function sr(...rr) {
-                 return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = tr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
-               }
+                             function kU(UU, oU) {
+                               return 2 === UU.length ? oU.replace(/^ (.*) $/, "$1") : oU
+                             }
```

#### 336. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24702-L24760` → after: `L31699-L31701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31699-L31701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31699-L31701) · [Before (L24702-L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24702-L24760)

```diff
-               function Kr(...rr) {
-                 rr[vL[12]] = vL[2]
-               }
-               throw sr(135) in jL && Kr(), new Error(sr(vL[43]) + sr(vL[72]) + sr(147) + sr(148) + rr[vL[2]])
-             }
-             return [vL[2], vL[0], vL[1], vL[26], vL[9], vL[30], vL[8], vL[23]].map(((...rr) => (rr[vL[12]] = vL[0], parseInt(Lr[function(...rr) {
-               return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = function(...rr) {
-                 for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = 'XN<}D)c`Ggx!vQ7@~asz.w9L>W&MyjC|l3m_2UhSk$u5ifYdR:1t?O]4KIF;P#T86=p%bAnH{rEq+^"[0oB(/*V,JZe', rr[vL[1]] = "" + (rr[vL[2]] || ""), rr[-vL[30]] = rr[vL[1]].length, rr[vL[9]] = [], rr[vL[7]] = vL[2], rr[vL[31]] = vL[2], rr[vL[ … [truncated]
-                   if (rr[-vL[65]] = rr[vL[0]].indexOf(rr[vL[1]][rr[vL[3]]]), rr[-vL[65]] !== -vL[0])
-                     if (rr[vL[66]] < vL[2]) rr[vL[66]] = rr[-vL[65]];
-                     else {
-                       gL(rr[vL[66]] += rr[-vL[65]] * vL[29], rr[vL[7]] |= rr[vL[66]] << rr[vL[31]], rr[vL[31]] += (rr[vL[66]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                       do {
-                         gL(rr[vL[9]].push(rr[vL[7]] & vL[11]), rr[vL[7]] >>= vL[10], rr[vL[31]] -= vL[10])
-                       } while (rr[vL[31]] > vL[23]);
-                       rr[vL[66]] = -vL[0]
- ... (43 more removed lines; see GitHub link above)
+                             function MU(UU) {
+                               return "" === UU.trim()
+                             }
```

#### 337. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24762-L24764` → after: `L31703-L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31703-L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31703-L31734) · [Before (L24762-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24762-L24764)

```diff
-               function pr(...rr) {
-                 return rr[vL[12]] = vL[1], kr(br(Nr(rr[vL[2]]), Nr(rr[vL[0]])))
-               }
+                             function ZU(UU) {
+                               const oU = [];
+                               for (const yU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) oU.length > 0 && oU[oU.length - 1].endsWith("\\") ? oU[oU.length - 1] += `|${yU}` : oU.push(yU);
+                               return oU.map((UU => UU.trim().replaceAll("\\|", "|")))
+                             }
+                             const nU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function TU(UU) {
+                               const oU = [],
+                                 yU = [{
+                                   indent: -1,
+                                   items: oU
+                                 }];
+                               let qU = null;
+                               for (const RU of UU) {
+                                 const UU = RU.match(nU);
+ ... (16 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24766-L24768` → after: `L31736-L31813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31736-L31813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31736-L31813) · [Before (L24766-L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24766-L24768)

```diff
-               function sr(...rr) {
-                 return rr[vL[12]] = vL[1], Sr(br(Nr(rr[vL[2]]), Nr(rr[vL[0]])))
-               }
+                             function hU(UU) {
+                               const oU = UU.replace(/\r\n/g, "\n").split("\n"),
+                                 yU = [];
+                               let qU = 0;
+                               for (; qU < oU.length;) {
+                                 const UU = oU[qU];
+                                 if (MU(UU)) {
+                                   qU++;
+                                   continue
+                                 }
+                                 const RU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (RU) {
+                                   const UU = [];
+                                   for (qU++; qU < oU.length && !/^\s*```\s*$/.test(oU[qU]);) UU.push(oU[qU]), qU++;
+                                   qU++, yU.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24770-L24772` → after: `L31815-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31815-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31815-L31856) · [Before (L24770-L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24770-L24772)

```diff
-               function Kr(...rr) {
-                 return rr[vL[12]] = vL[26], Rr(br(Nr(rr[vL[2]]), Nr(rr[vL[0]])), rr[vL[1]])
-               }
+                             function PU(UU) {
+                               let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const yU = hU(UU);
+                               let qU = "";
+                               const RU = [],
+                                 DU = [],
+                                 VU = new Map;
+                               for (const ZU of yU) {
+                                 if ("heading" === ZU.kind) {
+                                   var kU;
+                                   const UU = (null !== (kU = VU.get(ZU.anchor)) && void 0 !== kU ? kU : 0) + 1;
+                                   VU.set(ZU.anchor, UU), UU > 1 && (ZU.anchor = `${ZU.anchor}-${UU}`)
+                                 }
+                                 if ("heading" === ZU.kind && 1 === ZU.level && !qU) {
+                                   qU = ZU.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24774-L24776` → after: `L31858-L31866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31858-L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31858-L31866) · [Before (L24774-L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24774-L24776)

```diff
-               function Cr(...rr) {
-                 return rr[vL[12]] = vL[0], qr(gr(yr(rr[vL[2]]), rr[vL[2]].length * vL[10]))
-               }
+                             function pU(UU) {
+                               return [{
+                                 heading: null,
+                                 blocks: UU.intro
+                               }, ...UU.sections.map((UU => ({
+                                 heading: UU.heading,
+                                 blocks: UU.blocks
+                               })))]
+                             }
```

#### 341. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24778-L24784` → after: `L31868-L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31868-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31868-L31870) · [Before (L24778-L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24778-L24784)

```diff
-               function br(...Lr) {
-                 gL(Lr[vL[12]] = vL[1], Lr[vL[1]] = yr(Lr[vL[2]])), Lr[vL[1]].length > vL[77] && (Lr[vL[1]] = gr(Lr[vL[1]], Lr[vL[2]].length * vL[10]));
-                 var tr = Array(vL[77]),
-                   pr = Array(vL[77]);
-                 for (Lr[vL[18]] = vL[2]; Lr[vL[18]] < vL[77]; Lr[vL[18]]++) gL(tr[Lr[vL[18]]] = 909522486 ^ Lr[vL[1]][Lr[vL[18]]], pr[Lr[vL[18]]] = 1549556828 ^ Lr[vL[1]][Lr[vL[18]]]);
-                 return Lr[vL[13]] = gr(tr.concat(yr(Lr[vL[0]])), vL[79] + Lr[vL[0]].length * vL[10]), qr(gr(pr.concat(Lr[vL[13]]), xL(rr(160) + vL[78], vL[79], 256)))
-               }
+                             function mU(UU) {
+                               return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? mU(UU.blocks) : []))
+                             }
```

#### 342. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24786-L24811` → after: `L31872-L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31872-L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31872-L31903) · [Before (L24786-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24786-L24811)

```diff
-               function kr(...rr) {
-                 function tr(...rr) {
-                   for (gL(rr[vL[12]] = vL[0], rr[vL[15]] = '}JUIlW2+pA9Bq*Z|{fo%F0SQN]nuH^PEv"b!7.(Re#TdC,kj3r>/g_D$=LzmM6KYX);t@G1w4?`xOc&8<[i:asy5V~h', rr[vL[18]] = "" + (rr[vL[2]] || ""), rr[vL[80]] = rr[vL[18]].length, rr[vL[9]] = [], rr[vL[30]] = vL[2], rr[vL[39]] = vL[2], r … [truncated]
-                     if (rr[vL[5]] = rr[vL[15]].indexOf(rr[vL[18]][rr[vL[10]]]), rr[vL[5]] !== -vL[0])
-                       if (rr[vL[6]] < vL[2]) rr[vL[6]] = rr[vL[5]];
-                       else {
-                         gL(rr[vL[6]] += rr[vL[5]] * vL[29], rr[vL[30]] |= rr[vL[6]] << rr[vL[39]], rr[vL[39]] += (rr[vL[6]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                         do {
-                           gL(rr[vL[9]].push(rr[vL[30]] & vL[11]), rr[vL[30]] >>= vL[10], rr[vL[39]] -= vL[10])
-                         } while (rr[vL[39]] > vL[23]);
-                         rr[vL[6]] = -vL[0]
-                       } return rr[vL[6]] > -vL[0] && rr[vL[9]].push((rr[vL[30]] | rr[vL[6]] << rr[vL[39]]) & vL[11]), wL(rr[vL[9]])
-                 }
- 
-                 function pr(...rr) {
-                   return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = tr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
- ... (10 more removed lines; see GitHub link above)
+                             function CU(UU) {
+                               switch (UU.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return UU.text;
+                                 case "code":
+                                   return UU.code;
+                                 case "table":
+                                   return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                                 case "list": {
+                                   const oU = UU => UU.map((UU => `${UU.text} ${oU(UU.children)}`)).join(" ");
+                                   return oU(UU.items)
+                                 }
+                                 case "quote":
+                                   return UU.blocks.map(CU).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24813-L24839` → after: `L31905-L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31905-L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31905-L31907) · [Before (L24813-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24813-L24839)

```diff
-               function Sr(...rr) {
-                 function tr(...rr) {
-                   for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = 'jERDPpi!<U=I|mcs;4Zf@gx()*6y}Qk7J#C,n:OGtaNo?>${12[Lre5v"`3Y/lhVSbHMT&~AKW]BFuw.dq^+zX89_0%', rr[-vL[83]] = "" + (rr[vL[2]] || ""), rr[vL[26]] = rr[-vL[83]].length, rr[-vL[84]] = [], rr[-vL[56]] = vL[2], rr[-vL[85]] = vL[ … [truncated]
-                     if (rr[vL[42]] = rr[vL[0]].indexOf(rr[-vL[83]][rr[vL[10]]]), rr[vL[42]] !== -vL[0])
-                       if (rr[vL[52]] < vL[2]) rr[vL[52]] = rr[vL[42]];
-                       else {
-                         gL(rr[vL[52]] += rr[vL[42]] * vL[29], rr[-vL[56]] |= rr[vL[52]] << rr[-vL[85]], rr[-vL[85]] += (rr[vL[52]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                         do {
-                           gL(rr[-vL[84]].push(rr[-vL[56]] & vL[11]), rr[-vL[56]] >>= vL[10], rr[-vL[85]] -= vL[10])
-                         } while (rr[-vL[85]] > vL[23]);
-                         rr[vL[52]] = -vL[0]
-                       } return rr[vL[52]] > -vL[0] && rr[-vL[84]].push((rr[-vL[56]] | rr[vL[52]] << rr[-vL[85]]) & vL[11]), wL(rr[-vL[84]])
-                 }
- 
-                 function pr(...rr) {
-                   return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = tr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
- ... (11 more removed lines; see GitHub link above)
+                             function DU(UU) {
+                               return UU.slice(qU.length)
+                             }
```

#### 344. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24841-L24851` → after: `L31909-L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31909-L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31909-L31911) · [Before (L24841-L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24841-L24851)

```diff
-               function Rr(...rr) {
-                 var Lr, tr, pr, sr;
-                 for (gL(rr[vL[12]] = vL[1], rr[vL[88]] = rr[vL[0]].length, rr[-vL[85]] = Array()), rr[-vL[87]] = Array(Math.ceil(rr[vL[2]].length / vL[1])), Lr = vL[2]; Lr < rr[-vL[87]].length; Lr++) rr[-vL[87]][Lr] = rr[vL[2]].charCodeAt(Lr * vL[1]) << vL[10] | rr[vL[2]].charCod … [truncated]
-                 for (; rr[-vL[87]].length > vL[2];) {
-                   for (gL(sr = Array(), pr = vL[2]), Lr = vL[2]; Lr < rr[-vL[87]].length; Lr++) gL(pr = (pr << vL[77]) + rr[-vL[87]][Lr], tr = Math.floor(pr / rr[vL[88]]), pr -= tr * rr[vL[88]]), (sr.length > vL[2] || tr > vL[2]) && (sr[sr.length] = tr);
-                   gL(rr[-vL[85]][rr[-vL[85]].length] = pr, rr[-vL[87]] = sr)
-                 }
-                 for (rr[vL[89]] = "", Lr = rr[-vL[85]].length - vL[0]; Lr >= vL[2]; Lr--) rr[vL[89]] += rr[vL[0]].charAt(rr[-vL[85]][Lr]);
-                 for (rr[vL[7]] = Math.ceil(rr[vL[2]].length * vL[10] / (Math.log(rr[vL[0]].length) / Math.log(vL[1]))), Lr = rr[vL[89]].length; Lr < rr[vL[7]]; Lr++) rr[vL[89]] = rr[vL[0]][vL[2]] + rr[vL[89]];
-                 return rr[vL[89]]
-               }
+                             function VU(UU) {
+                               return UU.startsWith(RU("game-server-"))
+                             }
```

#### 345. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24853-L24857` → after: `L31913-L31941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31913-L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31913-L31941) · [Before (L24853-L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24853-L24857)

```diff
-               function Nr(...rr) {
-                 var Lr, tr;
-                 for (gL(rr[vL[12]] = vL[0], rr[vL[82]] = "", rr[vL[18]] = -vL[0]); ++rr[vL[18]] < rr[vL[2]].length;) gL(Lr = rr[vL[2]].charCodeAt(rr[vL[18]]), tr = rr[vL[18]] + vL[0] < rr[vL[2]].length ? rr[vL[2]].charCodeAt(rr[vL[18]] + vL[0]) : vL[2]), vL[107] <= Lr && Lr <= vL … [truncated]
-                 return rr[vL[82]]
-               }
+                             function kU(UU) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                             }
+                             const MU = "ipv6_unsupported"
+                           }, 7931: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => TU,
+                               g: () => RU,
+                               j: () => hU
+                             });
+                             var qU = yU(7938);
+ 
+                             function RU(UU, oU) {
+                               return UU && oU === qU.n.DEFAULT
+                             }
+                             const DU = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24859-L24863` → after: `L31943-L31972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31943-L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31943-L31972) · [Before (L24859-L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24859-L24863)

```diff
-               function yr(...rr) {
-                 for (gL(rr[vL[12]] = vL[0], rr[vL[15]] = Array(rr[vL[2]].length >> vL[1])), rr[vL[18]] = vL[2]; rr[vL[18]] < rr[vL[15]].length; rr[vL[18]]++) rr[vL[15]][rr[vL[18]]] = vL[2];
-                 for (rr[vL[18]] = vL[2]; rr[vL[18]] < rr[vL[2]].length * vL[10]; rr[vL[18]] += vL[10]) rr[vL[15]][rr[vL[18]] >> vL[30]] |= (rr[vL[2]].charCodeAt(rr[vL[18]] / vL[10]) & vL[11]) << vL[95] - rr[vL[18]] % vL[94];
-                 return rr[vL[15]]
-               }
+                             function hU(UU, oU, yU, qU) {
+                               let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               UU.tU = oU ? Math.min(UU.tU + VU / DU * RU, VU) : 0, 0 === yU ? UU.gU = 0 : qU ? UU.gU = RU : UU.gU += RU;
+                               const TU = Math.min(UU.gU, DU) / DU,
+                                 hU = (kU + TU * MU) * yU;
+                               return UU.yVelocity *= Math.pow(ZU, RU), Math.abs(UU.yVelocity) < nU && (UU.yVelocity = 0), hU
+                             }
+                           }, 6361: (UU, oU, yU) => {
+                             function qU(UU) {
+                               return {
+                                 notAfter: UU
+                               }
+                             }
+                             yU.d(oU, {
+                               d: () => MU,
+                               g: () => ZU,
+ ... (14 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24865-L24868` → after: `L31974-L31976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31974-L31976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31974-L31976) · [Before (L24865-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24865-L24868)

```diff
-               function qr(...rr) {
-                 for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = ""), rr[vL[1]] = vL[2]; rr[vL[1]] < rr[vL[2]].length * vL[94]; rr[vL[1]] += vL[10]) rr[vL[0]] += String.fromCharCode(rr[vL[2]][rr[vL[1]] >> vL[30]] >>> vL[95] - rr[vL[1]] % vL[94] & vL[11]);
-                 return rr[vL[0]]
-               }
+                             function kU(UU) {
+                               return oU => !UU.test(oU.input.slice(0, oU.index))
+                             }
```

#### 348. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24870-L24872` → after: `L31978-L31980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31978-L31980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31978-L31980) · [Before (L24870-L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24870-L24872)

```diff
-               function Br(...rr) {
-                 return rr[vL[12]] = vL[1], rr[vL[2]] >>> rr[vL[0]] | rr[vL[2]] << vL[94] - rr[vL[0]]
-               }
+                             function MU(UU, oU) {
+                               return UU.index > 0 && new RegExp(`[${oU}]`).test(UU.input[UU.index - 1])
+                             }
```

#### 349. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24874-L24876` → after: `L31982-L32014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31982-L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L31982-L32014) · [Before (L24874-L24876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24874-L24876)

```diff
-               function ar(...rr) {
-                 return rr[vL[12]] = vL[1], rr[vL[2]] >>> rr[vL[0]]
-               }
+                             function ZU(UU, oU, yU) {
+                               return function(UU) {
+                                 return void 0 !== UU && "function" !== typeof UU
+                               }(yU) ? function(UU, oU, yU) {
+                                 const qU = oU.flags.replace(/[gy]/g, ""),
+                                   RU = new RegExp(`[^${yU}](?:${oU.source})`, `${qU}g`),
+                                   DU = [],
+                                   VU = yU => {
+                                     const qU = yU.index + yU[0].length;
+                                     return ("" === yU[0] ? hU(UU, oU, qU) : qU) - 1
+                                   },
+                                   kU = new RegExp(`(?:${oU.source})`, `${qU}y`).exec(UU);
+                                 if (kU) {
+                                   if (DU.push(kU), !oU.global) return DU;
+                                   RU.lastIndex = VU(kU)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24878-L24880` → after: `L32016-L32021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32016-L32021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32016-L32021) · [Before (L24878-L24880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24878-L24880)

```diff
-               function er(...rr) {
-                 return rr[vL[12]] = vL[26], rr[vL[2]] & rr[vL[0]] ^ ~rr[vL[2]] & rr[vL[1]]
-               }
+                             function nU(UU, oU, yU, qU) {
+                               let RU = "",
+                                 DU = 0;
+                               for (const VU of ZU(UU, oU, yU)) RU += UU.slice(DU, VU.index) + qU(VU), DU = VU.index + VU[0].length;
+                               return RU + UU.slice(DU)
+                             }
```

#### 351. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24882-L24884` → after: `L32023-L32028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32023-L32028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32023-L32028) · [Before (L24882-L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24882-L24884)

```diff
-               function Zr(...rr) {
-                 return rr[vL[12]] = vL[26], rr[vL[2]] & rr[vL[0]] ^ rr[vL[2]] & rr[vL[1]] ^ rr[vL[0]] & rr[vL[1]]
-               }
+                             function TU(UU, oU, yU) {
+                               const qU = [];
+                               let RU = 0;
+                               for (const DU of ZU(UU, oU, yU)) qU.push(UU.slice(RU, DU.index)), RU = DU.index + DU[0].length;
+                               return [...qU, UU.slice(RU)]
+                             }
```

#### 352. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24886-L24888` → after: `L32030-L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32030-L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32030-L32050) · [Before (L24886-L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24886-L24888)

```diff
-               function vr(...rr) {
-                 return rr[vL[12]] = vL[0], Br(rr[vL[2]], vL[1]) ^ Br(rr[vL[2]], vL[34]) ^ Br(rr[vL[2]], 22)
-               }
+                             function hU(UU, oU, yU) {
+                               var qU;
+                               return yU + (oU.unicode && (null !== (qU = UU.codePointAt(yU)) && void 0 !== qU ? qU : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 7996: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               e: () => qU,
+                               i: () => DU,
+                               m: () => RU,
+                               o: () => VU,
+                               r: () => MU,
+                               u: () => kU
+                             });
+                             const qU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               RU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               DU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24890-L24892` → after: `L32052-L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32052-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32052-L32075) · [Before (L24890-L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24890-L24892)

```diff
-               function wr(...rr) {
-                 return rr[vL[12]] = vL[0], Br(rr[vL[2]], vL[8]) ^ Br(rr[vL[2]], 11) ^ Br(rr[vL[2]], 25)
-               }
+                             function MU(UU, oU) {
+                               return kU(oU) > kU(UU) ? oU : UU
+                             }
+                           }, 8011: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => qU,
+                               f: () => DU,
+                               g: () => kU,
+                               j: () => ZU
+                             });
+                             const qU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                                 length: 10
+                               }, ((UU, oU) => `Digit${oU}`)), ...Array.from({
+                                 length: 12
+                               }, ((UU, oU) => `F${oU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24894-L24896` → after: `L32077-L32080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32077-L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32077-L32080) · [Before (L24894-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24894-L24896)

```diff
-               function xr(...rr) {
-                 return rr[vL[12]] = vL[0], Br(rr[vL[2]], vL[23]) ^ Br(rr[vL[2]], vL[92]) ^ ar(rr[vL[2]], vL[26])
-               }
+                             function kU(UU) {
+                               return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : VU.has(UU) ? "symbol" : null
+                             }
+                             const MU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 355. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24898-L24900` → after: `L32082-L32177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32082-L32177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32082-L32177) · [Before (L24898-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24898-L24900)

```diff
-               function jr(...rr) {
-                 return rr[vL[12]] = vL[0], Br(rr[vL[2]], 17) ^ Br(rr[vL[2]], vL[97]) ^ ar(rr[vL[2]], vL[96])
-               }
+                             function ZU(UU) {
+                               return 1 << MU.indexOf(UU)
+                             }
+                           }, 6555: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => RU,
+                               e: () => qU,
+                               g: () => DU
+                             });
+                             const qU = "/index/studio/replay-segment-urls",
+                               RU = 20,
+                               DU = 50
+                           }, 8005: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               e: () => JU,
+                               h: () => GU
+ ... (80 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24902-L24909` → after: `L32179-L32348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32179-L32348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32179-L32348) · [Before (L24902-L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24902-L24909)

```diff
-               function gr(...rr) {
-                 var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr;
-                 for (gL(rr[vL[12]] = vL[1], rr[vL[15]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), rr[vL[26]] = new Array(vL[98])), gL(rr[vL[2]][rr[vL[0]] >> vL[30]] |= vL[53] << vL[95] - rr[vL[0]] % vL[94], rr[vL … [truncated]
-                   for (gL(tr = rr[vL[15]][vL[2]], pr = rr[vL[15]][vL[0]], sr = rr[vL[15]][vL[1]], Kr = rr[vL[15]][vL[26]], Cr = rr[vL[15]][vL[9]], br = rr[vL[15]][vL[30]], kr = rr[vL[15]][vL[8]], Sr = rr[vL[15]][vL[23]]), Nr = vL[2]; Nr < vL[98]; Nr++) gL(Nr < vL[77] ? rr[vL[26]] … [truncated]
-                   gL(rr[vL[15]][vL[2]] = cr(tr, rr[vL[15]][vL[2]]), rr[vL[15]][vL[0]] = cr(pr, rr[vL[15]][vL[0]]), rr[vL[15]][vL[1]] = cr(sr, rr[vL[15]][vL[1]]), rr[vL[15]][vL[26]] = cr(Kr, rr[vL[15]][vL[26]]), rr[vL[15]][vL[9]] = cr(Cr, rr[vL[15]][vL[9]]), rr[vL[15]][vL[30]] = c … [truncated]
-                 }
-                 return rr[vL[15]]
-               }
+                             function GU(UU) {
+                               const oU = new DataView(UU),
+                                 yU = UU.byteLength < kU ? 0 : oU.getUint8(4);
+                               if (yU < VU || yU > DU || oU.getUint32(0, !0) !== RU) throw new Error(`Not a version ${VU}-${DU} replay telemetry chunk`);
+                               const OU = oU.getFloat64(5, !0),
+                                 JU = {
+                                   baseEpochMs: OU,
+                                   inputRecorded: yU >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 GU = UU => OU + oU.getUint32(UU, !0) / sU;
+                               let YU = kU;
+ ... (154 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24911-L24958` → after: `L32350-L32367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32350-L32367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32350-L32367) · [Before (L24911-L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24911-L24958)

```diff
-               function cr(...rr) {
-                 return gL(rr[vL[12]] = vL[1], rr[vL[1]] = (rr[vL[2]] & vL[99]) + (rr[vL[0]] & vL[99]), rr[vL[26]] = (rr[vL[2]] >> vL[77]) + (rr[vL[0]] >> vL[77]) + (rr[vL[1]] >> vL[77])), rr[vL[26]] << vL[77] | rr[vL[1]] & vL[99]
-               }
-               return gL(Lr[vL[12]] = vL[2], Lr[vL[81]] = vL[2], Lr[vL[0]] = ""), Lr[vL[14]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007 … [truncated]
-                 hex: tr,
-                 b64: sr,
-                 any: Kr,
-                 hex_hmac: pr,
-                 b64_hmac: sr,
-                 any_hmac: Kr
-               }
-             }(), console.log(Lr[vL[51]]))
-           }();
-           const pr = crypto[tr(172) + tr(173) + tr(174)](new Uint8Array(SL)),
-             Kr = sL[vL[7]][tr(vL[101]) + tr(176)](Lr[vL[0]], {
-               [tr(177)]: vL[0]
- ... (32 more removed lines; see GitHub link above)
+                             function VU(UU) {
+                               const oU = [],
+                                 yU = [];
+                               for (const [RU, DU] of Object.entries(UU.values))
+                                 for (const [UU, qU] of Object.entries(DU)) qU > 0 && (oU.push(Number(RU), Number(UU)), yU.push(qU));
+                               const qU = DU(oU, yU, 2);
+                               return null === qU ? {
+                                 minX: UU.minX,
+                                 maxX: UU.maxX,
+                                 minZ: UU.minZ,
+                                 maxZ: UU.maxZ
+                               } : {
+                                 minX: qU.min[0],
+                                 maxX: qU.max[0],
+                                 minZ: qU.min[1],
+                                 maxZ: qU.max[1]
+ ... (2 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24960-L24968` → after: `L32369-L32383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32369-L32383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32369-L32383) · [Before (L24960-L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24960-L24968)

```diff
-               function pr(...rr) {
-                 return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = tr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
-               }
-               rr[vL[12]] = vL[2],
-                 function(...rr) {
-                   function tr(...rr) {
-                     for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = [], rr[vL[70]] = vL[2], rr[vL[13]] = rr[vL[2]].length, rr[-vL[106]] = vL[17], rr[vL[7]] = vL[17]); rr[vL[70]] < rr[vL[13]];) gL(rr[-vL[106]] = rr[vL[2]].charCodeAt(rr[vL[70]]++), rr[-vL[106]] >= vL[107] && rr[-vL[106]] < … [truncated]
-                     return rr[vL[0]]
-                   }
+                             function kU(UU) {
+                               const oU = [],
+                                 yU = [];
+                               for (const [RU, DU] of Object.entries(UU.frequencies))
+                                 for (const [UU, qU] of Object.entries(DU))
+                                   for (const [DU, VU] of Object.entries(qU)) VU > 0 && (oU.push(Number(RU), Number(UU), Number(DU)), yU.push(VU));
+                               const qU = DU(oU, yU, 3);
+                               return null === qU ? {
+                                 min: UU.min,
+                                 max: UU.max
+                               } : {
+                                 min: qU.min,
+                                 max: qU.max
+                               }
+                             }
```

#### 359. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24970-L24973` → after: `L32385-L32390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32385-L32390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32385-L32390) · [Before (L24970-L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24970-L24973)

```diff
-                   function pr(...Lr) {
-                     for (gL(Lr[vL[12]] = vL[0], Lr[vL[0]] = Lr[vL[2]].length, Lr[vL[18]] = -vL[0], Lr[vL[13]] = vL[17], Lr[vL[9]] = ""); ++Lr[vL[18]] < Lr[vL[0]];) Lr[vL[13]] = Lr[vL[2]][Lr[vL[18]]], Lr[vL[13]] > vL[99] && gL(Lr[vL[13]] -= vL[110], Lr[vL[9]] += rr[vL[0]](Lr[vL[13 … [truncated]
-                     return Lr[vL[9]]
-                   }
+                             function MU(UU) {
+                               const oU = Math.pow(10, Math.floor(Math.log10(Math.max(1, UU)))),
+                                 yU = [1, 2, 5, 10].find((yU => yU * oU >= UU));
+                               return Math.max(1, yU * oU)
+                             }
+                             const ZU = .05;
```

#### 360. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24975-L24988` → after: `L32392-L32396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32392-L32396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32392-L32396) · [Before (L24975-L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24975-L24988)

```diff
-                   function sr(...rr) {
-                     if (rr[vL[12]] = vL[0], rr[vL[2]] >= vL[107] && rr[vL[2]] <= vL[111]) {
-                       function Lr(...rr) {
-                         for (gL(rr[vL[12]] = vL[0], rr[vL[33]] = ';<=z>].u`dl:3v%pABh[J&CND!wcs#EF58WkQS0V(GH/aPf^@6irRYZ_Ox2bI}~eog7"L$+m{jqK,94yn|?MU1)TtX*', rr[-vL[112]] = "" + (rr[vL[2]] || ""), rr[vL[26]] = rr[-vL[112]].length, rr[vL[14]] = [], rr[vL[30]] = vL[2], rr[vL[31]] … [truncated]
-                           if (rr[-vL[43]] = rr[vL[33]].indexOf(rr[-vL[112]][rr[-vL[113]]]), rr[-vL[43]] !== -vL[0])
-                             if (rr[vL[114]] < vL[2]) rr[vL[114]] = rr[-vL[43]];
-                             else {
-                               gL(rr[vL[114]] += rr[-vL[43]] * vL[29], rr[vL[30]] |= rr[vL[114]] << rr[vL[31]], rr[vL[31]] += (rr[vL[114]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                               do {
-                                 gL(rr[vL[14]].push(rr[vL[30]] & vL[11]), rr[vL[30]] >>= vL[10], rr[vL[31]] -= vL[10])
-                               } while (rr[vL[31]] > vL[23]);
-                               rr[vL[114]] = -vL[0]
-                             } return rr[vL[114]] > -vL[0] && rr[vL[14]].push((rr[vL[30]] | rr[vL[114]] << rr[vL[31]]) & vL[11]), wL(rr[vL[14]])
-                       }
+                             function nU(UU, oU) {
+                               const yU = UU.length - oU,
+                                 qU = oU + Math.floor(yU / 2);
+                               return yU % 2 === 1 ? UU[qU] : (UU[qU - 1] + UU[qU]) / 2
+                             }
```

#### 361. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24990-L24995` → after: `L32398-L32406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32398-L32406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32398-L32406) · [Before (L24990-L24995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24990-L24995)

```diff
-                       function tr(rr) {
-                         return typeof eL[rr] === vL[16] ? eL[rr] = Lr(ZL[rr]) : eL[rr]
-                       }
-                       throw Error(tr(181) + tr(vL[80]) + tr(183) + rr[vL[2]].toString(vL[77]).toUpperCase() + (tr(184) + tr(vL[76]) + tr(186) + tr(187)))
-                     }
-                   }
+                             function TU(UU, oU) {
+                               let yU = 0,
+                                 qU = UU.length;
+                               for (; yU < qU;) {
+                                 const RU = yU + qU >> 1;
+                                 UU[RU] < oU ? yU = RU + 1 : qU = RU
+                               }
+                               return yU
+                             }
```

#### 362. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24997-L24999` → after: `L32408-L32428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32408-L32428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32408-L32428) · [Before (L24997-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L24997-L24999)

```diff
-                   function Kr(...Lr) {
-                     return Lr[vL[12]] = vL[1], rr[vL[0]](Lr[vL[2]] >> Lr[vL[0]] & vL[21] | vL[53])
-                   }
+                             function hU(UU) {
+                               const oU = Float64Array.from(UU).filter((UU => UU > 0));
+                               if (0 === oU.length) return {
+                                 max: 0,
+                                 median: 0,
+                                 hiddenBelow: 0
+                               };
+                               oU.sort();
+                               let yU = 0,
+                                 qU = nU(oU, yU);
+                               for (;;) {
+                                 const UU = TU(oU, qU * ZU);
+                                 if (UU === yU) break;
+                                 yU = UU, qU = nU(oU, yU)
+                               }
+                               return {
+ ... (5 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25001-L25003` → after: `L32430-L32453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32430-L32453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32430-L32453) · [Before (L25001-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25001-L25003)

```diff
-                   function Cr(...Lr) {
-                     return Lr[vL[12]] = vL[0], (4294967168 & Lr[vL[2]]) == vL[2] ? rr[vL[0]](Lr[vL[2]]) : (Lr[vL[15]] = "", (4294965248 & Lr[vL[2]]) == vL[2] ? Lr[vL[15]] = rr[vL[0]](Lr[vL[2]] >> vL[8] & vL[91] | vL[38]) : (4294901760 & Lr[vL[2]]) == vL[2] ? gL(sr(Lr[vL[2]]), Lr[ … [truncated]
-                   }
+                             function PU(UU, oU) {
+                               return oU.max <= 0 || UU <= 0 ? 0 : Math.sqrt(Math.min(1, UU / oU.max))
+                             }
+                             const pU = [
+                                 [60, 15, 100],
+                                 [130, 30, 160],
+                                 [215, 45, 100],
+                                 [250, 130, 25],
+                                 [255, 215, 0]
+                               ],
+                               mU = [200, 228, 248],
+                               CU = `rgb(${mU.join(", ")})`;
+ 
+                             function wU(UU) {
+                               const oU = Math.max(0, Math.min(1, UU)) * (pU.length - 1),
+                                 yU = Math.min(pU.length - 2, Math.floor(oU)),
+ ... (8 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25005-L25008` → after: `L32455-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32455-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32455-L32457) · [Before (L25005-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25005-L25008)

```diff
-                   function br(...rr) {
-                     for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = tr(rr[vL[2]]), rr[vL[1]] = rr[vL[0]].length, rr[vL[13]] = -vL[0], rr[-vL[117]] = vL[17], rr[vL[30]] = ""); ++rr[vL[13]] < rr[vL[1]];) gL(rr[-vL[117]] = rr[vL[0]][rr[vL[13]]], rr[vL[30]] += Cr(rr[-vL[117]]));
-                     return rr[vL[30]]
-                   }
+                             function lU(UU) {
+                               return Object.values(UU.values).flatMap((UU => Object.values(UU)))
+                             }
```

#### 365. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25010-L25022` → after: `L32459-L32461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32459-L32461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32459-L32461) · [Before (L25010-L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25010-L25022)

```diff
-                   function kr(...Lr) {
-                     function tr(...rr) {
-                       for (gL(rr[vL[12]] = vL[0], rr[vL[15]] = ')8:@<w.qeK`lE?uQZcF75S~LA3_jkmfa/;Px|O>}g^2p[(&ty$9rz]YG6U=NhW0n{+MX,osR4#%v1Id!bDiH"V*JBTC', rr[-vL[118]] = "" + (rr[vL[2]] || ""), rr[vL[13]] = rr[-vL[118]].length, rr[-vL[120]] = [], rr[vL[30]] = vL[2], rr[-vL[119 … [truncated]
-                         if (rr[vL[42]] = rr[vL[15]].indexOf(rr[-vL[118]][rr[vL[3]]]), rr[vL[42]] !== -vL[0])
-                           if (rr[vL[6]] < vL[2]) rr[vL[6]] = rr[vL[42]];
-                           else {
-                             gL(rr[vL[6]] += rr[vL[42]] * vL[29], rr[vL[30]] |= rr[vL[6]] << rr[-vL[119]], rr[-vL[119]] += (rr[vL[6]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                             do {
-                               gL(rr[-vL[120]].push(rr[vL[30]] & vL[11]), rr[vL[30]] >>= vL[10], rr[-vL[119]] -= vL[10])
-                             } while (rr[-vL[119]] > vL[23]);
-                             rr[vL[6]] = -vL[0]
-                           } return rr[vL[6]] > -vL[0] && rr[-vL[120]].push((rr[vL[30]] | rr[vL[6]] << rr[-vL[119]]) & vL[11]), wL(rr[-vL[120]])
-                     }
+                             function sU(UU) {
+                               return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                             }
```

#### 366. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25024-L25039` → after: `L32463-L32471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32463-L32471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32463-L32471) · [Before (L25024-L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25024-L25039)

```diff
-                     function pr(...rr) {
-                       return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = tr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
-                     }
-                     if (Lr[vL[12]] = vL[2], rr[vL[1]] >= rr[vL[26]]) {
-                       function sr(...rr) {
-                         for (gL(rr[vL[12]] = vL[0], rr[vL[0]] = 'f2Jv6Lz3U@M[r/agj(.mi}DTFnSNByqI=;!p7c9el~"O5*`Q%+{Y1bt&_,#hukCA]s<>x^wRo0HWE)KG:4VZP8d|$?X', rr[vL[18]] = "" + (rr[vL[2]] || ""), rr[vL[13]] = rr[vL[18]].length, rr[vL[14]] = [], rr[-vL[93]] = vL[2], rr[vL[8]] = vL … [truncated]
-                           if (rr[vL[5]] = rr[vL[0]].indexOf(rr[vL[18]][rr[-vL[121]]]), rr[vL[5]] !== -vL[0])
-                             if (rr[-vL[68]] < vL[2]) rr[-vL[68]] = rr[vL[5]];
-                             else {
-                               gL(rr[-vL[68]] += rr[vL[5]] * vL[29], rr[-vL[93]] |= rr[-vL[68]] << rr[vL[8]], rr[vL[8]] += (rr[-vL[68]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
-                               do {
-                                 gL(rr[vL[14]].push(rr[-vL[93]] & vL[11]), rr[-vL[93]] >>= vL[10], rr[vL[8]] -= vL[10])
-                               } while (rr[vL[8]] > vL[23]);
-                               rr[-vL[68]] = -vL[0]
-                             } return rr[-vL[68]] > -vL[0] && rr[vL[14]].push((rr[-vL[93]] | rr[-vL[68]] << rr[vL[8]]) & vL[11]), wL(rr[vL[14]])
-                       }
+                             function rU(UU, oU, yU) {
+                               if (UU <= 0 || UU < oU.hiddenBelow) return 0;
+                               if (yU <= 0) return 1;
+                               const qU = Math.min(1, PU(UU, oU) / yU),
+                                 RU = qU * qU;
+                               return RU < eU ? 0 : RU
+                             }
+                             const aU = [62, 82, 106],
+                               OU = [.16, .55];
```

#### 367. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25041-L25062` → after: `L32473-L32490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32473-L32490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32473-L32490) · [Before (L25041-L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25041-L25062)

```diff
-                       function Kr(...rr) {
-                         return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = sr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
-                       }
-                       throw Error(Kr(188))
-                     }
-                     if (gL(Lr[-vL[59]] = rr[-vL[126]][rr[vL[1]]] & vL[11], rr[vL[1]]++), (Lr[-vL[59]] & vL[38]) == vL[53]) return Lr[-vL[59]] & vL[21];
-                     throw Error(pr(189))
-                   }
- 
-                   function Sr(...tr) {
-                     function pr(...rr) {
-                       for (gL(rr[vL[12]] = vL[0], rr[vL[15]] = '=YNtFCEs"2+[>Pz]<3j0l@9b:o&.(~u5*O8HgWpi)1X/,d%m{yvRn7;qMZwfaV4_e`S6!h?UkQA#c|KG$}xLBIDrTJ^', rr[vL[122]] = "" + (rr[vL[2]] || ""), rr[vL[13]] = rr[vL[122]].length, rr[-vL[35]] = [], rr[vL[30]] = vL[2], rr[-vL[60]] = … [truncated]
-                         if (rr[vL[125]] = rr[vL[15]].indexOf(rr[vL[122]][rr[-vL[124]]]), rr[vL[125]] !== -vL[0])
-                           if (rr[-vL[123]] < vL[2]) rr[-vL[123]] = rr[vL[125]];
-                           else {
-                             gL(rr[-vL[123]] += rr[vL[125]] * vL[29], rr[vL[30]] |= rr[-vL[123]] << rr[-vL[60]], rr[-vL[60]] += (rr[-vL[123]] & vL[32]) > vL[33] ? vL[34] : vL[35]);
- ... (6 more removed lines; see GitHub link above)
+                             function JU(UU, oU) {
+                               if (UU <= 0 || UU < oU.hiddenBelow) return 0;
+                               const [yU, qU] = OU;
+                               return yU + (qU - yU) * PU(UU, oU)
+                             }
+                             const GU = 5;
+ 
+                             function YU() {
+                               const [UU, oU] = OU;
+                               return `linear-gradient(to right, ${Array.from({length:GU},((yU,qU)=>{var RU;return`
+                               rgb($ {
+                                 (RU = UU + (oU - UU) * qU / (GU - 1), [0, 1, 2].map((UU => Math.round(mU[UU] + (aU[UU] - mU[UU]) * RU)))).join(", ")
+                               }) $ {
+                                 qU / GU * 100
+                               } % $ {
+                                 (qU + 1) / GU * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25064-L25108` → after: `L32492-L32522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32492-L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32492-L32522) · [Before (L25064-L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25064-L25108)

```diff
-                     function Kr(...rr) {
-                       return rr[vL[12]] = vL[0], typeof eL[rr[vL[2]]] === vL[16] ? eL[rr[vL[2]]] = pr(ZL[rr[vL[2]]]) : eL[rr[vL[2]]]
-                     }
-                     if (tr[vL[12]] = vL[2], gL(tr[vL[88]] = vL[17], tr[vL[0]] = vL[17], tr[vL[13]] = vL[17], tr[vL[14]] = vL[17], tr[vL[127]] = vL[17]), rr[vL[1]] > rr[vL[26]]) throw Error(Lr(190));
-                     if (rr[vL[1]] == rr[vL[26]]) return vL[37];
-                     if (gL(tr[vL[88]] = rr[-vL[126]][rr[vL[1]]] & vL[11], rr[vL[1]]++), (tr[vL[88]] & vL[53]) == vL[2]) return tr[vL[88]];
-                     if ((tr[vL[88]] & vL[115]) == vL[38]) {
-                       if (gL(tr[vL[0]] = kr(), tr[vL[127]] = (tr[vL[88]] & vL[91]) << vL[8] | tr[vL[0]]), tr[vL[127]] >= vL[53]) return tr[vL[127]];
-                       throw Error(Lr(vL[125]))
-                     }
-                     if ((tr[vL[88]] & vL[116]) == vL[115]) {
-                       if (gL(tr[vL[0]] = kr(), tr[vL[13]] = kr(), tr[vL[127]] = (tr[vL[88]] & vL[82]) << vL[24] | tr[vL[0]] << vL[8] | tr[vL[13]]), tr[vL[127]] >= 2048) return sr(tr[vL[127]]), tr[vL[127]];
-                       throw Error(Lr(vL[125]))
-                     }
-                     if ((tr[vL[88]] & vL[55]) == vL[116] && (gL(tr[vL[0]] = kr(), tr[vL[13]] = kr(), tr[vL[14]] = kr(), tr[vL[127]] = (tr[vL[88]] & vL[23]) << vL[92] | tr[vL[0]] << vL[24] | tr[vL[13]] << vL[8] | tr[vL[14]]), tr[vL[127]] >= vL[110] && tr[vL[127]] <= 1114111)) retu … [truncated]
-                     throw Error(Kr(vL[38]))
- ... (29 more removed lines; see GitHub link above)
+                             function QU() {
+                               return `linear-gradient(to right, ${pU.map(((UU,oU)=>`rgb(${UU[0]}, ${UU[1]}, ${UU[2]}) ${oU/(pU.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 6559: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               B: () => CU,
+                               D: () => mU,
+                               F: () => kU,
+                               J: () => AU,
+                               M: () => nU,
+                               O: () => MU,
+                               S: () => lU,
+                               T: () => VU,
+                               c: () => ZU,
+                               g: () => rU,
+                               j: () => OU,
+ ... (15 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25110-L25244` → after: `L32524-L32540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32524-L32540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32524-L32540) · [Before (L25110-L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25110-L25244)

```diff
-               function pr(...rr) {
-                 if (rr[vL[12]] = vL[0], !rr[vL[2]]) return -vL[0];
-                 const Lr = pr(rr[vL[2]].left),
-                   tr = pr(rr[vL[2]].right),
-                   sr = Math.abs(Lr - tr);
-                 if (Lr === 1 / 0 || tr === 1 / 0 || sr > vL[0]) return 1 / 0;
-                 return Math.max(Lr, tr) + vL[0]
-               }
-               rr[vL[12]] = vL[2], window[Lr(vL[127]) + tr(199) + tr(200) + "_"] = {
-                 buildCharacterMap: function(...rr) {
-                   rr[vL[12]] = vL[0];
-                   const Lr = {};
-                   for (let tr of rr[vL[2]].replace(/[^w]/g, "").toLowerCase()) Lr[tr] = Lr[tr] + vL[0] || vL[0];
-                   return Lr
-                 },
-                 isAnagrams: function(...rr) {
- ... (119 more removed lines; see GitHub link above)
+                             function VU(UU) {
+                               const oU = UU.plays.data.length,
+                                 yU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                               return UU.plays.data.map(((qU, VU) => {
+                                 const kU = UU.totalDurationMs.data[VU],
+                                   MU = UU.playtimeSamples.data[VU];
+                                 return {
+                                   dateMs: yU - (oU - 1 - VU) * RU,
+                                   plays: qU,
+                                   uniquePlayers: UU.uniquePlayers.data[VU],
+                                   avgSessionMs: DU(kU, MU),
+                                   totalDurationMs: kU,
+                                   playtimeSamples: MU,
+                                   sessionsPerPlayer: UU.sessionsPerPlayer.data[VU]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25246-L25264` → after: `L32542-L32544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32542-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32542-L32544) · [Before (L25246-L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25246-L25264)

```diff
-         function Sr(rr) {
-           return typeof fL[rr] === HL[19] ? fL[rr] = kr(uL[rr]) : fL[rr]
-         }
-         return {
-           [Sr(106) + Sr(107)]: HL[36],
-           [HL[48]]: pr
-         }
-       }
-       const sr = tr[Lr(108)](HL[38]),
-         Cr = KL(pr) ? bL(pr, sr) : sr,
-         br = Kr[HL[39]][Lr(HL[43])](Cr[Lr(HL[44])], Cr[Lr(HL[45]) + Lr(HL[46])], Cr[Lr(HL[40]) + Lr(HL[41])]);
-       return {
-         [Lr(109) + Lr(110)]: HL[47],
-         [HL[48]]: pr,
-         [Lr(111) + Lr(112)]: br
-       }
- ... (3 more removed lines; see GitHub link above)
+                             function kU(UU, oU) {
+                               return UU.slice(Math.max(0, UU.length - oU))
+                             }
```

#### 371. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25266-L25268` → after: `L32546-L32551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32546-L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32546-L32551) · [Before (L25266-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25266-L25268)

```diff
-     function DL(rr) {
-       return Kr.BN.from(Uint8Array.from(rr))
-     }
+                             function MU(UU, oU) {
+                               return UU.map((UU => ({
+                                 dateMs: UU.dateMs,
+                                 value: UU[oU]
+                               })))
+                             }
```

#### 372. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25270-L25272` → after: `L32553-L32559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32553-L32559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32553-L32559) · [Before (L25270-L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25270-L25272)

```diff
-     function TL(rr) {
-       return Array.from(rr)
-     }
+                             function ZU(UU, oU) {
+                               const yU = oU.bucketMinutes * qU,
+                                 RU = oU.ccuEndBucketMs - (UU - 1) * yU;
+                               return Array.from({
+                                 length: UU
+                               }, ((UU, oU) => RU + oU * yU))
+                             }
```

#### 373. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25274-L25504` → after: `L32561-L32587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32561-L32587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32561-L32587) · [Before (L25274-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25274-L25504)

```diff
-     function JL(rr, Lr) {
-       return {
-         [rr]: {
-           x: Lr
-         }
-       }
-     }
- 
-     function WL(rr) {
-       if (null === rr || "object" !== typeof rr || Array.isArray(rr)) return rr;
-       const Lr = Object.keys(rr);
-       if (1 !== Lr.length) return rr;
-       const tr = rr[Lr[0]];
-       return null !== tr && "object" === typeof tr && !Array.isArray(tr) && "x" in tr ? tr.x : rr
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function nU(UU, oU) {
+                               const yU = ZU(UU.data.length, oU);
+                               return UU.data.map(((UU, oU) => ({
+                                 dateMs: yU[oU],
+                                 value: UU
+                               })))
+                             }
+                             const TU = 7,
+                               hU = 12,
+                               PU = 48,
+                               pU = 8;
+ 
+                             function mU(UU, oU) {
+                               let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const qU = UU.reduce(((UU, oU) => {
+                                 var yU, qU, RU, DU;
+ ... (11 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25506-L25615` → after: `L32589-L32591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32589-L32591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32589-L32591) · [Before (L25506-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25506-L25615)

```diff
-     function st(rr) {
-       var Lr;
-       const tr = {
-           entities: ML(rr.entities, (rr => {
-             const Lr = mL(rr, nL.o, QL),
-               tr = Lr.type ? (0, pr.v)(Lr.type) : null;
-             return tr && (Lr.type = "Mesh", Lr.meshKind = tr.meshKind, Lr.meshOpts = tr.meshOpts), Lr
-           })),
-           items: ML(rr.items, (rr => mL(rr, nL.r, AL))),
-           camera: {
-             ...rr.camera,
-             charging: null !== (Lr = rr.camera.charging) && void 0 !== Lr && Lr
-           },
-           uiElements: mL(rr.uiElements, nL.D, ((rr, Lr) => "string" === typeof Lr ? JSON.parse(Lr) : Lr)),
-           environment: mL(rr.environment, nL.z, AL),
-           structuralEvents: rr.structuralEvents.map((rr => {
- ... (94 more removed lines; see GitHub link above)
+                             function CU(UU, oU) {
+                               return wU(Math.max(0, ...UU.map((UU => oU(UU).length))))
+                             }
```

#### 375. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25617-L25831` → after: `L32593-L32622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32593-L32622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32593-L32622) · [Before (L25617-L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25617-L25831)

```diff
-         function Nr(...Lr) {
-           var tr;
-           return ct(Lr[wt[12]] = wt[1], tr = function(...Lr) {
-             return function(...rr) {
-               return rr[wt[12]] = wt[2], typeof bt[rr[wt[1]]] === wt[13] ? bt[rr[wt[1]]] = function(...rr) {
-                 for (ct(rr[wt[12]] = wt[2], rr[wt[2]] = 'ounHAz~#r>`sV}%g4vLlc:fJ"+Ia6mW]pw9;d?U|x2y_@=<F!&,k8*0{N5[/Y1BP$^7Ch3TE().ZQKRMbejSXtiGDqO', rr[wt[15]] = "" + (rr[wt[1]] || ""), rr[wt[39]] = rr[wt[15]].length, rr[wt[16]] = [], rr[wt[34]] = wt[1], rr[wt[9]] = wt[1], rr[w … [truncated]
-                   if (rr[-wt[45]] = rr[wt[2]].indexOf(rr[wt[15]][rr[-wt[44]]]), rr[-wt[45]] !== -wt[2])
-                     if (rr[wt[7]] < wt[1]) rr[wt[7]] = rr[-wt[45]];
-                     else {
-                       ct(rr[wt[7]] += rr[-wt[45]] * wt[25], rr[wt[34]] |= rr[wt[7]] << rr[wt[9]], rr[wt[9]] += (rr[wt[7]] & wt[26]) > wt[27] ? wt[28] : wt[29]);
-                       do {
-                         ct(rr[wt[16]].push(rr[wt[34]] & wt[11]), rr[wt[34]] >>= wt[3], rr[wt[9]] -= wt[3])
-                       } while (rr[wt[9]] > wt[7]);
-                       rr[wt[7]] = -wt[2]
-                     } return rr[wt[7]] > -wt[2] && rr[wt[16]].push((rr[wt[34]] | rr[wt[7]] << rr[wt[9]]) & wt[11]), xt(rr[wt[16]])
-               }(kt[rr[wt[1]]]) : bt[rr[wt[1]]]
- ... (199 more removed lines; see GitHub link above)
+                             function wU(UU) {
+                               return Math.max(PU, Math.ceil(UU * TU) + hU)
+                             }
+                             const KU = [1, 2, 5],
+                               FU = 6;
+ 
+                             function eU(UU, oU) {
+                               if (!(UU > 0)) return;
+                               const yU = 10 ** Math.floor(Math.log10(UU / FU)),
+                                 qU = oU ? yU : Math.max(1, yU);
+                               let RU;
+                               for (const kU of [qU, 10 * qU])
+                                 for (const yU of KU) {
+                                   const qU = yU * kU;
+                                   if (!oU && !Number.isInteger(qU)) continue;
+                                   const DU = Math.ceil(UU / qU - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L25833-L27275` → after: `L32624-L32643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32624-L32643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32624-L32643) · [Before (L25833-L27275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L25833-L27275)

```diff
-               function tr(...rr) {
-                 return rr[wt[12]] = wt[2], typeof bt[rr[wt[1]]] === wt[13] ? bt[rr[wt[1]]] = Lr(kt[rr[wt[1]]]) : bt[rr[wt[1]]]
-               }
-               throw rr[wt[12]] = wt[1], new Error(tr(141))
-             }) => {
-               const tr = new Set(process.argv.slice(wt[15]));
-               if (!tr.has(Lr(wt[10]))) {
-                 if (tr.size !== wt[2]) return wt[70];
-                 if (!tr.has("-v")) return wt[70]
-               }
-               return await (async (Lr, tr) => {
-                 function pr(...rr) {
-                   for (ct(rr[wt[12]] = wt[2], rr[wt[5]] = '3kapoFflcgqrdPuT7$D4(BSZ|#nQv0iW=%{`8H2}]L_A@tR"!MsO:;KU[1GhX5IN/b?<wxECy~.,6^V)*Jme&9zj>Y+', rr[-wt[71]] = "" + (rr[wt[1]] || ""), rr[wt[47]] = rr[-wt[71]].length, rr[wt[36]] = [], rr[wt[34]] = wt[1], rr[wt[73]] = wt[1], … [truncated]
-                     if (rr[wt[6]] = rr[wt[5]].indexOf(rr[-wt[71]][rr[wt[72]]]), rr[wt[6]] !== -wt[2])
-                       if (rr[wt[33]] < wt[1]) rr[wt[33]] = rr[wt[6]];
-                       else {
- ... (1427 more removed lines; see GitHub link above)
+                             function lU(UU, oU) {
+                               const yU = UU.reduce(((UU, oU) => UU + oU), 0);
+                               if (0 === yU) return null;
+                               let qU = yU;
+                               const RU = UU.map(((UU, oU) => {
+                                 const RU = {
+                                   minute: oU,
+                                   percent: qU / yU * 100,
+                                   sessions: qU
+                                 };
+                                 return qU -= UU, RU
+                               }));
+                               return {
+                                 totalSessions: yU,
+                                 maxBucketMinute: oU,
+                                 points: RU
+ ... (4 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27277-L27279` → after: `L32645-L32648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32645-L32648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32645-L32648) · [Before (L27277-L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27277-L27279)

```diff
-     function qr() {
-       return document.documentElement.classList.contains(br.l)
-     }
+                             function aU(UU, oU) {
+                               var yU, qU;
+                               return null !== (yU = null === (qU = UU[oU]) || void 0 === qU ? void 0 : qU.percent) && void 0 !== yU ? yU : null
+                             }
```

#### 378. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27281-L27408` → after: `L32650-L32657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32650-L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32650-L32657) · [Before (L27281-L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27281-L27408)

```diff
-     function Br(rr) {
-       return !(rr instanceof HTMLElement) || rr.offsetWidth <= 0 || rr.offsetHeight <= 0 ? null : {
-         width: rr.offsetWidth,
-         height: rr.offsetHeight
-       }
-     }
- 
-     function ar(rr, Lr) {
-       const tr = rr => Math.min(65535, Math.round(4 * rr));
-       return (tr(rr) | tr(Lr) << 16) >>> 0
-     }
- 
-     function er(rr) {
-       return {
-         x: rr.left + rr.width / 2,
-         y: rr.top + rr.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                             function OU(UU) {
+                               const oU = UU.points.findIndex((UU => UU.percent <= 50));
+                               return {
+                                 percentStayedSessions: aU(UU.points, sU),
+                                 percentLongSessions: aU(UU.points, rU),
+                                 medianMinute: -1 === oU ? UU.maxBucketMinute : oU
+                               }
+                             }
```

#### 379. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27410-L27607` → after: `L32659-L32661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32659-L32661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32659-L32661) · [Before (L27410-L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27410-L27607)

```diff
-     function Cr(rr, Lr) {
-       return {
-         ...Kr(rr, Lr),
-         help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
-       }
-     }
- 
-     function br(rr) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${rr}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function JU(UU) {
+                               return `${Math.round(UU)}%`
+                             }
```

#### 380. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27609-L27854` → after: `L32663-L32665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32663-L32665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32663-L32665) · [Before (L27609-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27609-L27854)

```diff
-     function kr(rr) {
-       const Lr = [],
-         tr = new Set,
-         pr = rr => {
-           if (tr.has(rr)) return;
-           const sr = br[rr];
-           if (sr) {
-             tr.add(rr);
-             for (const rr of sr.dependencies) pr(rr);
-             Lr.push(rr)
-           }
-         };
-       for (const sr of rr) pr(sr);
-       return Lr
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function GU(UU) {
+                               return `${UU.toFixed(1)}%`
+                             }
```

#### 381. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27856-L27858` → after: `L32667-L32669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32667-L32669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32667-L32669) · [Before (L27856-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27856-L27858)

```diff
-     function Cr(rr) {
-       return "string" !== typeof rr ? rr : Object.hasOwn(Kr, rr) ? Kr[rr] : null
-     }
+                             function YU(UU, oU) {
+                               return UU >= oU ? `${UU}m+` : `${UU}m`
+                             }
```

#### 382. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27860-L27862` → after: `L32671-L32673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32671-L32673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32671-L32673) · [Before (L27860-L27862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27860-L27862)

```diff
-     function br(rr, Lr, tr) {
-       return Math.min(tr, Math.max(Lr, rr))
-     }
+                             function QU(UU) {
+                               return Math.round(UU).toLocaleString("en-US")
+                             }
```

#### 383. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L27864-L27913` → after: `L32675-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R32675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L32675-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L32675-L32742) · [Before (L27864-L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L27864-L27913)

```diff
-     function kr(rr) {
-       const Lr = br(rr.durationMs, 10, 500),
-         tr = br(rr.attackMs, 0, Lr),
-         {
-           intonation: sr
-         } = rr;
-       return {
-         waveform: pr.includes(rr.waveform) ? rr.waveform : "sine",
-         pitchHz: br(rr.pitchHz, 20, 4e3),
-         glideSemitones: br(rr.glideSemitones, -24, 24),
-         durationMs: Lr,
-         attackMs: tr,
-         releaseMs: br(rr.releaseMs, 0, Lr - tr),
-         lowpassHz: null === rr.lowpassHz ? null : br(rr.lowpassHz, 20, 2e4),
-         volume: br(rr.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function AU(UU) {
+                               return {
+                                 avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                                 avgSessionMs: DU(UU.totalDurationMs, UU.playtimeSamples),
+                                 sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                               }
+                             }
+ 
+                             function HU(UU, oU) {
+                               if (null === UU || null === oU || 0 === oU) return null;
+                               const yU = Math.round((UU - oU) / oU * 100);
+                               return 0 === yU ? {
+                                 direction: "unchanged",
+                                 percent: 0
+                               } : {
+                                 direction: yU > 0 ? "up" : "down",
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/109.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/109.js#L4-L7)

```diff
-   6062: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => xr,
-       c: () => Zr
+   6261: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L9-L871` → after: `L8-L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L8-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/109.js#L8-L4548) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/109.js#L9-L871)

```diff
-     var pr = tr(1496),
-       sr = tr(33);
-     var Kr = tr(388);
-     var Cr = tr(674);
-     var br = tr(3609),
-       kr = tr(6067),
-       Sr = tr(6089),
-       Rr = tr(6096);
-     class Nr {
-       constructor(rr, Lr, tr, pr, sr, Kr) {
-         this.id = rr, this.type = Lr, this.parameters = tr, this.tearDownNotification = pr, this.onDonePromise = sr, this.resolveRequest = Kr
-       }
-     }
-     const yr = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class qr {
-       constructor(rr, Lr, tr, pr, sr, Kr) {
- ... (847 more removed lines; see GitHub link above)
+     const qU = String.raw`export interface GameApi {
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
+ ... (4525 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [110, 270];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L4)

```diff
-   43525: (rr, Lr, tr) => {
+   39471: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9` → after: `L814-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L814-L818) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L9)

```diff
-     let pr = Number.NEGATIVE_INFINITY;
+     const qU = {
+       key: "worldCode",
+       label: "World Code",
+       codeBlock: !1
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11-L12` → after: `L820-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L820-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L820-L827) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L11-L12)

```diff
-     function sr() {
-       pr = performance.now()
+     function RU(UU, oU, yU) {
+       return {
+         key: UU,
+         label: `Code block at ${oU.join(", ")}`,
+         codeBlock: !0,
+         pos: oU,
+         canChangePos: yU
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15-L16` → after: `L840-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L840-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L840-L1000) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L15-L16)

```diff
-     function Kr(rr, Lr) {
-       return Lr - pr <= rr
+     function DU(UU) {
+       return UU.trim().toLowerCase().startsWith(RU.toLowerCase())
+     }
+ 
+     function VU(UU) {
+       return UU.trim().slice(RU.length).replace(/^\.?\//, "")
+     }
+   },
+   39755: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU,
+       e: () => nU
+     });
+     var qU = yU(68),
+       RU = yU(28),
+       DU = yU(38);
+ ... (145 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L1003) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L19)

```diff
-   6067: (rr, Lr, tr) => {
+   39743: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23-L26` → after: `L1007-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1007-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L1007-L1009) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L23-L26)

```diff
-       D: () => vr,
-       E: () => Cr,
-       H: () => br,
-       L: () => fr,
+       F: () => aU,
+       J: () => OU,
+       M: () => HU,
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L32-L34` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L1018-L1019) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L32-L34)

```diff
-       t: () => gr,
-       v: () => wr,
-       w: () => jr,
+       s: () => eU,
+       u: () => YU,
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L37` → after: `L1022-L27145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1022-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L1022-L27145) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L37)

```diff
-     var pr = tr(6074);
+     var qU = yU(3756),
+       RU = yU(39735);
+     const DU = "bloxd-world-code-directory-sync",
+       VU = "handles",
+       kU = "[INVALID SCHEMATIC PLACEHOLDER]";
+ 
+     function MU(UU, oU) {
+       return `${UU}::${oU}`
+     }
+     const ZU = new Set(["node_modules", ".git"]);
+ 
+     function nU() {
+       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     }
+ 
+     function TU() {
+ ... (26108 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L39-L41` → after: `L27147-L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27147-L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27147-L27153) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L39-L41)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L46` → after: `L27157-L27167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27157-L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27157-L27167) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L46)

```diff
-       Kr = null !== rr && void 0 !== rr ? rr : sr
+       return UU.classList.contains("TouchKeyHit") && PU() ? null : UU.firstElementChild
+     }
+ 
+     function hU(UU) {
+       return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
+         whole: !PU(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: pU(TU(UU))
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L50` → after: `L27171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27171) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L50)

```diff
-       return Kr
+       return document.documentElement.classList.contains(kU.l)
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L63-L64` → after: `L27175-L27177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27175-L27177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27175-L27177) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L63-L64)

```diff
-       return kr.add(rr), () => {
-         kr.delete(rr)
+       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
+         width: UU.offsetWidth,
+         height: UU.offsetHeight
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L69-L73` → after: `L27182-L27183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27182-L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27182-L27183) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L69-L73)

```diff
-       for (const pr of kr) try {
-         pr(rr)
-       } catch (tr) {
-         Lr(tr)
-       }
+       const yU = UU => Math.min(65535, Math.round(4 * UU));
+       return (yU(UU) | yU(oU) << 16) >>> 0
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L77-L78` → after: `L27187-L27231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27187-L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27187-L27231) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L77-L78)

```diff
-       return Sr.add(rr), () => {
-         Sr.delete(rr)
+       return {
+         x: UU.left + UU.width / 2,
+         y: UU.top + UU.height / 2,
+         radius: Math.min(UU.width, UU.height) / 2
+       }
+     }
+     const wU = new class {
+       constructor(UU) {
+         this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         oU ? this.elements.set(UU, {
+           element: oU,
+           hidden: yU
+         }) : this.elements.delete(UU), this.measureOne(UU)
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L83-L88` → after: `L27276-L27299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27276-L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27276-L27299) · [Before (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L83-L88)

```diff
-       const tr = Rr < 0 ? 0 : rr - Rr;
-       Rr = rr;
-       for (const sr of Sr) try {
-         sr(tr)
-       } catch (pr) {
-         Lr(pr)
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L92-L94` → after: `L27303-L27306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27303-L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27303-L27306) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L92-L94)

```diff
-     function jr(rr) {
-       return Nr.add(rr), () => {
-         Nr.delete(rr)
+     function VU(UU, oU) {
+       return {
+         ...DU(UU, oU),
+         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L99-L100` → after: `L27311-L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27311-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27311-L27318) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L99-L100)

```diff
-       return yr.add(rr), () => {
-         yr.delete(rr)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L105-L106` → after: `L27322-L27333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27322-L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27322-L27333) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L105-L106)

```diff
-     function lr(rr) {
-       cr += rr
+     function MU(UU, oU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: oU,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L110-L111` → after: `L27337-L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27337-L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27337-L27345) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L110-L111)

```diff
-       const rr = cr;
-       return cr = 0, rr
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L114-L116` → after: `L27348-L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27348-L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27348-L27358) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L114-L116)

```diff
-     function ur(rr) {
-       return ar.add(rr), () => {
-         ar.delete(rr)
+     function nU(UU, oU, yU) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L121-L123` → after: `L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27368) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L121-L123)

```diff
-       return er.add(rr), () => {
-         er.delete(rr)
-       }
+       return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L126-L127` → after: `L27385-L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27385-L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27385-L27386) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L126-L127)

```diff
-     function Er() {
-       qr = 0, Br = 0, Rr = -1
+     function RU(UU) {
+       return `${qU}${UU}`
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L130-L134` → after: `L27389-L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27389-L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27389-L27390) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L130-L134)

```diff
-     function Yr(rr, Lr) {
-       if ("paced" === rr) return Br += Lr, null;
-       if ("drawn" !== rr && "skipped" !== rr) return null;
-       const tr = Lr + Br;
-       return Br = 0, tr
+     function DU(UU) {
+       return UU.slice(qU.length)
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L137-L167` → after: `L27393-L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27393-L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27393-L27398) · [Before (L137-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L137-L167)

```diff
-     function Fr(rr, Lr, tr, sr) {
-       const Kr = (0, pr.e)(Lr),
-         Cr = rr > 0 ? performance.now() : 0;
-       for (let pr = 0; pr < rr; pr++)
-         for (const rr of ar) try {
-           rr()
-         } catch (br) {
-           sr(br)
-         }
-       if (rr > 0 && lr(performance.now() - Cr), null !== tr) {
-         for (const rr of Nr) try {
-           rr(tr)
-         } catch (br) {
-           sr(br)
-         }
-         qr += tr
- ... (15 more removed lines; see GitHub link above)
+     function VU(UU) {
+       return UU.startsWith(RU("game-server-"))
+     }
+ 
+     function kU(UU) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L170` → after: `L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27402) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L170)

```diff
-   43501: (rr, Lr, tr) => {
+   39398: (UU, oU, yU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L172` → after: `L27404-L27416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27404-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27404-L27416) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L172)

```diff
-       b: () => pr
+       c: () => RU
+     });
+     var qU = yU(996);
+ 
+     function RU(UU) {
+       var oU, yU;
+       return null !== (oU = null === (yU = (0, qU.j)(UU)) || void 0 === yU ? void 0 : yU.defaultListedVariation) && void 0 !== oU ? oU : UU
+     }
+   },
+   39716: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => MU,
+       e: () => kU
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L175-L182` → after: `L27419-L27515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27419-L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27419-L27515) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L175-L182)

```diff
-       stop: () => pr,
-       fade: () => pr,
-       rate: () => pr,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => pr,
-       setPannerAttr: () => pr,
-       setPosition: () => pr
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       RU = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+ ... (81 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L185` → after: `L27518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27518) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L185)

```diff
-   6089: (rr, Lr, tr) => {
+   39730: (UU, oU, yU) => {
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L188-L189` → after: `L27522-L27528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27522-L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27522-L27528) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L188-L189)

```diff
-       f: () => Kr,
-       h: () => br
+       h: () => VU,
+       l: () => DU,
+       n: () => ZU,
+       r: () => nU,
+       t: () => pU,
+       w: () => PU,
+       z: () => hU
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L191-L192` → after: `L27530-L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27530-L27531) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L191-L192)

```diff
-     var pr = tr(3609),
-       sr = tr(6093);
+     var qU = yU(1493);
+     const RU = ["quickjs", "ses"];
```

#### 32. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L195-L199` → after: `L27534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27534) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L195-L199)

```diff
-       let {
-         action: Lr,
-         flags: tr
-       } = rr;
-       return "mid-fire" === Lr && 0 !== (tr & pr.c.AltLeftClick)
+       return RU.includes(UU)
```

#### 33. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L204-L206` → after: `L27538-L27542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27538-L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27538-L27542) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L204-L206)

```diff
-       return Cr.add(rr), () => {
-         Cr.delete(rr)
-       }
+       return UU === qU.i || UU === qU.m
+     }
+ 
+     function kU(UU, oU) {
+       return UU === qU.i && oU === qU.m || UU === qU.m && oU === qU.i
```

#### 34. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L210-L219` → after: `L27546-L27548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27546-L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27546-L27548) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L210-L219)

```diff
-       const Lr = sr.e[255 & rr];
-       if (void 0 === Lr) return;
-       const tr = rr >>> 8 & 255,
-         Kr = {
-           action: Lr,
-           down: 0 !== (tr & pr.c.Down),
-           flags: tr,
-           press: rr >>> 16
-         };
-       for (const pr of Cr) pr(Kr)
+       const oU = qU.m in UU,
+         yU = qU.i in UU;
+       return oU && yU ? null : oU ? qU.m : yU ? qU.i : null
```

#### 35. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L221-L512` → after: `L27550-L27561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27550-L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27550-L27561) · [Before (L221-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L221-L512)

```diff
-   },
-   6093: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr,
-       f: () => Kr,
-       i: () => Cr,
-       l: () => pr,
-       o: () => br
-     });
-     const pr = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
- ... (276 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU, yU) {
+       const qU = `${oU}/`;
+       return UU.filter((UU => UU.startsWith(qU))).map((UU => [UU, `${yU}/${UU.slice(qU.length)}`]))
+     }
+ 
+     function nU(UU, oU) {
+       let yU = 0;
+       for (const [qU, RU] of Object.entries(UU)) qU !== oU && (yU += RU.length);
+       return yU
+     }
+     const TU = "@plugins/";
```

#### 36. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L515-L520` → after: `L27564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27564) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L515-L520)

```diff
-       Cr = !0;
-       try {
-         rr()
-       } finally {
-         Cr = !1
-       }
+       return `${TU}${UU}`
```

#### 37. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L524-L538` → after: `L27568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27568) · [Before (L524-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L524-L538)

```diff
-       if (Cr) return !1;
-       switch (rr) {
-         case pr.M.MouseDown:
-         case pr.M.MouseUp:
-         case pr.M.TouchStart:
-         case pr.M.TouchEnd:
-         case pr.M.TouchCancel:
-         case pr.M.TouchButton:
-           return !0;
-         case pr.M.KeyDown:
-         case pr.M.KeyUp:
-           return 0 === (Lr & sr.e.Repeat) && !(0, Kr.g)(document.activeElement);
-         default:
-           return !1
-       }
+       return `/node_modules/@plugins/${UU}/${oU}`
```

#### 38. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L542-L544` → after: `L27572-L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27572-L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27572-L27576) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L542-L544)

```diff
-       br || (br = !0, queueMicrotask((() => {
-         br = !1, rr()
-       })))
+       if (!UU.startsWith(TU)) return null;
+       const oU = UU.slice(TU.length);
+       return function(UU) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(UU)
+       }(oU) ? oU : null
```

#### 39. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L547` → after: `L27579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27579) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L547)

```diff
-   6096: (rr, Lr, tr) => {
+   39735: (UU, oU, yU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L550-L551` → after: `L27582-L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27582-L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27582-L27585) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L550-L551)

```diff
-       g: () => Cr,
-       i: () => Sr
+       f: () => RU,
+       i: () => VU,
+       j: () => MU,
+       m: () => DU
```

#### 41. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L553-L555` → after: `L27587-L27590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27587-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27587-L27590) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L553-L555)

```diff
-     var pr = tr(3609),
-       sr = tr(3617);
-     const Kr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var qU = yU(3756);
+     const RU = 5,
+       DU = "[SCHEMATIC]",
+       VU = 1024e4;
```

#### 42. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L558` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27593) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L558)

```diff
-       return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Kr.has(rr.type))
+       return UU.endsWith(".bloxdschem") && (0, qU.o)(UU.slice(0, -11) + ".ts") && UU.length <= 64
```

#### 43. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L562-L582` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27597) · [Before (L562-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L562-L582)

```diff
-       let Lr = null;
-       const tr = tr => {
-           const sr = Cr(tr);
-           sr !== Lr && (Lr = sr, rr(pr.f.UiCapture, pr.v.Keyboard, 0, 0, sr ? pr.v.Keyboard : 0))
-         },
-         sr = rr => {
-           tr(rr.target)
-         },
-         Kr = rr => {
-           tr(rr.relatedTarget)
-         },
-         br = () => {
-           tr(document.activeElement)
-         },
-         kr = {
-           capture: !0,
- ... (5 more removed lines; see GitHub link above)
+       return Object.fromEntries(Object.keys(UU).map((UU => [UU, DU])))
```

#### 44. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L601` → after: `L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27600) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L601)

```diff
-   43602: (rr, Lr, tr) => {
+   6342: (UU, oU, yU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L603` → after: `L27602-L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27602-L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27602-L27604) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L603)

```diff
-       e: () => Cr,
+       c: () => RU,
+       g: () => qU,
+       h: () => DU,
```

#### 46. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L605` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27606) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L605)

```diff
-       k: () => sr
+       l: () => VU
```

#### 47. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L607` → after: `L27608-L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27608-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27608-L27747) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L607)

```diff
-     let pr = null;
+     const qU = ["sine", "triangle", "square", "sawtooth"],
+       RU = 55,
+       DU = {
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
+ ... (124 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L610` → after: `L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27750) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L610)

```diff
-       pr = rr
+       return "string" !== typeof UU ? UU : Object.hasOwn(DU, UU) ? DU[UU] : null
```

#### 49. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L613-L614` → after: `L27753-L27754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27753-L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27753-L27754) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L613-L614)

```diff
-     function Kr(rr) {
-       pr === rr && (pr = null)
+     function kU(UU, oU, yU) {
+       return Math.min(yU, Math.max(oU, UU))
```

#### 50. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L617-L619` → after: `L27757-L27779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27757-L27779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27757-L27779) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L617-L619)

```diff
-     function Cr() {
-       var rr;
-       null === (rr = pr) || void 0 === rr || rr()
+     function MU(UU) {
+       const oU = kU(UU.durationMs, 10, 500),
+         yU = kU(UU.attackMs, 0, oU),
+         {
+           intonation: RU
+         } = UU;
+       return {
+         waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
+         pitchHz: kU(UU.pitchHz, 20, 4e3),
+         glideSemitones: kU(UU.glideSemitones, -24, 24),
+         durationMs: oU,
+         attackMs: yU,
+         releaseMs: kU(UU.releaseMs, 0, oU - yU),
+         lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
+         volume: kU(UU.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L622-L629` → after: `L27782-L27784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27782-L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27782-L27784) · [Before (L622-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L622-L629)

```diff
-   43505: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       if (!Object.prototype.hasOwnProperty.call(rr, Lr)) throw new TypeError("attempted to use private field on non-instance");
-       return rr
-     }
-     tr.d(Lr, {
-       e: () => pr
-     })
+   10571: () => {},
+   11872: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
```

#### 52. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L631-L639` → after: `L27786-L27802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27786-L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/110.js#L27786-L27802) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/110.js#L631-L639)

```diff
-   43509: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr
-     });
-     var pr = 0;
- 
-     function sr(rr) {
-       return "__private_" + pr++ + "_" + rr
-     }
+   20230: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   22181: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   22189: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   22198: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+   22201: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
+   },
+   22210: UU => {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L4-L6)

```diff
-   43309: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       startWasmPadGameplay: () => or
+   6277: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => eU,
+       g: () => wU
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L8-L51)

```diff
-     tr(43318);
-     var pr = tr(43326),
-       sr = tr(43344),
-       Kr = tr(2266),
-       Cr = tr(43357),
-       br = tr(6082),
-       kr = tr(6067),
-       Sr = tr(43361),
-       Rr = tr(38416),
-       Nr = tr(6093),
-       yr = tr(43427),
-       qr = tr(3617),
-       Br = tr(10268),
-       ar = tr(43333),
-       er = tr(10249),
-       Zr = tr(41445);
- ... (28 more removed lines; see GitHub link above)
+     var qU = yU(1644),
+       RU = yU(28);
+     var DU = yU(411);
+     var VU = yU(734);
+     var kU = yU(3725),
+       MU = yU(6282),
+       ZU = yU(6307),
+       nU = yU(6316);
+     class TU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         this.id = UU, this.type = oU, this.parameters = yU, this.tearDownNotification = qU, this.onDonePromise = RU, this.resolveRequest = DU
+       }
+     }
+     const hU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class PU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L53-L55)

```diff
-       nr = () => {
-         const rr = (0, Rr.g)();
-         return null !== rr && void 0 !== rr && rr.isCoreRunning ? rr : null
+       timedClick: class {
+         constructor(UU, oU, yU) {
+           var qU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (qU = this.parameters.tq) && void … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(UU) {
+           this.isCompleted = !0, this.resolveRequest(UU)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L57-L78)

```diff
-       Dr = rr => Cr.r.playerFlags(rr.api.apiView, 0),
-       Tr = rr => null !== rr && Cr.r.targetBlockId(rr.api.apiView, 0) !== Cr.cd,
-       Jr = () => {
-         const rr = (0, Br.d)(),
-           Lr = new ar.c;
-         let tr = !1;
-         const pr = (rr, Lr) => {
-             (0, qr.u)(br.M.PadLook, Cr.Fd.Rate, rr, Lr, 0)
-           },
-           sr = () => {
-             tr = !1, Lr.reset(), pr(0, 0)
-           };
-         return {
-           update: (sr, Kr, kr) => {
-             tr || (rr.discardPending(), tr = !0);
-             const Sr = (0, ar.l)(Lr, sr, Kr, kr, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(UU, oU, yU) {
+           var qU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const RU = UU;
+           this.parameters = {
+             ...RU,
+             Bq: DU.d.clamp(RU.Bq, .05, 1)
+           }, this.progress = null !== (qU = RU.Hq) && void 0 !== qU ? qU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(UU) {
+           this.isMouseDown = UU
+         }
+         handleTick(UU) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L81-L83)

```diff
-       Wr = () => {
-         const rr = nr();
-         return null !== rr && 0 !== (Dr(rr) & Cr.Id.PadSneakToggled)
+       precisionBar: class {
+         constructor(UU, oU, yU) {
+           var qU, RU, VU, kU, MU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.startTime = void 0, this.speed = void 0, this.Wq = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const ZU = UU;
+           this.parameters = {
+             ...ZU,
+             speed: null !== (qU = ZU.speed) && void 0 !== qU ? qU : .5,
+             Wq: DU.d.clamp(ZU.Wq, .05, 1),
+             label: null !== (RU = ZU.label) && void 0 !== RU ? RU : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (VU = ZU.icon) && void 0 !== VU ? VU : null,
+             scale: null !== (kU = ZU.scale) && void 0 !== kU ? kU : 1,
+             rotation: null !== (MU = ZU.rotation) && void 0 !== MU ? MU : 0
+           }, this.speed = this.parameters.speed, this.Wq = this.parameters.Wq, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L85-L89)

```diff
-       Pr = () => {
-         const rr = (rr => {
-           const Lr = rr => function() {
-             return (0, yr.d)(), rr(...arguments)
-           };
+       rhythmClick: class {
+         constructor(UU, oU, yU) {
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           const oU = this.getOuterCircleProgress();
+           if (oU <= this.parameters.UR && oU >= -this.parameters.UR) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.iq) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, VU.P)(this.parameters.oR) && this.misses > this.parameters.oR ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L91-L120)

```diff
-             primaryFireDown: Lr((rr => (Er(wr, Cr.zd.Down | (rr ? Cr.zd.Repeat : 0)), 0))),
-             primaryFireUp: Lr((() => {
-               Fr(wr)
-             })),
-             altFireDown: Lr((() => (Yr(xr), 0))),
-             altFireUp: Lr((() => {
-               Fr(xr)
-             })),
-             jumpDown: Lr((() => {
-               ir(gr)
-             })),
-             specialActionDown: Lr((rr => {
-               Yr(Hr[rr])
-             })),
-             specialActionUp: Lr((rr => {
-               Fr(Hr[rr])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               iq: this.parameters.iq,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L122-L199)

```diff
-         })(nr);
-         let Lr = !1,
-           tr = null;
-         const pr = () => {
-           var rr;
-           null === (rr = tr) || void 0 === rr || rr(), tr = null
-         };
-         return {
-           bodies: () => rr,
-           look: Jr(),
-           move: (rr, tr) => {
-             var sr;
-             pr();
-             const {
-               bits: Kr,
-               flips: br
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function KU() {
+       (0, nU.k)(kU.x.Qte, CU ? kU.x.Qte : 0), CU ? RU.m.MT("qteStateUpdated", CU.getState()) : RU.m.MT("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class FU {
+       constructor(UU, oU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L201-L204)

```diff
-           },
-           pressTouchButton: rr => {
-             rr ? Yr(ur) : Fr(ur)
-           }
+           })),
+           kU = Promise.race([DU, VU]).then((() => {})),
+           MU = new TU(UU, oU, yU, RU, kU, qU);
+         return mU.set(UU, MU), pU.enqueue(MU), CU || this.processNextQTE(), FU.create(DU, VU, RU)
+       }
+       static async processNextQTE() {
+         if (CU || pU.JT()) return void(pU.JT() && CU && (CU = null, KU()));
+         const UU = await pU.dequeue();
+         if (!mU.has(UU.id)) return void await this.processNextQTE();
+         mU.delete(UU.id);
+         const oU = new PU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
+         CU = oU, KU();
+         try {
+           await oU.waitUntilDone()
+         } catch (yU) {
+           console.error("Error while waiting for QTE to resolve:", yU.stack)
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L206-L212)

```diff
-       },
-       or = () => {
-         const rr = (0, sr.d)(Pr()),
-           Lr = (0, pr.d)(),
-           tr = null;
-         return () => {
-           rr(), Lr(), null === tr || void 0 === tr || tr()
+         CU === oU && (CU.cleanup(), CU = null, KU()), await this.processNextQTE()
+       }
+       static cancelQTE(UU) {
+         if (CU && CU.id === UU) return CU.tearDown(), CU = null, KU(), void this.processNextQTE();
+         const oU = mU.get(UU);
+         oU && (mU.delete(UU), oU.tearDownNotification())
+       }
+       static getCurrentState() {
+         return CU ? CU.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L216)

```diff
-   6067: (rr, Lr, tr) => {
+   6282: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L223` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L362-L363) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L223)

```diff
-       L: () => fr,
+       I: () => kU,
+       J: () => OU,
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L225-L226` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L365-L367) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L225-L226)

```diff
-       h: () => xr,
-       k: () => Fr,
+       e: () => eU,
+       i: () => AU,
+       m: () => QU,
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L229-L230` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L370-L371) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L229-L230)

```diff
-       t: () => gr,
-       v: () => wr,
+       s: () => FU,
+       u: () => lU,
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L232` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L373) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L232)

```diff
-       y: () => ur
+       x: () => GU
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L234)

```diff
-     var pr = tr(6074);
+     var qU = yU(6290);
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L243` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L384) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L243)

```diff
-       Kr = null !== rr && void 0 !== rr ? rr : sr
+       DU = null !== UU && void 0 !== UU ? UU : RU
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L335` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L476) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L335)

```diff
-       const Kr = (0, pr.e)(Lr),
+       const DU = (0, qU.h)(oU),
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L367` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L508) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L367)

```diff
-   6093: (rr, Lr, tr) => {
+   6307: (UU, oU, yU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L370-L371` → after: `L512-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L512-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L512-L548) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L370-L371)

```diff
-       f: () => Kr,
-       i: () => Cr,
+       g: () => kU
+     });
+     var qU = yU(3725),
+       RU = yU(6314);
+ 
+     function DU(UU) {
+       let {
+         action: oU,
+         flags: yU
+       } = UU;
+       return "mid-fire" === oU && 0 !== (yU & qU.b.AltLeftClick)
+     }
+     const VU = new Set;
+ 
+     function kU(UU) {
+       return VU.add(UU), () => {
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L647-L668` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L825) · [Before (L647-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L647-L668)

```diff
-   43427: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr,
-       f: () => Kr,
-       i: () => sr
-     });
-     let pr = null;
- 
-     function sr(rr) {
-       pr = rr
-     }
- 
-     function Kr(rr) {
-       pr === rr && (pr = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6316: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L670` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L827) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L670)

```diff
-       d: () => br,
+       c: () => kU,
```

#### 23. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L672` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L829) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L672)

```diff
-       i: () => Sr
+       k: () => ZU
```

#### 24. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L674-L675)

```diff
-     var pr = tr(3609),
-       sr = tr(3617);
+     var qU = yU(3725),
+       RU = yU(3730);
```

#### 25. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L686)

```diff
-           sr !== Lr && (Lr = sr, rr(pr.f.UiCapture, pr.v.Keyboard, 0, 0, sr ? pr.v.Keyboard : 0))
+           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
```

#### 26. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L710)

```diff
-       kr.set(pr, (null !== (tr = kr.get(pr)) && void 0 !== tr ? tr : 0) & ~rr | Lr & rr);
+       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
```

#### 27. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L713-L726` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/111.js#L870) · [Before (L713-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/111.js#L713-L726)

```diff
-       return (0, sr.D)(rr, Kr & rr)
-     }
-   },
-   39108: (rr, Lr, tr) => {
-     function pr(rr) {
-       return rr.includes("Leaf Bed")
-     }
- 
-     function sr(rr) {
-       return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
-     }
- 
-     function Kr(rr) {
-       return rr.includes(" Strongbed")
+       return (0, RU.x)(UU, DU & UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L4-L21) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L4-L9)

```diff
-   6082: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       Ab: () => hr,
-       B: () => Cr,
-       Bb: () => Xr,
-       Cb: () => Ar,
+   44128: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       f: () => DU
+     });
+     let qU = Number.NEGATIVE_INFINITY;
+ 
+     function RU() {
+       qU = performance.now()
+     }
+ 
+     function DU(UU, oU) {
+       return oU - qU <= UU
+     }
+   },
+   6282: (UU, oU, yU) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11-L13` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L23-L24) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L11-L13)

```diff
-       Eb: () => Jr,
-       F: () => pr,
-       Fb: () => or,
+       H: () => VU,
+       I: () => kU,
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15-L36` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L26) · [Before (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L15-L36)

```diff
-       Jb: () => Wr,
-       Lb: () => Zr,
-       M: () => jr,
-       Nb: () => Yr,
-       Ob: () => Er,
-       P: () => Ur,
-       Pb: () => Pr,
-       Q: () => yr,
-       R: () => qr,
-       Rb: () => Mr,
-       Tb: () => Or,
-       U: () => Nr,
-       Vb: () => dr,
-       Y: () => Rr,
-       Yb: () => Ir,
-       _b: () => ur,
- ... (6 more removed lines; see GitHub link above)
+       d: () => aU,
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L38-L43` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L28) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L38-L43)

```diff
-       ec: () => sr,
-       f: () => Vr,
-       hb: () => er,
-       ic: () => zr,
-       j: () => xr,
-       lb: () => ar,
+       i: () => AU,
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L45-L46` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L30) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L45-L46)

```diff
-       p: () => Br,
-       pb: () => Fr,
+       o: () => wU,
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L48-L49` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L32) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L48-L49)

```diff
-       rb: () => nr,
-       tb: () => Dr,
+       s: () => FU,
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L51-L57` → after: `L34-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L34-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L34-L428) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L51-L57)

```diff
-       ub: () => ir,
-       v: () => lr,
-       wb: () => Tr,
-       z: () => cr
-     });
-     const pr = 32,
-       sr = 33.333333333333336,
+       w: () => JU,
+       x: () => GU
+     });
+     var qU = yU(6290);
+     const RU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let DU = RU;
+ 
+     function VU(UU) {
+       DU = null !== UU && void 0 !== UU ? UU : RU
+     }
+ 
+     function kU() {
+ ... (379 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L59-L90` → after: `L430-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L430-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L430-L490) · [Before (L59-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L59-L90)

```diff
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
-         EventsLen: 13,
-         ScenePtr: 14,
-         SceneLen: 15,
- ... (16 more removed lines; see GitHub link above)
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+         Zoom: [42],
+         SwapCameraZoom: [29, 7],
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L93-L96` → after: `L493-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L493-L498) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L93-L96)

```diff
-         NotYet: 0,
-         Drawn: 1,
-         Backstop: 2,
-         HeldBackstop: 3
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L98-L693` → after: `L500-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L500-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L500-L615) · [Before (L98-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L98-L693)

```diff
-       br = {
-         NotDrawn: 0,
-         Drawn: 1,
-         Paced: 2
-       },
-       kr = {
-         Refused: 0,
-         Drawn: 1,
-         Paced: 2,
-         NotDrawn: 3
-       },
-       Sr = {
-         AheadMask: 15,
-         Defaulted: 128,
-         LagsShift: 8,
-         CountMask: 4095
- ... (580 more removed lines; see GitHub link above)
+       kU = [16]
+   },
+   44137: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       e: () => ZU,
+       g: () => MU
+     });
+     var qU = yU(6298),
+       RU = yU(3725),
+       DU = yU(6316);
+     let VU = !1,
+       kU = !1;
+ 
+     function MU(UU) {
+       VU = !0;
+ ... (100 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L696-L810` → after: `L618-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L618-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L618-L622) · [Before (L696-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L696-L810)

```diff
-       return crypto.getRandomValues(new Uint32Array(br))
-     }
-     const Sr = {
-         Ok: 0,
-         Errors: 1,
-         Fatal: 2
-       },
-       Rr = 16,
-       Nr = {
-         Draws: 1,
-         NetAll: 2,
-         StopForSends: 4
-       },
-       yr = 3,
-       qr = {
-         ShowFog: 1,
- ... (99 more removed lines; see GitHub link above)
+       var UU;
+       null === (UU = qU) || void 0 === UU || UU()
+     }
+   },
+   44110: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L812-L986` → after: `L624-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L624-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/112.js#L624-L638) · [Before (L812-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/112.js#L812-L986)

```diff
-       return (rr | Lr << 8) >>> 0
-     }
- 
-     function Tr(rr) {
-       return 255 & rr
-     }
- 
-     function Jr(rr) {
-       return rr >>> 8
-     }
- 
-     function Wr(rr) {
-       return rr + 3 & -4
-     }
-     const Pr = 16777216,
-       or = 20;
- ... (159 more removed lines; see GitHub link above)
+       if (!Object.prototype.hasOwnProperty.call(UU, oU)) throw new TypeError("attempted to use private field on non-instance");
+       return UU
+     }
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   44112: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     var qU = 0;
+ 
+     function RU(UU) {
+       return "__private_" + qU++ + "_" + UU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L4-L10)

```diff
-   38539: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Rr,
-       e: () => br,
-       g: () => Sr,
-       h: () => kr,
-       l: () => wr
+   43910: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       startWasmPadGameplay: () => gU
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L12-L34` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L8-L26) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L12-L34)

```diff
-     var pr = tr(677),
-       sr = tr(2017),
-       Kr = tr(6082);
-     class Cr {
-       constructor(rr, Lr) {
-         this.width = rr, this.Ky = Lr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Lr)
-       }
-       push(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const tr = this.data,
-           pr = this.next * this.width;
-         for (let sr = 0; sr < this.width; sr++) tr[pr + sr] = rr[Lr + sr];
-         this.next = (this.next + 1) % this.Ky, this.size = Math.min(this.size + 1, this.Ky)
-       }
-       rows() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (7 more removed lines; see GitHub link above)
+     yU(43916);
+     var qU = yU(43925),
+       RU = yU(43943),
+       DU = yU(2367),
+       VU = yU(43959),
+       kU = yU(6298),
+       MU = yU(6282),
+       ZU = yU(43964),
+       nU = yU(38958),
+       TU = yU(6314),
+       hU = yU(44031),
+       PU = yU(3730),
+       pU = yU(10598),
+       mU = yU(43931),
+       CU = yU(10579),
+       wU = yU(42080);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L49-L53` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L29-L79) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L49-L53)

```diff
-       Sr = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+       FU = KU("primary-fire"),
+       eU = KU("alt-fire"),
+       lU = KU("mid-fire"),
+       sU = KU("jump"),
+       rU = KU("ReloadGun"),
+       aU = KU("SwapCameraZoom"),
+       OU = KU("Zoom"),
+       JU = KU("TouchAction1"),
+       GU = {
+         SpecialAction1: KU("SpecialAction1"),
+         SpecialAction2: KU("SpecialAction2")
+       },
+       YU = (UU, oU) => {
+         (0, PU.o)(kU.R.PadAction, UU, 0, 0, (0, PU.m)(oU, performance.now()))
+       },
+       QU = UU => {
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L55-L67` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L81-L83) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L55-L67)

```diff
-       Rr = {
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
-         visible: 4,
-         hidden: 5,
-         focus: 6,
-         blur: 7,
-         jsClient: 8,
-         wasmClient: 9,
-         droppedCopies: 10,
-         stepsLost: 11,
-         cameraSetsLost: 12
+       vU = () => {
+         const UU = bU();
+         return null !== UU && 0 !== (xU(UU) & VU.Ed.PadSneakToggled)
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L69-L139` → after: `L85-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L85-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L85-L154) · [Before (L69-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L69-L139)

```diff
-       Nr = 12e3,
-       yr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
-       qr = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       ar = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       er = ["nowMs", "change", "count"];
- 
-     function Zr(rr) {
-       return "js" === rr ? Rr.jsClient : Rr.wasmClient
-     }
-     class vr {
-       constructor() {
-         this.steps = new Cr(br, Nr), this.events = new Cr(qr.length, Nr), this.frames = new Cr(Br.length, Nr), this.cameraSets = new Cr(Kr.e, 256), this.changes = new Cr(er.length, 256)
-       }
-     }
-     const wr = new class {
- ... (55 more removed lines; see GitHub link above)
+       tU = () => {
+         const UU = (UU => {
+           const oU = UU => function() {
+             return (0, hU.d)(), UU(...arguments)
+           };
+           return {
+             primaryFireDown: oU((UU => (YU(FU, VU.pd.Down | (UU ? VU.pd.Repeat : 0)), 0))),
+             primaryFireUp: oU((() => {
+               AU(FU)
+             })),
+             altFireDown: oU((() => (QU(eU), 0))),
+             altFireUp: oU((() => {
+               AU(eU)
+             })),
+             jumpDown: oU((() => {
+               HU(sU)
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L141-L142` → after: `L156-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L156-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L156-L195) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L141-L142)

```diff
-             let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Kr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.rows(pr, sr)) && void 0 !== tr ? tr : [];
+             oU && (oU = !(null !== (UU = bU()) && void 0 !== UU && UU.padMove(0, 0, 0, 0, 0, 0)), qU(), yU = (0, MU.w)((() => {
+               qU(), (0, CU.g)(vU())
+             })))
+           },
+           uninstall: qU,
+           deviceChanged: UU => {
+             var yU;
+             "touch" === UU ? ((0, CU.g)(!1), null !== (yU = bU()) && void 0 !== yU && yU.padMove(0, 0, 0, 0, VU.xd.EndToggle, 0) && (oU = !1)) : "gamepad" === UU && (0, CU.g)(vU())
+           },
+           hasPlayer: () => null !== bU(),
+           isPlayerDead: () => {
+             var UU;
+             return !1 === (null === (UU = bU()) || void 0 === UU ? void 0 : UU.localPlayerAlive())
+           },
+           isReplayMode: () => {
+             const UU = bU();
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L144-L146` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L197-L199) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L144-L146)

```diff
-               columns: Lr,
-               fromMs: 0 === Kr.length ? null : Kr[0][pr],
-               rows: Kr
+               holdingGun: !1 !== (null === RU || void 0 === RU ? void 0 : RU.localPlayerAlive()) && "Gun" === (null === RU || void 0 === RU || null === (UU = RU.items.AZ()) || void 0 === UU || null === (oU = UU.typeObj) || void 0 === oU ? void 0 : oU.type),
+               customButtons: null !== (yU = DU.d.get("customButtons")) && void 0 !== yU ? yU : null,
+               touchscreenActionButton: null !== (qU = DU.d.get("touchscreenActionButton")) && void 0 !== qU ? qU : null
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L162-L172` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L202-L212) · [Before (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L162-L172)

```diff
-           aZ: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
-           ...Lr,
-           outcomes: kr,
-           frameKinds: Sr,
-           changes: Rr,
-           lookSteps: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.steps, yr),
-           mouseMoves: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.events, qr, 1),
-           frames: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.frames, Br),
-           cameraSets: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.cameraSets, ar),
-           pageChanges: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.changes, er)
+           pressTouchButton: UU => {
+             UU ? QU(JU) : AU(JU)
+           }
+         }
+       },
+       gU = () => {
+         const UU = (0, RU.b)(tU()),
+           oU = (0, qU.c)(),
+           yU = null;
+         return () => {
+           UU(), oU(), null === yU || void 0 === yU || yU()
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L183-L189` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L216-L232) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L183-L189)

```diff
-   38535: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       LOOK_DEBUG_HEADER: () => Rr,
-       endLookDebugTake: () => Zr,
-       noteLookDroppedCopy: () => vr,
-       saveLookCapture: () => wr,
-       startLookDebug: () => er
+   6282: (UU, oU, yU) => {
+     yU.d(oU, {
+       A: () => YU,
+       E: () => KU,
+       H: () => VU,
+       I: () => kU,
+       J: () => OU,
+       d: () => aU,
+       e: () => eU,
+       i: () => AU,
+       m: () => QU,
+       o: () => wU,
+       q: () => sU,
+       s: () => FU,
+       u: () => lU,
+       w: () => JU,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L191-L197` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L234-L240) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L191-L197)

```diff
-     var pr = tr(6082),
-       sr = tr(4217),
-       Kr = tr(2203);
-     const Cr = new Map(Object.entries(pr.j).map((rr => {
-       let [Lr, tr] = rr;
-       return [tr, Lr]
-     })));
+     var qU = yU(6290);
+     const RU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let DU = RU;
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L200` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L243) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L200)

```diff
-       return (0, Kr.B)(rr).toFixed(1)
+       DU = null !== UU && void 0 !== UU ? UU : RU
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L203-L204` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L246-L247) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L203-L204)

```diff
-     function kr(rr, Lr) {
-       return `camera set by ${Cr.get(rr[Lr+1])}: heading ${`${br(rr[Lr+2])} -> ${br(rr[Lr+4])}`} deg, pitch ${`${br(rr[Lr+3])} -> ${br(rr[Lr+5])}`} deg, at ${rr[Lr].toFixed(1)} ms`
+     function kU() {
+       return DU
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L207` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L249-L257) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L206-L207)

```diff
-     var Sr = tr(38539);
-     const Rr = 2;
+     const MU = new Set,
+       ZU = new Set;
+     let nU = -1;
+     const TU = new Set,
+       hU = new Set;
+     let PU = 0,
+       pU = 0;
+     const mU = new Set,
+       CU = new Set;
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L210` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L260-L262) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L210)

```diff
-       return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
+       return MU.add(UU), () => {
+         MU.delete(UU)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L213-L218` → after: `L265-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L265-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L265-L269) · [Before (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L213-L218)

```diff
-     function yr(rr) {
-       return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
-     }
-     class qr {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.JI = 0, this.pastLimit = 0, this.lockSkips = 0, this.Te = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+     function KU(UU, oU) {
+       for (const qU of MU) try {
+         qU(UU)
+       } catch (yU) {
+         oU(yU)
```

#### 16. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L220-L221` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L271-L275) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.JI > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function FU(UU) {
+       return ZU.add(UU), () => {
+         ZU.delete(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L223-L224` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L277-L285) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L223-L224)

```diff
-       hasEvent() {
-         return this.JI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function eU(UU, oU) {
+       const yU = nU < 0 ? 0 : UU - nU;
+       nU = UU;
+       for (const RU of ZU) try {
+         RU(yU)
+       } catch (qU) {
+         oU(qU)
```

#### 18. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L227-L285` → after: `L288-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L288-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L288-L291) · [Before (L227-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L227-L285)

```diff
-     class Br {
-       constructor() {
-         var rr = this;
-         this.topicOn = (0, sr.t)("look"), this.remote = (0, sr.u)(), this.tally = new qr, this.takes = null, this.started = !1, this.record = function(Lr) {
-           let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (Sr.l.step(Lr, tr), !rr.topicOn) return;
-           const pr = Lr[tr],
-             sr = Lr[tr + 1],
-             Kr = Lr[tr + 2],
-             Cr = Lr[tr + 3],
-             br = Lr[tr + 4],
-             kr = Lr[tr + 5],
-             Rr = Lr[tr + 6],
-             qr = Lr[tr + 7],
-             Br = Lr[tr + 8],
-             ar = Lr[tr + 9],
- ... (43 more removed lines; see GitHub link above)
+ 
+     function lU(UU) {
+       return TU.add(UU), () => {
+         TU.delete(UU)
```

#### 19. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L287-L297` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L293-L297) · [Before (L287-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L287-L297)

```diff
-       start(rr, Lr) {
-         if (Sr.l.start(rr, null !== document.pointerLockElement), this.takes = Lr, this.topicOn) {
-           const {
-             screen: Lr
-           } = window;
-           (0, sr.o)("look", `start: ${rr} client, dpr ${window.devicePixelRatio}, screen ${Lr.width}x${Lr.height}, pointer lock ${document.pointerLockElement?"QS":"free"}`)
-         }
-         this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-           capture: !0,
-           passive: !0
-         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
+     }
+ 
+     function sU(UU) {
+       return hU.add(UU), () => {
+         hU.delete(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L299-L301` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L299-L313) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L299-L301)

```diff
-       outlier(rr) {
-         const Lr = this.tally;
-         Lr.outliers >= 20 ? Lr.suppressed++ : (Lr.outliers++, (0, sr.o)("look", rr))
+     }
+     let rU = 0;
+ 
+     function aU(UU) {
+       rU += UU
+     }
+ 
+     function OU() {
+       const UU = rU;
+       return rU = 0, UU
+     }
+ 
+     function JU(UU) {
+       return mU.add(UU), () => {
+         mU.delete(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L303-L305` → after: `L315-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L315-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L315-L319) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L303-L305)

```diff
-       eventOutlier(rr) {
-         const Lr = this.tally;
-         Lr.eventLines >= 10 ? Lr.suppressed++ : (Lr.eventLines++, (0, sr.o)("look", rr))
+     }
+ 
+     function GU(UU) {
+       return CU.add(UU), () => {
+         CU.delete(UU)
```

#### 22. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L307-L312` → after: `L321-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L321-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L321-L341) · [Before (L307-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L307-L312)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const rr = this.takes.look();
-         if (rr.length >= Rr) {
-           this.counted(Sr.d.stepsLost, rr[0]), this.counted(Sr.d.droppedCopies, rr[1]);
-           for (let Lr = Rr; Lr + Sr.e <= rr.length; Lr += Sr.e) this.record(rr, Lr)
+     }
+ 
+     function YU() {
+       PU = 0, pU = 0, nU = -1
+     }
+ 
+     function QU(UU, oU) {
+       if ("paced" === UU) return pU += oU, null;
+       if ("drawn" !== UU && "skipped" !== UU) return null;
+       const yU = oU + pU;
+       return pU = 0, yU
+     }
+ 
+     function AU(UU, oU, yU, RU) {
+       const DU = (0, qU.h)(oU),
+         VU = UU > 0 ? performance.now() : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L314-L317` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L343-L347) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L314-L317)

```diff
-         const Lr = this.takes.cameraSets();
-         if (Lr.length >= pr.b) {
-           this.counted(Sr.d.cameraSetsLost, Lr[0]);
-           for (let rr = pr.b; rr + pr.e <= Lr.length; rr += pr.e) Sr.l.cameraSet(Lr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(kr(Lr, rr)))
+       if (UU > 0 && aU(performance.now() - VU), null !== yU) {
+         for (const UU of TU) try {
+           UU(yU)
+         } catch (kU) {
+           RU(kU)
```

#### 24. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L320-L327` → after: `L351-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L351-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L351-L358) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L320-L327)

```diff
-       droppedCopy() {
-         this.counted(Sr.d.droppedCopies, 1)
-       }
-       counted(rr, Lr) {
-         if (0 === Lr) return;
-         if (Sr.l.change(rr, Lr), !this.topicOn) return;
-         const tr = this.tally;
-         rr === Sr.d.droppedCopies ? tr.dropped += Lr : rr === Sr.d.stepsLost ? tr.lost += Lr : tr.cameraSetsLost += Lr
+       if ("drawn" === oU) {
+         const UU = PU;
+         PU = 0;
+         for (const oU of hU) try {
+           oU(UU)
+         } catch (kU) {
+           RU(kU)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L329-L330` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L360-L363) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L329-L330)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       for (const qU of CU) try {
+         qU(UU, DU)
+       } catch (kU) {
+         RU(kU)
```

#### 26. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L336-L337` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L656) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L336-L337)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return ar ??= new Br, ar.start(rr, Lr), ar.record
+       qU = UU
```

#### 27. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L340-L342` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L659-L660) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L340-L342)

```diff
-     function Zr() {
-       var rr;
-       null === (rr = ar) || void 0 === rr || rr.endTake()
+     function DU(UU) {
+       qU === UU && (qU = null)
```

#### 28. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L347` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L665) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L347)

```diff
-       null === (rr = ar) || void 0 === rr || rr.droppedCopy()
+       null === (UU = qU) || void 0 === UU || UU()
```

#### 29. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L349` → after: `L667-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L667-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L667-L707) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L349)

```diff
-     async function wr(rr) {
+   },
+   6316: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       g: () => VU,
+       k: () => ZU
+     });
+     var qU = yU(3725),
+       RU = yU(3730);
+     const DU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function VU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !DU.has(UU.type))
+     }
+ 
+     function kU(UU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L351-L359` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L709-L713) · [Before (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L351-L359)

```diff
-       null === (Lr = ar) || void 0 === Lr || Lr.takeRecords();
-       const {
-         clientHintsRead: pr,
-         debugDeviceLines: sr
-       } = await tr.e(37).then((() => tr(35800)));
-       await pr, Sr.l.save({
-         ...rr,
-         device: sr()
-       })
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
+       let DU = 0;
+       for (const RU of MU.values()) DU |= RU;
+       return (0, RU.x)(UU, DU & UU)
```

#### 31. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L362` → after: `L716-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L716-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L716-L731) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L362)

```diff
-   6082: (rr, Lr, tr) => {
+   39834: (UU, oU, yU) => {
+     function qU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function RU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
+     }
+ 
+     function DU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function VU(UU) {
+       return qU(UU) || RU(UU) || DU(UU)
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L364-L396` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L733) · [Before (L364-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L364-L396)

```diff
-       Ab: () => hr,
-       B: () => Cr,
-       Bb: () => Xr,
-       Cb: () => Ar,
-       E: () => br,
-       Eb: () => Jr,
-       F: () => pr,
-       Fb: () => or,
-       J: () => Kr,
-       Jb: () => Wr,
-       Lb: () => Zr,
-       M: () => jr,
-       Nb: () => Yr,
-       Ob: () => Er,
-       P: () => Ur,
-       Pb: () => Pr,
- ... (17 more removed lines; see GitHub link above)
+       d: () => VU,
```

#### 33. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L398-L401` → after: `L735-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L735-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L735-L764) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L398-L401)

```diff
-       hb: () => er,
-       ic: () => zr,
-       j: () => xr,
-       lb: () => ar,
+       i: () => DU,
+       m: () => RU
+     })
+   },
+   39831: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU
+     });
+     var qU = yU(39834),
+       RU = yU(11120);
+     const DU = [],
+       VU = [],
+       kU = [],
+       MU = [];
+     for (const nU of Object.keys(RU.m))(0, qU.f)(nU) ? DU.push(nU) : (0, qU.m)(nU) && VU.push(nU), (0, qU.i)(nU) && kU.push(nU), (nU.includes(" Bed Head") || nU.includes(" Strongbed Head")) && MU.push(nU);
+     const ZU = {
+ ... (14 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L403-L412` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L766-L767) · [Before (L403-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L403-L412)

```diff
-       p: () => Br,
-       pb: () => Fr,
-       q: () => fr,
-       rb: () => nr,
-       tb: () => Dr,
-       u: () => Gr,
-       ub: () => ir,
-       v: () => lr,
-       wb: () => Tr,
-       z: () => cr
+       n: () => qU,
+       o: () => kU
```

#### 35. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L414-L945` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/113.js#L769-L790) · [Before (L414-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/113.js#L414-L945)

```diff
-     const pr = 32,
-       sr = 33.333333333333336,
-       Kr = {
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
- ... (516 more removed lines; see GitHub link above)
+     let qU = function(UU) {
+         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
+       }({}),
+       RU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
+       }({}),
+       DU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
+       }({}),
+       VU = function(UU) {
+         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
+       }({}),
+       kU = function(UU) {
+         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
+       }({}),
+       MU = function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L131` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L4-L54) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L4-L131)

```diff
-   52908: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       DOCS_AGENT_PART_CHARS: () => WL.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => WL.i,
-       DOCS_LLMS_TXT_PATH: () => WL.l,
-       DOCS_LLMS_TXT_URL: () => WL.m,
-       ROOT_LLMS_TXT_PATH: () => WL.n,
-       allGamemodeSettings: () => pr.b,
-       arcadeModeStaticConfig: () => ar.b,
-       arenaStaticConfig: () => KL,
-       backroomsStaticConfig: () => sL.c,
-       battleBoxStaticConfig: () => SL,
-       bedwarsStaticConfig: () => Yr.c,
-       bloxdAggregatorConfig: () => br.e,
-       bloxdPreprodAggregatorConfig: () => kr.b,
-       bloxdStagingAggregatorConfig: () => Sr.b,
- ... (112 more removed lines; see GitHub link above)
+   6298: (UU, oU, yU) => {
+     yU.d(oU, {
+       $: () => nU,
+       C: () => rU,
+       Cb: () => uU,
+       Eb: () => SU,
+       F: () => VU,
+       Fb: () => IU,
+       G: () => kU,
+       Hb: () => zU,
+       K: () => qU,
+       Lb: () => gU,
+       Mb: () => vU,
+       O: () => DU,
+       Qb: () => wU,
+       R: () => lU,
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L133-L186` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L56-L697) · [Before (L133-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L133-L186)

```diff
-     var pr = tr(906),
-       sr = tr(38698),
-       Kr = tr(1187),
-       Cr = tr(1207),
-       br = tr(1178),
-       kr = tr(1166),
-       Sr = tr(1173),
-       Rr = tr(1164),
-       Nr = tr(1161),
-       yr = tr(908),
-       qr = tr(936),
-       Br = tr(912),
-       ar = tr(916),
-       er = tr(923),
-       Zr = tr(931),
-       vr = tr(944),
- ... (38 more removed lines; see GitHub link above)
+     const qU = 32,
+       RU = 33.333333333333336,
+       DU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (626 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L188-L400` → after: `L699-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L699-L715) · [Before (L188-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L188-L400)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       CL = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (197 more removed lines; see GitHub link above)
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       nU = 16,
+       TU = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       hU = 3,
+       PU = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L416-L417` → after: `L719-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L719-L755) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L416-L417)

```diff
-       return rr.map((rr => `<p>${(0,uL.i)(rr)}</p>`)).join("")
-     }
+       return (UU.nametagsHidden ? rU.NametagsHidden : 0) | (UU.crouchToggle ? rU.CrouchToggle : 0) | (UU.bhopDisabled ? rU.BhopDisabled : 0) | (UU.disableBobbing ? rU.DisableBobbing : 0) | (UU.hitFreezeOff ? rU.HitFreezeOff : 0) | (UU.hitFreezeFull ? rU.HitFreezeFull : 0) | (null … [truncated]
+     }
+     const mU = {
+         Flags: 0,
+         PhysicsVersion: 1,
+         InbuiltOverwritten: 2,
+         AltComplete: 3,
+         ProbeUsedProp: 4
+       },
+       CU = {
+         Ready: 1,
+         SendFnReplaced: 2,
+         Butto: 4,
+         IdentityChanged: 32,
+         CheckFuncHit: 128,
+         OriginStackHit: 256
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L420-L450` → after: `L758-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L758-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L758-L959) · [Before (L420-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L420-L450)

```diff
-       return `<ul>${rr.map((rr=>`<li>${rr}</li>`)).join("")}</ul>`
-     }
- 
-     function iL(rr) {
-       return FL(rr.map(uL.i))
-     }
- 
-     function nL(rr, Lr) {
-       return FL(rr.similarGames.map((rr => {
-         var tr, sr;
-         const Kr = null !== (tr = null === (sr = HL.d[rr]) || void 0 === sr ? void 0 : sr.name) && void 0 !== tr ? tr : Lr(pr.b[rr].title);
-         return `<a href="${(0,uL.i)((0,uL.x)(rr))}">${(0,uL.i)(Kr)}</a>`
-       })))
-     }
-     async function DL(rr, Lr) {
-       const tr = (0, uL.C)(rr);
- ... (15 more removed lines; see GitHub link above)
+       const oU = {
+         off: 0,
+         lit: PU.CellLight,
+         all: PU.CellLight | PU.CellLightUnlit
+       } [UU.cellLight];
+       return (UU.showFog ? PU.ShowFog : 0) | (UU.lighting ? PU.Lighting : 0) | (UU.chunkFade ? PU.ChunkFade : 0) | oU
+     }
+     const sU = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       rU = {
+         NametagsHidden: 1,
+ ... (186 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L452` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L961) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L452)

```diff
-   6098: (rr, Lr, tr) => {
+   6290: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L454-L463` → after: `L963-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L963-L965) · [Before (L454-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L454-L463)

```diff
-       e: () => sr,
-       i: () => kr,
-       l: () => Kr,
-       m: () => Cr,
-       n: () => br,
-       o: () => er,
-       p: () => Rr,
-       t: () => Nr,
-       w: () => ar,
-       y: () => qr
+       b: () => VU,
+       f: () => DU,
+       h: () => RU
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L465-L470` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L967) · [Before (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L465-L470)

```diff
-     var pr = tr(1807);
-     const sr = 24e3,
-       Kr = "/docs/llms.txt",
-       Cr = `${pr.b}${Kr}`,
-       br = "/llms.txt",
-       kr = "/docs/llms-full.txt";
+     var qU = yU(6296);
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L473` → after: `L970-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L970-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L970-L982) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L473)

```diff
-       return rr || "index"
+       return "none" !== UU
+     }
+ 
+     function DU(UU, oU) {
+       if (!UU) return "none";
+       switch (oU) {
+         case qU.gb.Drawn:
+           return "drawn";
+         case qU.gb.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L477-L513` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/114.js#L986) · [Before (L477-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/114.js#L477-L513)

```diff
-       return `/docs/${Sr(rr)}.md`
-     }
- 
-     function Nr(rr, Lr) {
-       return `/docs/${Sr(rr)}/${Lr+1}.md`
-     }
-     const yr = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function qr(rr) {
-       const Lr = yr.exec(rr);
-       return null === Lr ? null : {
-         name: Lr[1],
-         part: void 0 === Lr[2] ? null : Number(Lr[2])
-       }
-     }
-     const Br = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- ... (21 more removed lines; see GitHub link above)
+       return "drawn" === UU
```
