# Changed — Bundle Modifications Report (Part 017 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `17 / 85` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 26. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L414-L426` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L700-L701) · [Before (L414-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L414-L426)

```diff
-       let {
-         endsAt: Lb,
-         className: Qb,
-         children: Yb
-       } = bb;
-       return (0, Xb.jsxs)("span", {
-         className: Hb()("NewPlayerDealClock", Qb),
-         children: [(0, Xb.jsx)(mb.b, {
-           name: "hourglass"
-         }), (0, Xb.jsx)(fb.e, {
-           toTime: Lb
-         }), Yb]
-       })
+       let [JP, RP] = PP;
+       return JP + Math.random() * (RP - JP)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L430-L490` → after: `L705-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L705-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L705-L765) · [Before (L430-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L430-L490)

```diff
-       let {
-         offered: Lb,
-         needsLogin: Qb,
-         busy: Yb,
-         highlight: Vb,
-         lit: fb,
-         onBuy: mb
-       } = bb;
-       const {
-         t: Gb
-       } = (0, Sb.F)(), {
-         pack: Tb
-       } = Lb, kb = (0, Fb.f)(Lb.package);
-       return (0, Xb.jsxs)("div", {
-         className: Hb()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Vb
- ... (45 more removed lines; see GitHub link above)
+       return PP[Math.floor(Math.random() * PP.length)]
+     }
+     class uP {
+       constructor(PP, JP) {
+         var RP, AP, fP;
+         this.canvas = PP, this.options = JP, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const JP = Math.min(PP - this.lastAt, 50);
+           this.lastAt = PP, this.spawnLingering(JP), this.step(JP), this.draw();
+           const RP = PP < this.embersUntil || PP < this.rainUntil;
+           this.frame = this.particles.length > 0 || RP ? requestAnimationFrame(this.cg) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = PP.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JP.phone ? 1.5 : 2), this.sprites = (RP = JP.wrap, AP = KP[JP.tier], fP = this.scale, {
+           burst: tP[RP](fP),
+           spark: UP(AP, fP),
+           rain: [MP("#ffc83d", fP, 16), QP("#ffc83d", fP), QP("#fff1b8", fP)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L492-L493` → after: `L767-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L767-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L767-L885) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L492-L493)

```diff
-         })]
-       })
+         }
+       }
+       burst(PP, JP, RP, AP) {
+         const fP = bP[this.options.wrap];
+         for (let sP = 0; sP < this.count(RP); sP++) {
+           const RP = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             sP = VP(fP.speed);
+           this.add({
+             sprite: EP(this.sprites.burst),
+             x: PP + 30 * (Math.random() - .5),
+             y: JP,
+             vx: Math.cos(RP) * sP,
+             vy: Math.sin(RP) * sP,
+             gravity: fP.gravity,
+             drag: fP.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L498-L504` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L896) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L498-L504)

```diff
-         view: Lb,
-         needsLogin: Qb,
-         busy: Vb,
-         highlight: rb,
-         lit: fb = !1,
-         limitBelow: mb = !0,
-         onBuy: Ab
+         request: JP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L508-L515` → after: `L900-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L900-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L900-L1121) · [Before (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L508-L515)

```diff
-       } = (0, Sb.F)();
-       return (0, Xb.jsxs)("div", {
-         className: Hb()("NewPlayerDealPacks", Lb.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Lb.packs.map(((bb, Lb) => (0, Xb.jsxs)(Yb.Fragment, {
-           children: [Lb > 0 && (0, Xb.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, Xb.jsx)("i", {})
+       } = (0, SP.A)(), {
+         userContext: fP
+       } = (0, pP.e)(), {
+         gift: HP,
+         preview: DP
+       } = JP, {
+         isTouchScreen: TP
+       } = (0, GP.q)(["isTouchScreen"]), hP = function(PP) {
+         var JP;
+         const RP = kP.j.find((JP => JP.id === PP));
+         return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : "classic"
+       }(HP.wrap), aP = (OP = HP.gems) >= qP[3] ? 3 : OP >= qP[2] ? 2 : 1;
+       var OP;
+       const rP = `${hP}:t${aP}`,
+         [XP] = (0, AP.useState)((() => function(PP, JP) {
+           const [RP] = PP.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L517-L523` → after: `L1123-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1123-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1123-L1132) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L517-L523)

```diff
-             offered: bb,
-             needsLogin: Qb,
-             busy: Vb,
-             highlight: rb === bb.pack.packageId,
-             lit: fb,
-             onBuy: () => {
-               Ab(bb)
+             gift: HP,
+             shown: "card" === NP || "done" === NP
+           }), "done" !== NP && (0, LP.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": RP("giftOpening:tapToOpen"),
+             onClick: () => {
+               var PP;
+               ("wait" !== NP || wJ) && (null === (PP = EP.current) || void 0 === PP || PP.tap())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L526-L532` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1149) · [Before (L526-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L526-L532)

```diff
-         }, bb.pack.packageId))), mb && (0, Xb.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, Xb.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: Fb("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L536` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1153) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L536)

```diff
-   36929: (bb, Lb, Qb) => {
+   37190: (PP, JP, RP) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L538-L539` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1155) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L538-L539)

```diff
-       c: () => xb,
-       g: () => Pb
+       d: () => sP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L541-L559` → after: `L1157-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1157-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1157-L1185) · [Before (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L541-L559)

```diff
-     Qb(36920);
-     var Yb = Qb(4216),
-       Vb = Qb(1852),
-       Hb = Qb(4208),
-       Sb = Qb(4255),
-       rb = Qb(4280),
-       fb = Qb(4237),
-       mb = Qb(1477),
-       Ab = Qb(1694),
-       Fb = Qb(1400),
-       wb = Qb(1811),
-       Xb = Qb(1729),
-       Gb = Qb(3785),
-       Tb = Qb(4155),
-       kb = Qb(4107),
-       ib = Qb(4111),
- ... (3 more removed lines; see GitHub link above)
+     const AP = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       fP = {
+         ...AP,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       sP = {
+         player: AP,
+         store: fP,
+         showcase: {
+           ...fP,
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L561-L565` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1187-L1188) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L561-L565)

```diff
-     function sb(bb, Lb) {
-       null !== bb && (0, kb.p)(bb) || ((0, Vb.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Lb.pack.packageId}`
-       }), null !== bb && (0, kb.w)(bb), xb(Lb.pack.gems))
+     function sP(PP) {
+       return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L568-L576` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1191-L1193) · [Before (L568-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L568-L576)

```diff
-     function xb(bb) {
-       Ab.NotificationProvider.showCustomPopup({
-         body: Lb => (0, lb.jsx)(zb, {
-           gems: bb,
-           close: Lb
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+     function SP(PP, JP) {
+       const RP = sP(JP);
+       return String(RP) === String(PP.gM) ? PP.gM : RP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L580-L603` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1197) · [Before (L580-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L580-L603)

```diff
-       let {
-         gems: Lb,
-         close: Qb
-       } = bb;
-       const {
-         t: Yb
-       } = (0, mb.F)();
-       return (0, lb.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, lb.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, lb.jsx)(Xb.b, {
-             name: "circle-check"
-           }), (0, lb.jsx)(Gb.d, {
-             amount: Lb
-           }), (0, lb.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L606-L651` → after: `L1201-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1201-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1201-L1408) · [Before (L606-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L606-L651)

```diff
-     function Pb(bb) {
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: Qb
-       } = (0, Fb.e)(), Vb = (bb, Qb) => {
-         Lb(), (0, Hb.b)(bb, Qb, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: rb,
-         notice: mb,
-         buy: Ab
-       } = (0, Sb.b)(Vb), wb = (0, fb.usePageBillingEligible)(Qb), Xb = (0, ib.k)(), Gb = null === Xb ? !wb : Xb.guest && !Qb.isLoggedIn();
-       return {
-         purchaseUnderWay: rb,
-         notice: mb,
- ... (30 more removed lines; see GitHub link above)
+     function wP() {
+       return (0, fP.h)().physics[lP][1]
+     }
+   },
+   4e4: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => YP
+     });
+     var AP = RP(40004),
+       fP = RP(898),
+       sP = RP(6921),
+       SP = RP(40009),
+       GP = RP(40015),
+       lP = RP(40080),
+       wP = RP(40022),
+       IP = RP(467),
+ ... (192 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L653-L654` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1410) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L653-L654)

```diff
-             }(bb, Qb, Hb)
-           })) : Gb ? Vb(Hb.pack.packageId, null) : sb((0, kb.d)(Qb), Hb)
+             })) return hP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L658-L659` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/252.js#L1462) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/252.js#L658-L659)

```diff
-   },
-   36920: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L395) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/253.js#L4)

```diff
-   36931: (bb, Lb, Qb) => {
+   39991: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => RJ
+     });
+     var AP = RP(71);
+     const fP = "newPlayerDeal",
+       sP = 36e5,
+       SP = [4, 12, 20, 20, 30];
+     const GP = 12 * sP;
+ 
+     function lP(PP) {
+       return PP - GP
+     }
+ 
+     function wP(PP, JP, RP) {
+       const AP = lP(RP);
+ ... (376 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L6` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/253.js#L397-L398) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/253.js#L6)

```diff
-       d: () => Yb
+       d: () => yP,
+       g: () => pP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L9` → after: `L400-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L400-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/253.js#L400-L659) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/253.js#L8-L9)

```diff
-     const Yb = 10
-   }
+     RP(37202);
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(1784),
+       lP = RP(4194),
+       wP = RP(1706),
+       IP = RP(3825),
+       gP = RP(4502),
+       jP = RP(2876),
+       vP = RP(1536);
+ 
+     function yP(PP) {
+       let {
+         endsAt: JP,
+ ... (244 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [253, 254];
+ export const ids = [254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/254.js#L4)

```diff
-   39643: (bb, Lb, Qb) => {
+   37218: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L6-L243` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/254.js#L6) · [Before (L6-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/254.js#L6-L243)

```diff
-       b: () => kb,
-       c: () => Xb,
-       d: () => Tb
-     });
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(39660),
-       Sb = Qb(39652),
-       rb = Qb(39673),
-       fb = Qb(1477),
-       mb = Qb(39645),
-       Ab = Qb(39669),
-       Fb = Qb(1569);
- 
-     function wb(bb) {
-       let {
- ... (222 more removed lines; see GitHub link above)
+       e: () => AP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [253, 255];
+ export const ids = [254, 255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L4)

```diff
-   45116: (bb, Lb, Qb) => {
+   39909: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L7-L10` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L7-L10) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L7-L10)

```diff
-       g: () => Fb
-     });
-     Qb(45118);
-     var Yb = Qb(1385),
+       g: () => vP,
+       h: () => zP
+     });
+     var AP = RP(1337),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L12-L32` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L12-L23) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L12-L32)

```diff
-       Hb = Qb(1477),
-       Sb = Qb(39645),
-       rb = Qb(45109),
-       fb = Qb(39669),
-       mb = Qb(45126),
-       Ab = Qb(1569);
- 
-     function Fb() {
-       const {
-         t: bb
-       } = (0, Hb.F)();
-       return (0, Ab.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: bb("achievements:unverifiedHint"),
-         children: bb("achievements:unverified")
-       })
- ... (5 more removed lines; see GitHub link above)
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(39937),
+       lP = RP(1442),
+       wP = RP(39917),
+       IP = RP(39930),
+       gP = RP(1536);
+ 
+     function jP(PP) {
+       let {
+         achievementKey: JP,
+         unlockedAt: RP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L37-L70` → after: `L28-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L28-L46) · [Before (L37-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L37-L70)

```diff
-       } = (0, Hb.F)(), Sb = Yb.code, rb = (0, mb.g)(Lb);
-       return (0, Ab.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, Ab.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === rb.length ? Qb("achievements:creatorGamesEmpty") : Qb("achievements:creatorGamesNotice")
-         }), rb.map((bb => (0, Ab.jsxs)("section", {
-           className: Vb()("AchievementCreatorGame", {
-             Current: bb.current
-           }),
-           children: [(0, Ab.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, Ab.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: bb.name
-             }), (0, Ab.jsx)(Fb, {}), (0, Ab.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
+       if (!GP || !jP) return null;
+       const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
+       return (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: vP,
+         children: (0, gP.jsx)(wP.b, {
+           scope: GP.scope,
+           id: GP.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function vP(PP) {
+       var JP;
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L74-L86` → after: `L50-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L50-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L50-L157) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L74-L86)

```diff
-       } = (0, Hb.F)();
-       return 0 === (0, mb.g)(Lb).length ? null : (0, Ab.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, Ab.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Qb("achievements:creatorGames")
-         }), (0, Ab.jsx)(wb, {
-           snapshot: Lb
-         })]
-       })
-     }
- 
-     function Gb(bb) {
+       } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
+       if (null !== RP.achKey && !sP) return null;
+       const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
+         achievementKey: RP.achKey,
+         unlockedAt: RP.achUnlockedAt
+       }) : (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: fP("achievements:secretTitle"),
+         children: (0, gP.jsx)(yP, {
+           scope: RP.achScope
+         })
+       });
+       return AP ? (0, gP.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (JP = null === sP || void 0 === sP ? void 0 : sP.title) && void 0 !== JP ? JP : fP("achievements:secretTitle"),
+ ... (92 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L93` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L164-L166) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L93)

```diff
-       } = (0, Hb.F)(), mb = null === Lb.unlockedAt;
+       } = (0, fP.A)();
+       if (!AP.d && 0 === RP.achShowcase.length) return null;
+       const gP = (0, AP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L95-L120` → after: `L168-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L168-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L168-L178) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L95-L120)

```diff
-         className: Vb()("AchievementRow", {
-           Locked: mb
-         }),
-         children: [(0, Ab.jsx)(Sb.c, {
-           className: "AchievementRowIcon",
-           scope: Lb.scope,
-           id: Lb.id,
-           locked: mb
-         }), (0, Ab.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Ab.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: Lb.title
-           }), (0, Ab.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: Lb.description
- ... (10 more removed lines; see GitHub link above)
+         className: "ProfileCardAchievements",
+         children: [AP.d && (0, IP.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, GP.Q)(lP, wP.code, gP),
+           style: {
+             color: (0, AP.h)(gP.level)
+           },
+           children: [(0, IP.jsx)(sP.b, {
+             name: "trophy"
+           }), lP("achievements:accountLevel", {
+             level: gP.level.toLocaleString(wP.code)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L126` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L187) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L126)

```diff
-   45091: (bb, Lb, Qb) => {
+   39945: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L129-L396` → after: `L191-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L191-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L191-L202) · [Before (L129-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L129-L396)

```diff
-       h: () => rb
-     });
-     var Yb = Qb(39650),
-       Vb = Qb(1477),
-       Hb = Qb(39669),
-       Sb = Qb(1569);
- 
-     function rb(bb) {
-       return `AchievementDifficulty-${bb}`
-     }
- 
-     function fb(bb) {
-       let {
-         difficulty: Lb,
-         labelShown: Qb = !0
-       } = bb;
- ... (252 more removed lines; see GitHub link above)
+       f: () => gP,
+       h: () => wP,
+       k: () => SP,
+       l: () => GP
+     });
+     var AP = RP(39921),
+       fP = RP(4067),
+       sP = RP(4063);
+ 
+     function SP(PP) {
+       return PP.achRecent.length > 0 || PP.achSets.some((PP => PP.achUnlocked > 0))
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L400-L421` → after: `L206-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L206-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L206-L216) · [Before (L400-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L400-L421)

```diff
-       const Yb = null !== (Qb = (0, Gb.b)(Lb.companions, bb)) && void 0 !== Qb ? Qb : null,
-         Vb = (0, eb.d)(Lb, bb);
-       if (Vb) {
-         const {
-           scope: Lb,
-           id: Qb,
-           title: Hb,
-           description: Sb,
-           gameName: rb
-         } = Vb;
-         return {
-           key: bb,
-           scope: Lb,
-           id: Qb,
-           title: Hb,
-           description: Sb,
- ... (6 more removed lines; see GitHub link above)
+       return JP || (null !== (RP = PP.achXp) && void 0 !== RP ? RP : 0) > 0 || SP(PP)
+     }
+ 
+     function lP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.g;
+       const RP = [],
+         SP = [];
+       let GP = 0;
+       for (const AP of PP) {
+         const PP = JP.getDefinition(AP);
+         PP && (JP.isClaimableIn(AP, []) ? (RP.push(AP), GP += (0, fP.hb)(PP)) : SP.push((0, sP.i)(AP).scope))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L423-L464` → after: `L218-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L218-L224) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L423-L464)

```diff
-       const Hb = (0, Tb.n)(bb),
-         Sb = kb.e.getDefinition(bb);
-       return Hb && Sb ? {
-         key: bb,
-         scope: Hb.scope,
-         id: Hb.name,
-         title: Sb.title,
-         description: Sb.description,
-         difficulty: (0, ib.K)(Sb),
-         claimXp: (0, ib._)(Sb),
-         reward: kb.e.getReward(bb),
-         creatorGameName: null,
-         companion: Yb
-       } : (console.warn(`No achievement ${bb} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === RP.length && 0 === SP.length) return null;
+       const lP = new Set(SP);
+       return {
+         keys: RP,
+         xp: GP,
+         inGames: SP.length,
+         inGameScope: 1 === lP.size ? [...lP][0] : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L466-L709` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L226-L238) · [Before (L466-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L466-L709)

```diff
-       const rb = function(bb, Lb, Qb, Yb) {
-           const Vb = Qb.filter((bb => Yb.unclaimed.includes(bb.key)));
-           let Hb = 0;
-           for (const fb of Vb) Hb += fb.claimXp;
-           const Sb = bb => Yb.rewardScopes.includes(bb.scope),
-             [rb] = Vb;
-           if (1 === Vb.length && rb.reward && !Sb(rb)) return (0, Jb.I)(bb, Lb, Hb, [rb.reward], rb.scope);
-           const mb = (0, fb.g)(Vb.map((bb => Sb(bb) ? bb.reward : null)));
-           return (0, Jb.I)(bb, Lb, Hb, mb, null)
-         }(bb, Lb, Yb, Vb),
-         mb = Hb && null !== rb ? bb("achievements:toastToClaim", {
-           what: rb
-         }) : rb;
-       if ("backfill" === Qb.kind) return {
-         name: (0, Jb.D)(bb, Lb, Qb.backfill.scope, Qb.backfill.keys),
-         happened: null,
- ... (228 more removed lines; see GitHub link above)
+     }
+ 
+     function wP(PP) {
+       return PP.achSets.filter((PP => PP.achScope !== fP.nb && PP.achUnlocked > 0)).sort(((PP, JP) => JP.achUnlocked - PP.achUnlocked || JP.achUnlocked / JP.achTotal - PP.achUnlocked / PP.achTotal))
+     }
+     const IP = 4;
+ 
+     function gP(PP) {
+       return PP > IP + 1 ? IP : PP
+     }
+ 
+     function jP(PP) {
+       return PP.achRecent.filter((JP => null === JP.achKey || !PP.achShowcase.includes(JP.achKey)))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L712` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L241) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L712)

```diff
-   45064: (bb, Lb, Qb) => {
+   37218: (PP, JP, RP) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L1077-L1078` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/255.js#L246) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/255.js#L1077-L1078)

```diff
-   },
-   45118: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [253, 256];
+ export const ids = [254, 256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L11)

```diff
-   54656: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       GameAchievementsPanel: () => pb,
-       default: () => Kb
-     });
-     Qb(39640);
-     var Yb = Qb(73),
-       Vb = Qb(1385),
+   45535: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => vP,
+       e: () => gP
+     });
+     RP(45539);
+     var AP = RP(1337),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L13-L34` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L12-L19) · [Before (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L13-L34)

```diff
-       Sb = Qb(1360),
-       rb = Qb(39652),
-       fb = Qb(45054),
-       mb = Qb(1477),
-       Ab = Qb(45042),
-       Fb = Qb(1811),
-       wb = Qb(1729),
-       Xb = Qb(45064),
-       Gb = Qb(45109),
-       Tb = (Qb(45118), Qb(39650)),
-       kb = Qb(39645),
-       ib = Qb(45091),
-       ab = Qb(45099),
-       lb = Qb(45114),
-       Nb = Qb(39669),
-       sb = Qb(1569);
- ... (6 more removed lines; see GitHub link above)
+       sP = RP(1442),
+       SP = RP(39917),
+       GP = RP(45524),
+       lP = RP(39930),
+       wP = RP(45545),
+       IP = RP(1536);
+ 
+     function gP() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L37-L44` → after: `L22-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L22-L28) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L37-L44)

```diff
-       } = (0, mb.F)(), Vb = (0, Nb.q)(Yb, Lb);
-       return null !== Vb && (0, sb.jsx)("span", {
-         className: Hb()("AchievementProgressNote", Qb),
-         title: Yb("achievements:progressLimitDetail"),
-         children: Vb
-       })
-     }
-     var zb = Qb(45078);
+       } = (0, sP.A)();
+       return (0, IP.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: PP("achievements:unverifiedHint"),
+         children: PP("achievements:unverified")
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L48-L49` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L32) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L48-L49)

```diff
-         view: Lb,
-         context: Qb
+         snapshot: JP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L54-L56` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L37) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L54-L56)

```diff
-       } = (0, mb.F)(), Sb = null === Lb.unlockedAt, rb = (0, Nb.j)(Yb, Lb), fb = Sb || Lb.toClaim ? (0, Nb.M)(Yb, Vb.code, Lb.xp) : null, Ab = Qb.rarities.get(Lb.key), Fb = (0, ab.j)(Yb, Vb.code, Lb, Date.now()), Xb = null === Qb.claims && Lb.scope !== Tb.db ? Yb("achievements:cl … [truncated]
-         game: (0, Nb.u)(Yb, Lb.scope)
-       }) : Yb("achievements:toClaimTag");
+       } = (0, sP.A)(), SP = AP.code, GP = (0, wP.e)(JP);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L58-L68` → after: `L39-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L39-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L39-L46) · [Before (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L58-L68)

```diff
-         className: Hb()("AchievementRow", (0, ib.h)(Lb.difficulty), {
-           Locked: Sb
-         }),
-         children: [(0, sb.jsx)(kb.c, {
-           className: "AchievementRowIcon",
-           scope: Lb.scope,
-           id: Lb.id,
-           locked: Sb,
-           hidden: Lb.hidden
-         }), (0, sb.jsxs)("div", {
-           className: "AchievementRowBody",
+         className: "AchievementCreatorGames",
+         children: [(0, IP.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === GP.length ? RP("achievements:creatorGamesEmpty") : RP("achievements:creatorGamesNotice")
+         }), GP.map((PP => (0, IP.jsxs)("section", {
+           className: fP()("AchievementCreatorGame", {
+             Current: PP.current
+           }),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L70-L82` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L48-L59) · [Before (L70-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L70-L82)

```diff
-             className: "AchievementRowHeading",
-             children: [(0, sb.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Nb.B)(Yb, Lb), Lb.tier && (0, sb.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Nb.w)(Yb, Lb.tier),
-                 children: `${(0,zb.t)(Lb.tier.index)}/${(0,zb.t)(Lb.tier.count)}`
-               })]
-             }), null !== fb && (0, sb.jsx)("span", {
-               className: "AchievementRowXp",
-               children: fb
-             }), (0, sb.jsx)(ib.e, {
-               difficulty: Lb.difficulty
+             className: "AchievementCreatorGameHeading",
+             children: [(0, IP.jsx)("span", {
+               className: "AchievementCreatorGameName",
+               children: PP.name
+             }), (0, IP.jsx)(gP, {}), (0, IP.jsx)("span", {
+               className: "AchievementCreatorGameCount",
+               children: null === PP.total ? RP("achievements:creatorUnlockedCount", {
+                 count: PP.unlocked.toLocaleString(SP)
+               }) : RP("achievements:unlockedCount", {
+                 unlocked: PP.unlocked.toLocaleString(SP),
+                 total: PP.total.toLocaleString(SP)
+               })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L84-L87` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L61) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L84-L87)

```diff
-           }), rb && (0, sb.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: rb
-           }), (0, sb.jsx)(xb, {
+           }), PP.achievements.map((PP => (0, IP.jsx)(yP, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L89-L113` → after: `L63-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L63-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L63-L81) · [Before (L89-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L89-L113)

```diff
-           }), (0, sb.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [Lb.progress && (0, sb.jsx)(Gb.c, {
-               value: Lb.progress.value,
-               target: Lb.progress.target
-             }), !Sb && (0, sb.jsx)("span", {
-               children: Yb("achievements:unlockedOn", {
-                 date: (0, Nb.d)(Vb.code, Lb.unlockedAt)
-               })
-             }), Lb.toClaim && (0, sb.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: Xb
-             }), null !== Fb && (0, sb.jsx)("span", {
-               children: Fb
-             }), Ab && (0, sb.jsx)(lb.c, {
-               rarity: Ab
- ... (9 more removed lines; see GitHub link above)
+           }, PP.key)))]
+         }, PP.scope)))]
+       })
+     }
+ 
+     function vP(PP) {
+       let {
+         snapshot: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, sP.A)();
+       return 0 === (0, wP.e)(JP).length ? null : (0, IP.jsxs)("section", {
+         className: "AchievementCreatorGamesSection",
+         children: [(0, IP.jsx)("h3", {
+           className: "AchievementCreatorGamesSectionTitle",
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L120` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L88) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L120)

```diff
-         secrets: Lb
+         view: JP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L125` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L93) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L125)

```diff
-       } = (0, mb.F)();
+       } = (0, sP.A)(), wP = null === JP.unlockedAt;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L127-L128` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L95-L98) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L127-L128)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, sb.jsx)(kb.c, {
+         className: fP()("AchievementRow", {
+           Locked: wP
+         }),
+         children: [(0, IP.jsx)(SP.b, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L130-L133` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L100-L102) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L130-L133)

```diff
-           scope: Lb[0].scope,
-           id: Lb[0].id,
-           locked: !0,
-           hidden: !0
+           scope: JP.scope,
+           id: JP.id,
+           locked: wP
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L138-L139` → after: `L107-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L107-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L107-L223) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L138-L139)

```diff
-             children: 1 === Lb.length ? Qb("achievements:secretCountOne") : Qb("achievements:secretCountMany", {
-               count: Lb.length.toLocaleString(Yb.code)
+             children: JP.title
+           }), (0, IP.jsx)("span", {
+             className: "AchievementRowDescription",
+             children: JP.description
+           }), (0, IP.jsxs)("div", {
+             className: "AchievementRowMeta",
+             children: [JP.progress && (0, IP.jsx)(GP.b, {
+               value: JP.progress.value,
+               target: JP.progress.target
+             }), null !== JP.unlockedAt && (0, IP.jsx)("span", {
+               children: RP("achievements:unlockedOn", {
+                 date: (0, lP.c)(AP.code, JP.unlockedAt)
+               })
+             })]
+           })]
+         })]
+ ... (101 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L141-L149` → after: `L225-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L225-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L225-L240) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L141-L149)

```diff
-           }), (0, zb.l)(Lb).map((bb => {
-             let [Lb, Vb] = bb;
-             return (0, sb.jsx)("span", {
-               className: "AchievementRowDescription",
-               children: 1 === Vb ? Qb("achievements:secretHint", {
-                 hint: Lb
-               }) : Qb("achievements:secretHintShared", {
-                 hint: Lb,
-                 count: Vb.toLocaleString(Yb.code)
+           }), (0, gP.jsx)("feMorphology", {
+             in: "SourceAlpha",
+             operator: "dilate",
+             radius: 8,
+             result: "outline"
+           }), RP ? (0, gP.jsxs)(gP.Fragment, {
+             children: [(0, gP.jsx)("feComposite", {
+               in: "outline",
+               in2: "art",
+               operator: "out",
+               result: "ring"
+             }), (0, gP.jsx)("feComponentTransfer", {
+               in: "art",
+               children: (0, gP.jsx)("feFuncA", {
+                 type: "linear",
+                 slope: .55
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L151-L152` → after: `L242-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L242-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L242-L258) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L151-L152)

```diff
-             }, Lb)
-           }))]
+             }), (0, gP.jsx)("feComposite", {
+               in2: "ring",
+               operator: "over"
+             })]
+           }) : (0, gP.jsx)("feComposite", {
+             in: "art",
+             in2: "outline",
+             operator: "over"
+           })]
+         }, GP), (0, gP.jsx)("image", {
+           href: JP,
+           width: yP,
+           height: yP,
+           filter: `url(#${GP})`,
+           onError: () => {
+             SP(!0)
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L156-L160` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L262) · [Before (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L156-L160)

```diff
-     var Jb = Qb(39688);
-     const eb = 6;
- 
-     function Kb(bb) {
-       var Lb;
+     const xP = (0, AP.memo)((function(PP) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L162-L163` → after: `L264-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L264-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L264-L269) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L162-L163)

```diff
-         gameNameWithVariation: Qb,
-         inEventPanel: Yb
+         scope: JP,
+         id: RP,
+         locked: AP,
+         hidden: fP = !1,
+         lockBadge: lP = !0,
+         className: wP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L165-L170` → after: `L271-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L271-L279) · [Before (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L165-L170)

```diff
-       const Vb = function(bb) {
-           var Lb;
-           return null !== (Lb = rb.e.getAchievementSetsForGame((0, Sb.e)(bb, !0))[0]) && void 0 !== Lb ? Lb : null
-         }(Qb),
-         Hb = (0, Jb.h)(Vb && {
-           achScope: Vb.scope
+       const jP = vP(fP ? null : JP),
+         yP = jP && Object.hasOwn(jP, RP) ? jP[RP] : null,
+         zP = fP ? null : function(PP, JP) {
+           var RP, AP;
+           return null !== (RP = null === (AP = SP.g.getDefinition((0, GP.d)(PP, JP))) || void 0 === AP ? void 0 : AP.category) && void 0 !== RP ? RP : null
+         }(JP, RP);
+       return (0, gP.jsxs)("span", {
+         className: sP()("AchievementIcon", zP && `AchievementTile-${zP}`, wP, {
+           AchievementIconLocked: AP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L172-L178` → after: `L281-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L281-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L281-L307) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L172-L178)

```diff
-         mb = "loaded" === Hb.status ? Hb.response : null;
-       return Vb && null !== (null === mb || void 0 === mb ? void 0 : mb.achView) && (0, fb.g)(null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.achReleasedScopes) && void 0 !== Lb ? Lb : fb.e.releasedSets, Vb.scope) ? (0, sb.jsx)(pb, {
-         set: Vb,
-         response: mb,
-         inEventPanel: Yb
-       }) : null
-     }
+         "aria-hidden": "true",
+         children: [(0, gP.jsxs)("span", {
+           className: "AchievementIconFace",
+           children: [fP && (0, gP.jsx)("span", {
+             className: "AchievementIconSecretMark",
+             children: "?"
+           }), null !== yP && (0, gP.jsx)(pP, {
+             src: yP,
+             silhouette: AP
+           }, yP)]
+         }), AP && lP && (0, gP.jsx)("span", {
+           className: "AchievementIconLockBadge",
+           children: (0, gP.jsx)(IP.b, {
+             name: "lock"
+           })
+         })]
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L182-L184` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L311-L313) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L182-L184)

```diff
-         set: Lb,
-         response: Qb,
-         inEventPanel: Vb
+         value: JP,
+         target: RP,
+         compact: AP = !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L189-L212` → after: `L318-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L318-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L318-L324) · [Before (L189-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L189-L212)

```diff
-       } = (0, mb.F)(), [Tb, kb] = (0, Yb.useState)(!1), ib = (0, Yb.useMemo)((() => function(bb) {
-         var Lb, Qb, Yb, Vb, Hb, Sb, rb, mb;
-         return (0, Ab.d)({
-           hasRecord: null !== bb,
-           releasedScopes: null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.achReleasedScopes) && void 0 !== Lb ? Lb : fb.e.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (Qb = null === bb || void 0 === bb || null === (Yb = bb.achOwnSet) || void 0 === Yb ? void 0 : Yb.achUnlocks) && void 0 !== Qb ? Qb : {},
-           claims: null !== (Vb = null === bb || void 0 === bb || null === (Hb = bb.achOwnSet) || void 0 === Hb ? void 0 : Hb.achClaims) && void 0 !== Vb ? Vb : {},
-           counters: null !== (Sb = null === bb || void 0 === bb || null === (rb = bb.achOwnSet) || void 0 === rb ? void 0 : rb.achCounters) && void 0 !== Sb ? Sb : {},
-           showcase: null !== (mb = null === bb || void 0 === bb ? void 0 : bb.achView.achShowcase) && void 0 !== mb ? mb : [],
-           creatorGames: [],
-           creatorSet: null,
-           companions: {}
-         })
-       }(Qb)), [Qb]), ab = (0, zb.m)(ib, Lb), lb = ab.filter((bb => !bb.hidden)), Nb = ab.filter((bb => bb.hidden)), xb = (0, zb.r)(ib, Lb), Jb = {
- ... (8 more removed lines; see GitHub link above)
+       } = (0, sP.A)(), wP = GP("achievements:progress", {
+         value: JP.toLocaleString(lP.code),
+         target: RP.toLocaleString(lP.code)
+       });
+       return (0, SP.jsxs)("div", {
+         className: fP()("AchievementProgress", {
+           Compact: AP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L214-L230` → after: `L326-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L326-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L326-L583) · [Before (L214-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L214-L230)

```diff
-         children: (0, sb.jsxs)("div", {
-           className: "GameAchievementsPanelCard",
-           children: [(0, sb.jsxs)("div", {
-             className: "GameAchievementsPanelHeader",
-             children: [(0, sb.jsxs)("h2", {
-               className: "GameAchievementsPanelTitle",
-               children: [(0, sb.jsx)(wb.b, {
-                 name: "trophy"
-               }), Sb("achievements:tab")]
-             }), null !== Qb && xb.total > 0 && (0, sb.jsx)(Gb.c, {
-               value: xb.unlocked,
-               target: xb.total,
-               compact: !0
-             }), null === Qb && xb.total > 0 && (0, sb.jsx)("span", {
-               className: "GameAchievementsPanelCount",
-               children: Sb("achievements:gameToEarn", {
- ... (1 more removed lines; see GitHub link above)
+         children: [(0, SP.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": RP,
+           "aria-valuenow": JP,
+           "aria-valuetext": wP,
+           children: (0, SP.jsx)("div", {
+             className: "AchievementProgressBarFill",
+             style: {
+               width: `${Math.min(100,100*JP/RP)}%`
+             }
+           })
+         }), (0, SP.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: wP
+ ... (242 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L232-L248` → after: `L585-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L585-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L585-L599) · [Before (L232-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L232-L248)

```diff
-             })]
-           }), (0, sb.jsxs)("div", {
-             className: "GameAchievementsPanelList",
-             children: [(Tb ? lb : lb.slice(0, eb)).map((bb => (0, sb.jsx)(Pb, {
-               view: bb,
-               context: Jb
-             }, bb.key))), Tb && Nb.length > 0 && (0, sb.jsx)(gb, {
-               secrets: Nb
-             })]
-           }), Kb && (0, sb.jsx)(Fb.ab, {
-             className: "GameAchievementsPanelMore SmallTextLight",
-             onClick: () => {
-               kb(!Tb)
-             },
-             children: Tb ? Sb("achievements:showLess") : Sb("achievements:showAll", {
-               count: ab.length.toLocaleString(rb.code)
- ... (1 more removed lines; see GitHub link above)
+             }, JP)))]
+           }), (0, WP.jsx)(HP.e, {
+             action: gP ? {
+               label: SP("achievements:toastShow"),
+               answersToY: !0,
+               analyticsClick: {
+                 id: "achievements.toast_show",
+                 value: "click"
+               },
+               onClick: () => {
+                 NP(RP), sP()
+               }
+             } : null,
+             showKeys: fP,
+             hide: sP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L251` → after: `L602-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L602-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L602-L715) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L251)

```diff
-       })
+       },
+       isClaimable: PP => oP(PP, SP.achievementClientState.getSnapshot()),
+       show: NP
+     });
+     const FP = new class {
+       constructor(PP) {
+         this.options = PP, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(PP) {
+         const JP = [PP.onUnlock((PP => {
+           this.push(PP)
+         })), PP.onBackfill((PP => {
+           this.pushBackfill(PP)
+         })), PP.onClaimed((PP => {
+           this.pushClaimed(PP)
+         })), PP.subscribe((() => {
+ ... (98 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L254` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L718) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L254)

```diff
-   36931: (bb, Lb, Qb) => {
+   45476: (PP, JP, RP) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L256` → after: `L720-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L720-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L720-L1080) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L256)

```diff
-       d: () => Yb
+       c: () => gP,
+       d: () => wP,
+       g: () => vP
+     });
+     var AP = RP(71),
+       fP = RP(45433);
+ 
+     function sP(PP) {
+       let {
+         achRarities: JP
+       } = PP;
+       return new Map(Object.entries(JP).map((PP => {
+         let [JP, {
+           achPercent: RP,
+           achTier: AP
+         }] = PP;
+ ... (345 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L259` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/256.js#L1083-L1084) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/256.js#L259)

```diff
-   }
+   },
+   45539: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257, 652];
+ export const ids = [254, 257];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   56722: (bb, Lb, Qb) => {
+   55252: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L6)

```diff
-       CharacterCustomisationUI: () => mL
+       GameAchievementsPanel: () => mP,
+       default: () => WP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L14` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L9-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L14)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(3552),
-       Hb = Qb(5562),
-       Sb = Qb(5532),
-       rb = Qb(1400),
-       fb = Qb(1403),
-       mb = Qb(1385),
+     RP(39906);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L16-L135` → after: `L13-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L13-L28) · [Before (L16-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L16-L135)

```diff
-       Fb = Qb(773),
-       wb = Qb(717),
-       Xb = Qb(705),
-       Gb = Qb(1477),
-       Tb = Qb(2891),
-       kb = Qb(1933),
-       ib = Qb(4084),
-       ab = Qb(4089),
-       lb = Qb(2896),
-       Nb = Qb(4372),
-       sb = Qb(2476),
-       xb = Qb(1811),
-       zb = Qb(2823),
-       Pb = Qb(3738),
-       gb = Qb(23),
-       Jb = Qb(4161),
- ... (104 more removed lines; see GitHub link above)
+       SP = RP(1316),
+       GP = RP(39921),
+       lP = RP(45458),
+       wP = RP(1442),
+       IP = RP(45442),
+       gP = RP(1784),
+       jP = RP(1706),
+       vP = RP(45476),
+       yP = RP(45524),
+       zP = (RP(45539), RP(4067)),
+       pP = RP(39917),
+       xP = RP(45504),
+       LP = RP(45518),
+       HP = RP(45527),
+       ZP = RP(39930),
+       nP = RP(1536);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L139-L142` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L32-L33) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L139-L142)

```diff
-         wornOutfit: Lb,
-         onApply: Qb,
-         onOverwrite: Vb,
-         onDelete: Hb
+         view: JP,
+         className: RP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L146-L244` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L37-L41) · [Before (L146-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L146-L244)

```diff
-       } = (0, Gb.F)(), {
-         accountId: fb,
-         data: mb
-       } = (0, Jb.h)(ob, !1), {
-         userContext: Fb
-       } = (0, rb.e)();
- 
-       function wb(bb) {
-         var Qb;
-         return (0, ab.d)(null !== (Qb = ob.getState().data) && void 0 !== Qb ? Qb : [], Lb, bb) ? (Kb.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (ob.save(bb, Lb), !0)
-       }
-       return (0, Yb.useEffect)((() => {
-         ob.ensureLoaded()
-       }), []), null === mb || fb !== Fb.whamm ? null : (0, Db.jsxs)("div", {
- ... (83 more removed lines; see GitHub link above)
+       } = (0, wP.A)(), fP = (0, ZP.s)(AP, JP);
+       return null !== fP && (0, nP.jsx)("span", {
+         className: sP()("AchievementProgressNote", RP),
+         title: AP("achievements:progressLimitDetail"),
+         children: fP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L250-L255` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L48-L49) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L250-L255)

```diff
-         qV: Lb,
-         uV: Qb,
-         missingRanks: Yb,
-         playerRanks: Vb,
-         canBuy: Hb,
-         closePopup: Sb
+         view: JP,
+         context: RP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L258-L320` → after: `L52-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L52-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L52-L114) · [Before (L258-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L258-L320)

```diff
-         t: rb
-       } = (0, Gb.F)(), fb = (0, Pb.u)(Date.now()), mb = Xb.n.find((bb => Vb.includes(bb.rank))), Ab = rb((void 0 === mb ? fb : (0, Pb.o)(mb.id)).nameKey), {
-         title: Fb,
-         subtitle: Tb,
-         textOpts: kb,
-         soldRankUnlocks: ib
-       } = function(bb, Lb, Qb, Yb) {
-         const Vb = bb.find((bb => !(0, Xb.f)(Xb.n, bb)));
-         if (void 0 === Vb) return {
-           title: Qb.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Vb) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
- ... (47 more removed lines; see GitHub link above)
+         t: AP,
+         selectedLanguage: fP
+       } = (0, wP.A)(), SP = null === JP.unlockedAt, GP = (0, ZP.l)(AP, JP), lP = SP || JP.toClaim ? (0, ZP.P)(AP, fP.code, JP.xp) : null, IP = RP.rarities.get(JP.key), gP = (0, LP.g)(AP, fP.code, JP, Date.now()), vP = null === RP.claims && JP.scope !== zP.nb ? AP("achievements:cl … [truncated]
+         game: (0, ZP.A)(AP, JP.scope)
+       }) : AP("achievements:toClaimTag");
+       return (0, nP.jsxs)("div", {
+         className: sP()("AchievementRow", (0, xP.e)(JP.difficulty), {
+           Locked: SP
+         }),
+         children: [(0, nP.jsx)(pP.b, {
+           className: "AchievementRowIcon",
+           scope: JP.scope,
+           id: JP.id,
+           locked: SP,
+           hidden: JP.hidden
+         }), (0, nP.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L348` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L120) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L348)

```diff
-         gets: Lb
+         secrets: JP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L351-L371` → after: `L123-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L123-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L123-L153) · [Before (L351-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L351-L371)

```diff
-         t: Qb
-       } = (0, Gb.F)();
-       return (0, Db.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: Lb.map((bb => {
-           let {
-             kind: Lb,
-             pack: Yb
-           } = bb;
-           return (0, Db.jsxs)(xb.m, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, Ob.f)(Yb, "triedOnGet")
-             },
-             children: [(0, Db.jsx)(tb.b, {
-               name: "store"
- ... (5 more removed lines; see GitHub link above)
+         t: RP,
+         selectedLanguage: AP
+       } = (0, wP.A)();
+       return (0, nP.jsxs)("div", {
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, nP.jsx)(pP.b, {
+           className: "AchievementRowIcon",
+           scope: JP[0].scope,
+           id: JP[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, nP.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, nP.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: 1 === JP.length ? RP("achievements:secretCountOne") : RP("achievements:secretCountMany", {
+ ... (15 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L374-L384` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L156-L157) · [Before (L374-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L374-L384)

```diff
-     var VL = Qb(4063);
- 
-     function HL(bb) {
-       let {
-         locked: Lb,
-         children: Qb
-       } = bb;
-       return Lb ? (0, Db.jsx)(SL, {
-         children: Qb
-       }) : Qb
-     }
+     var YP = RP(39941);
+     const iP = 6;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L389` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L162-L163) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L389)

```diff
-         children: Qb
+         gameNameWithVariation: RP,
+         inEventPanel: AP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L391-L398` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L165-L170) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L391-L398)

```diff
-       const {
-         t: Yb
-       } = (0, Gb.F)(), {
-         userContext: Vb
-       } = (0, rb.e)(), Hb = null !== (Lb = Vb.dailyDrop) && void 0 !== Lb && Lb.hidden ? Yb("dailyDrop:lockedFromHidden") : Yb("dailyDrop:lockedFrom");
-       return (0, Db.jsx)(cb.d, {
-         tooltipInner: (0, Db.jsx)(Db.Fragment, {
-           children: Hb
+       const fP = function(PP) {
+           var JP;
+           return null !== (JP = GP.g.getAchievementSetsForGame((0, SP.f)(PP, !0))[0]) && void 0 !== JP ? JP : null
+         }(RP),
+         sP = (0, YP.f)(fP && {
+           achScope: fP.scope
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L400-L401` → after: `L172-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L172-L177) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L400-L401)

```diff
-         children: Qb
-       })
+         wP = "loaded" === sP.status ? sP.response : null;
+       return fP && null !== (null === wP || void 0 === wP ? void 0 : wP.achView) && (0, lP.h)(null !== (JP = null === wP || void 0 === wP ? void 0 : wP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets, fP.scope) ? (0, nP.jsx)(mP, {
+         set: fP,
+         response: wP,
+         inEventPanel: AP
+       }) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L406-L409` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L182-L184) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L406-L409)

```diff
-         pack: Lb,
-         ownedPacks: Qb,
-         showStoreLink: Yb = !1,
-         children: Vb
+         set: JP,
+         response: RP,
+         inEventPanel: fP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L412-L416` → after: `L187-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L187-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L187-L212) · [Before (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L412-L416)

```diff
-         t: Hb
-       } = (0, Gb.F)(), Sb = Ib.b[Lb].purchasable && !Qb.includes(Lb) && Ib.u.includes(Lb), rb = Ob.g[Lb];
-       return (0, Db.jsxs)("div", {
-         className: Ab()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: Sb
+         t: SP,
+         selectedLanguage: GP
+       } = (0, wP.A)(), [zP, pP] = (0, AP.useState)(!1), xP = (0, AP.useMemo)((() => function(PP) {
+         var JP, RP, AP, fP, sP, SP, GP, wP;
+         return (0, IP.c)({
+           hasRecord: null !== PP,
+           releasedScopes: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (RP = null === PP || void 0 === PP || null === (AP = PP.achOwnSet) || void 0 === AP ? void 0 : AP.achUnlocks) && void 0 !== RP ? RP : {},
+           claims: null !== (fP = null === PP || void 0 === PP || null === (sP = PP.achOwnSet) || void 0 === sP ? void 0 : sP.achClaims) && void 0 !== fP ? fP : {},
+           counters: null !== (SP = null === PP || void 0 === PP || null === (GP = PP.achOwnSet) || void 0 === GP ? void 0 : GP.achCounters) && void 0 !== SP ? SP : {},
+           showcase: null !== (wP = null === PP || void 0 === PP ? void 0 : PP.achView.achShowcase) && void 0 !== wP ? wP : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L418-L427` → after: `L214-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L214-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L214-L230) · [Before (L418-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L418-L427)

```diff
-         children: [rb && (0, Db.jsx)(rb, {}), (0, Db.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, Db.jsx)("span", {
-             className: "CosmeticPackGroupLabelName",
-             children: (0, LL.e)(Lb)
-           }), (Sb || Yb) && (0, Db.jsxs)(xb.J, {
-             onClick: () => {
-               Sb ? (0, Ob.f)(Lb) : (0, zb.n)({
-                 mode: "self",
-                 source: "characterCustomisation"
+         children: (0, nP.jsxs)("div", {
+           className: "GameAchievementsPanelCard",
+           children: [(0, nP.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, nP.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, nP.jsx)(jP.b, {
+                 name: "trophy"
+               }), SP("achievements:tab")]
+             }), null !== RP && DP.total > 0 && (0, nP.jsx)(yP.b, {
+               value: DP.unlocked,
+               target: DP.total,
+               compact: !0
+             }), null === RP && DP.total > 0 && (0, nP.jsx)("span", {
+               className: "GameAchievementsPanelCount",
+               children: SP("achievements:gameToEarn", {
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L991-L1039` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L234-L239) · [Before (L991-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L991-L1039)

```diff
-             className: "CharCustomisationPreviewColumn",
-             children: [XL ? (0, Db.jsx)("div", {
-               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
-               children: (0, Db.jsx)(yb.c, {
-                 cosmetics: {
-                   ...AL.current,
-                   ...Mb
-                 }
-               })
-             }) : (0, Db.jsx)(jb.CharacterPreview, {
-               ref: wL,
-               forcedCosmetics: Mb,
-               PA: SL.id,
-               emotePlaySeq: SL.seq,
-               nametag: pL,
-               onReady: () => {
- ... (33 more removed lines; see GitHub link above)
+             className: "GameAchievementsPanelList",
+             children: [(zP ? HP : HP.slice(0, iP)).map((PP => (0, nP.jsx)(hP, {
+               view: PP,
+               context: YP
+             }, PP.key))), zP && ZP.length > 0 && (0, nP.jsx)(aP, {
+               secrets: ZP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1074-L1076` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L251) · [Before (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L1074-L1076)

```diff
-       } catch (Hb) {
-         console.warn("Failed to log the character preview's failure", Hb)
-       }
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1289` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L254) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L1289)

```diff
-   36936: (bb, Lb, Qb) => {
+   37218: (PP, JP, RP) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L1293-L1335` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/257.js#L258) · [Before (L1293-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/257.js#L1293-L1335)

```diff
-     var Yb = Qb(2415),
-       Vb = Qb(1868);
-     const Hb = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(bb, Lb) {
-         bb !== this.userContext && this.sendHeld(), this.userContext = bb;
-         for (const [Yb, Vb] of Lb) this.pending.set(Yb, Vb);
-         if (null !== this.timer) return;
-         const Qb = this.lastSentAt + 1100 - Date.now();
-         Qb <= 0 ? this.send(bb) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Qb), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (27 more removed lines; see GitHub link above)
+     const AP = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258];
+ export const ids = [258, 654];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L8)

```diff
-   36990: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb,
-       g: () => Hb,
-       j: () => Vb
+   57163: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CharacterCustomisationUI: () => xJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L10` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L131) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L10)

```diff
-     let Yb = "/";
+     var AP = RP(71),
+       fP = RP(3609),
+       sP = RP(5666),
+       SP = RP(5632),
+       GP = RP(1357),
+       lP = RP(1364),
+       wP = RP(1337),
+       IP = RP.n(wP),
+       gP = RP(795),
+       jP = RP(752),
+       vP = RP(741),
+       yP = RP(445),
+       zP = RP(1442),
+       pP = RP(2951),
+       xP = RP(1918),
+       LP = RP(4154),
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L13` → after: `L134-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L134-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L134-L226) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L13)

```diff
-       Yb = bb
+       let {
+         wornOutfit: JP,
+         onApply: RP
+       } = PP;
+       const {
+         t: fP
+       } = (0, zP.A)(), {
+         accountId: sP,
+         data: SP
+       } = (0, NP.j)(eP, !1), {
+         userContext: lP
+       } = (0, GP.e)();
+ 
+       function wP(PP) {
+         var RP;
+         (0, HP.d)(null !== (RP = eP.getState().data) && void 0 !== RP ? RP : [], JP, PP) ? FP.i.showMessage({
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L17` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L233-L237) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L17)

```diff
-       return Yb
+       (0, MP.o)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L19-L38` → after: `L239-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L239-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L239-L285) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L19-L38)

```diff
-     let Sb = !1;
-     async function rb(bb, Lb) {
-       if (!Sb) {
-         Sb = !0;
-         try {
-           const [{
-             reloadBloxd: Yb
-           }, {
-             NotificationProvider: Vb
-           }] = await Promise.all([Promise.resolve().then((() => Qb(2169))), Promise.resolve().then((() => Qb(1694)))]);
-           if (!bb || !0 === await Vb.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (4 more removed lines; see GitHub link above)
+ 
+     function tP(PP) {
+       let {
+         YA: JP,
+         iA: RP,
+         missingRanks: AP,
+         playerRanks: fP,
+         canBuy: sP,
+         closePopup: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, zP.A)(), lP = (0, TP.r)(Date.now()), wP = vP.n.find((PP => fP.includes(PP.rank))), IP = GP((void 0 === wP ? lP : (0, TP.l)(wP.id)).nameKey), {
+         title: gP,
+         subtitle: yP,
+         textOpts: pP,
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L40-L41` → after: `L287-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L287-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L287-L313) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L40-L41)

```diff
-         Sb = !1
-       }
+       }(AP, fP, lP, IP), LP = sP && xP;
+       return (0, KP.jsx)(CP.j, {
+         className: "RankLockedCosmeticPopup",
+         title: gP,
+         subtitle: yP,
+         textOpts: pP,
+         confirm: LP ? {
+           text: "general:getItNow",
+           onClick: () => {
+             SP(), UP()
+           }
+         } : {
+           text: "general:ok",
+           onClick: SP
+         },
+         cancel: LP ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L43-L54` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L315-L316) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L43-L54)

```diff
-   },
-   44911: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Ab,
-       h: () => Sb,
-       j: () => fb,
-       n: () => Hb,
-       p: () => rb,
-       q: () => mb
-     });
-     let Yb = null,
-       Vb = null;
+     var bP = RP(37227),
+       VP = RP(4127);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L57-L59` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L319-L320) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L57-L59)

```diff
-       return Yb = bb, Vb = null, rb(Lb), () => {
-         Yb === bb && (Yb = null, Vb = null)
-       }
+       const RP = (0, pP.j)(PP, JP);
+       return void 0 === (null === RP || void 0 === RP ? void 0 : RP.colourGroup) ? null : `${RP.cosmeticPack}_${PP}_${RP.colourGroup}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L62-L64` → after: `L323-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L323-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L323-L328) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L62-L64)

```diff
-     function Sb() {
-       return null === Vb ? null : {
-         ...Vb
+     function uP(PP, JP) {
+       const RP = new Set,
+         AP = new Set;
+       for (const fP of Object.keys(pP.f[PP])) {
+         const sP = EP(PP, fP);
+         null !== sP && ((0, VP.t)(PP, fP, JP) ? AP : RP).add(sP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L68` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L333) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L68)

```diff
-     function rb(bb) {
+     function PJ(PP, JP, RP) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L70-L72` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L335-L338) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L70-L72)

```diff
-       null !== (Lb = Yb) && void 0 !== Lb && Lb(bb) && (Vb = {
-         ...bb
-       })
+       const fP = (0, pP.j)(PP, JP);
+       if (void 0 === (null === fP || void 0 === fP ? void 0 : fP.colourGroup)) return null;
+       const sP = null === (AP = YP.e[fP.cosmeticPack].colourGroups) || void 0 === AP ? void 0 : AP[fP.colourGroup];
+       return !0 !== (null === sP || void 0 === sP ? void 0 : sP.showSwatchSelector) || RP.has(EP(PP, JP)) ? null : sP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L75-L81` → after: `L341-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L341-L344) · [Before (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L75-L81)

```diff
-     function fb() {
-       return "undefined" === typeof location ? null : function(bb) {
-         const Lb = new URLSearchParams(bb).get("renderDistanceMax");
-         if (null === Lb || !/^\d{1,2}$/.test(Lb)) return null;
-         const Qb = Number(Lb);
-         return Qb >= 1 && Qb <= 64 ? Qb : null
-       }(location.search)
+     function JJ(PP, JP, RP, AP) {
+       const fP = (0, pP.m)(PP, JP),
+         sP = (0, iP.L)(PP, JP, RP);
+       return !(fP.purchasable && !sP && !AP) && (fP.clientSelectable || sP)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L84-L87` → after: `L347-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L347-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L347-L371) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L84-L87)

```diff
-     function mb(bb, Lb) {
-       return null === Lb ? bb : {
-         horizontal: Math.min(bb.horizontal, Lb),
-         vertical: bb.vertical
+     function RJ(PP, JP, RP, AP) {
+       const fP = uP(PP, JP),
+         sP = [],
+         SP = Object.keys(pP.f[PP]).sort(((JP, RP) => {
+           var AP, fP, sP, SP;
+           return (null !== (AP = null === (fP = (0, pP.j)(PP, JP)) || void 0 === fP ? void 0 : fP.clientIdx) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = (0, pP.j)(PP, RP)) || void 0 === SP ? void 0 : SP.clientIdx) && void 0 !== sP ? sP : 0)
+         }));
+       for (const lP of SP) {
+         var GP;
+         if (!JJ(PP, lP, JP, RP)) continue;
+         const SP = PJ(PP, lP, fP),
+           wP = (0, pP.g)(lP);
+         if (null === SP || !wP) {
+           sP.push({
+             iA: lP,
+             hasColours: !1
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L91-L103` → after: `L377-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L377-L382) · [Before (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L91-L103)

```diff
-     function Ab(bb, Lb) {
-       return null === Lb ? bb : mb(null !== bb && void 0 !== bb ? bb : {
-         horizontal: 1 / 0,
-         vertical: 1 / 0
-       }, Lb)
-     }
-   },
-   44923: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb,
-       g: () => Hb
-     });
-     let Yb = null;
+     function fJ(PP, JP, RP) {
+       const fP = (0, AP.useRef)(null),
+         sP = (0, AP.useRef)(new Map),
+         SP = (0, AP.useRef)(null),
+         GP = (0, AP.useRef)(null),
+         [lP, wP] = (0, AP.useState)(new Set);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L105-L108` → after: `L384-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L384-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L384-L446) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L105-L108)

```diff
-     function Vb(bb, Lb) {
-       Yb = {
-         conn: bb,
-         reason: Lb
+       function IP() {
+         null !== GP.current && (cancelAnimationFrame(GP.current), GP.current = null)
+       }
+ 
+       function gP(PP, JP, RP) {
+         if (0 === RP) return void(GP.current = null);
+         const AP = fP.current,
+           sP = AP.scrollTop;
+         AP.scrollTop += PP.getBoundingClientRect().top - AP.getBoundingClientRect().top;
+         const SP = AP.scrollTop === sP ? JP + 1 : 0;
+         GP.current = SP > 2 ? null : requestAnimationFrame((() => {
+           gP(PP, SP, RP - 1)
+         }))
+       }
+       return (0, AP.useEffect)((() => {
+         if (AJ) return;
+ ... (47 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L113-L115` → after: `L454-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L454-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L454-L543) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L113-L115)

```diff
-       var Lb;
-       const Qb = (null === (Lb = Yb) || void 0 === Lb ? void 0 : Lb.conn) === bb ? Yb.reason : null;
-       return Yb = null, Qb
+       let {
+         emotes: JP,
+         equippedEmoteIds: RP,
+         ownedPacks: AP,
+         onUpdateLoadout: fP,
+         onEmoteSelected: sP,
+         onEquipPreviewSkin: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, zP.A)(), lP = new Set(RP), wP = RP.length >= gP.k;
+       return (0, KP.jsxs)(KP.Fragment, {
+         children: [!1, (0, KP.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, KP.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L130-L131` → after: `L546-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L546-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L546-L587) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L130-L131)

```diff
-     function rb() {
-       return Vb
+     function wJ(PP) {
+       var JP;
+       let {
+         YA: RP,
+         iA: AP,
+         colourGroup: fP,
+         onPickColour: sP
+       } = PP;
+       const SP = null === (JP = (0, pP.g)(AP)) || void 0 === JP ? void 0 : JP[1].toString(),
+         GP = fP.colours.map(((PP, JP) => ({
+           colour: PP,
+           index: JP
+         }))).sort(((PP, JP) => PP.colour.order - JP.colour.order));
+       return (0, KP.jsxs)("div", {
+         className: "CharCustomisationPiecePanel",
+         children: [(0, KP.jsx)(OP.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L134-L135` → after: `L611-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L611-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L611-L631) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L134-L135)

```diff
-     function fb() {
-       return Hb
+     function vJ(PP) {
+       let {
+         get: {
+           kind: JP,
+           pack: RP
+         }
+       } = PP;
+       const {
+         t: AP
+       } = (0, zP.A)();
+       return (0, KP.jsxs)(DP.G, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, IJ.l)(RP, "triedOnGet")
+         },
+         children: [(0, KP.jsx)(OP.b, {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L139-L140` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L636-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L636-L642) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L139-L140)

```diff
-       Vb = bb, Hb++, (0, Yb.c)();
-       for (const Lb of Sb) Lb()
+       let {
+         locked: JP,
+         children: RP
+       } = PP;
+       return JP ? (0, KP.jsx)(pJ, {
+         children: RP
+       }) : RP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L144` → after: `L646-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L646-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L646-L660) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L144)

```diff
-       Sb.add(bb)
+       var JP;
+       let {
+         children: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, zP.A)(), {
+         userContext: fP
+       } = (0, GP.e)(), sP = null !== (JP = fP.dailyDrop) && void 0 !== JP && JP.hidden ? AP("dailyDrop:lockedFromHidden") : AP("dailyDrop:lockedFrom");
+       return (0, KP.jsx)(GJ.g, {
+         tooltipInner: (0, KP.jsx)(KP.Fragment, {
+           children: sP
+         }),
+         children: RP
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L147-L150` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L1073-L1075) · [Before (L147-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L147-L150)

```diff
-   44963: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb,
-       h: () => Vb
+   57170: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CharacterPreview: () => xP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L152-L155` → after: `L1077-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L1077-L1086) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L152-L155)

```diff
-     let Yb = {
-       fire: () => {},
-       close: () => {}
-     };
+     var AP = RP(71),
+       fP = RP(4940),
+       sP = RP(795),
+       SP = RP(4154),
+       GP = RP(37190),
+       lP = RP(37184),
+       wP = RP(4890),
+       IP = RP(4500),
+       gP = RP(1556),
+       jP = RP(1536);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L157-L158` → after: `L1088-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1088-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L1088-L1103) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L157-L158)

```diff
-     function Vb(bb) {
-       Yb = bb
+     function vP(PP, JP, RP) {
+       let {
+         framing: AP,
+         owner: fP
+       } = RP;
+       try {
+         (0, gP.logClientErrorFromEveryPage)(JP, {
+           site: "characterPreview",
+           step: PP,
+           framing: AP,
+           owner: fP,
+           client: lP.i.client()
+         })
+       } catch (sP) {
+         console.warn("Failed to log the character preview's failure", sP)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L161-L162` → after: `L1354-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L1354-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/258.js#L1354-L1361) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/258.js#L161-L162)

```diff
-     function Hb() {
-       return Yb
+     function SP(PP, JP) {
+       for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
+       if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
+       else
+         for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
+           YA: RP,
+           iA: fP
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L4)

```diff
-   37036: (bb, Lb, Qb) => {
+   37289: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L6` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L6-L100) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L6)

```diff
-       d: () => Vb,
+       e: () => GP,
+       f: () => sP,
+       i: () => fP
+     });
+     let AP = "/";
+ 
+     function fP(PP) {
+       AP = PP
+     }
+ 
+     function sP() {
+       return AP
+     }
+     let SP = !1;
+     async function GP(PP, JP) {
+       if (!SP) {
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L9` → after: `L103-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L103-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L103-L128) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L9)

```diff
-     var Yb = Qb(5331);
+     let AP = null;
+ 
+     function fP(PP, JP) {
+       AP = {
+         conn: PP,
+         reason: JP
+       }
+     }
+ 
+     function sP(PP) {
+       var JP;
+       const RP = (null === (JP = AP) || void 0 === JP ? void 0 : JP.conn) === PP ? AP.reason : null;
+       return AP = null, RP
+     }
+   },
+   39617: (PP, JP, RP) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L21` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L131-L134) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L12-L21)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const bb = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Lb = new BroadcastChannel(Yb.n);
-         Lb.postMessage({
-           stored: bb
-         }), Lb.close()
-       } catch {
-         return null
-       }
+       return fP
+     }
+ 
+     function lP() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L26-L47` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L139-L140) · [Before (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L26-L47)

```diff
-       const Lb = "object" === typeof bb && null !== bb ? bb.stored : null;
-       return "string" === typeof Lb ? Lb : null
-     }
-   },
-   37027: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb,
-       g: () => Vb,
-       h: () => Hb
-     });
-     var Yb = Qb(5331);
-     async function Vb(bb, Lb, Qb) {
-       let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Hb = Sb(await bb.getItem(Yb.f, Lb));
-       if (null === Hb || Vb()) return null;
-       const rb = await bb.getItem(Yb.j, Lb);
- ... (6 more removed lines; see GitHub link above)
+       fP = PP, sP++, (0, AP.d)();
+       for (const JP of SP) JP()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L51-L53` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L144-L158) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L51-L53)

```diff
-       return (0, Yb.u)() ? Promise.resolve(null) : Vb(bb, !1, (bb => {
-         console.error("Error removing temporary texture pack: ", bb)
-       }), Yb.u)
+       SP.add(PP)
+     }
+   },
+   45356: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP,
+       g: () => fP
+     });
+     let AP = {
+       fire: () => {},
+       close: () => {}
+     };
+ 
+     function fP(PP) {
+       AP = PP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L56-L457` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/259.js#L161-L162) · [Before (L56-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/259.js#L56-L457)

```diff
-     function Sb(bb) {
-       if ("object" !== typeof bb || null === bb) return null;
-       const Lb = bb.metaData;
-       return "object" !== typeof Lb || null === Lb || "string" !== typeof Lb.id ? null : bb
-     }
-   },
-   58219: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return null === bb.gameSource ? "player" : "customGame"
-     }
-     Qb.d(Lb, {
-       d: () => Hb,
-       h: () => Tb,
-       k: () => Gb,
-       l: () => Yb
-     });
- ... (386 more removed lines; see GitHub link above)
+     function sP() {
+       return AP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   37058: (bb, Lb, Qb) => {
+   37329: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L16` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L7) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L16)

```diff
-       d: () => Tb,
-       h: () => Gb,
-       l: () => ib,
-       m: () => Sb,
-       n: () => rb,
-       p: () => Hb,
-       q: () => kb,
-       u: () => wb,
-       y: () => Xb,
-       C: () => fb,
-       G: () => Fb
+       b: () => fP,
+       c: () => sP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L18-L104` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L9-L13) · [Before (L18-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L18-L104)

```diff
-     const Yb = 1179937895,
-       Vb = 1313821514;
-     class Hb extends Error {
-       constructor(bb) {
-         super(`GLB refused: it ${bb}`), this.reason = bb, this.name = "GlbRefused"
-       }
-     }
-     class Sb extends Error {
-       constructor(bb) {
-         super(bb), this.name = "GlbError"
-       }
-     }
-     class rb extends Sb {
-       constructor(bb, Lb, Qb) {
-         super(`fetching ${bb} failed: ${0===Lb?Qb:`${Lb} ${Qb}`}`), this.status = Lb
-       }
- ... (71 more removed lines; see GitHub link above)
+     var AP = RP(5418);
+ 
+     function fP() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const PP = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L106-L237` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L15-L18) · [Before (L106-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L106-L237)

```diff
-         return await Lb.arrayBuffer()
-       } catch (Qb) {
-         if (Qb instanceof TypeError) throw new rb(bb, 0, `its download was cut off: ${Qb.message}`);
-         throw Qb
-       }
-     }
-     const Gb = {
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       Tb = {
-         5120: 1,
- ... (116 more removed lines; see GitHub link above)
+         const JP = new BroadcastChannel(AP.k);
+         JP.postMessage({
+           stored: PP
+         }), JP.close()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L244-L246` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L145-L292) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L244-L246)

```diff
-       var Yb, Vb;
-       if (null === (Yb = null === (Vb = bb.extensionsUsed) || void 0 === Vb ? void 0 : Vb.includes("KHR_draco_mesh_compression")) || void 0 === Yb || !Yb) return null;
-       for (const Tb of null !== (Hb = bb.meshes) && void 0 !== Hb ? Hb : []) {
+       const AP = Object.entries(pP(PP) ? PP : {}),
+         fP = AP.filter((PP => {
+           let [, RP] = PP;
+           return !JP(RP)
+         }));
+       if (fP.length > 0) {
+         const PP = fP.map((PP => {
+           let [JP] = PP;
+           return JP
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${RP} files that name another site: ${PP.join(", ")}`)
+       }
+       return Object.fromEntries(AP.filter((PP => {
+         let [, RP] = PP;
+         return JP(RP)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L248-L283` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L294-L306) · [Before (L248-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L248-L283)

```diff
-         for (const Yb of Tb.primitives) {
-           var Sb, rb, fb, mb, Ab, wb;
-           const Vb = null === (Sb = Yb.extensions) || void 0 === Sb ? void 0 : Sb.KHR_draco_mesh_compression;
-           if ("object" !== typeof Vb || null === Vb) continue;
-           const Hb = null === (rb = bb.bufferViews) || void 0 === rb ? void 0 : rb[Vb.bufferView];
-           if (null === Lb || void 0 === Hb) return Xb;
-           const Tb = null !== (fb = Hb.byteOffset) && void 0 !== fb ? fb : 0,
-             kb = Fb(Lb.subarray(Tb, Tb + Hb.byteLength));
-           if (null === kb && !Qb) continue;
-           const ib = null !== (mb = bb.accessors) && void 0 !== mb ? mb : [],
-             ab = null === (Ab = ib[Yb.attributes.POSITION]) || void 0 === Ab ? void 0 : Ab.count,
-             lb = void 0 === Yb.indices ? 0 : null === (wb = ib[Yb.indices]) || void 0 === wb ? void 0 : wb.count;
-           if (null === kb || void 0 === ab || void 0 === lb || 3 * kb.faces !== lb || kb.vertices > ab) return Xb;
-           if (Qb && kb.minor < 2) return Gb
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const AP = null === (RP = this.confirmGamePack) || void 0 === RP ? void 0 : RP.failed;
+         if (void 0 === AP) return !1;
+         try {
+           return await AP(PP, JP)
+         } catch (JP) {
+           return this.host.warn(`the texture pack failure prompt of ${PP} failed: the pack is skipped`, JP), !1
+         }
+       }
+       async readPlayerPack() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== PP && this.ownAnnouncements.delete(PP)) return;
+         await this.ready;
+         const JP = this.ownChanges;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L285-L292` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L308-L413) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L285-L292)

```diff
-         if (fb.startsWith("data:")) try {
-           const bb = new Uint8Array((0, Vb.u)(fb));
-           if (Lb = (0, Yb.d)(bb), null === Lb) {
-             const {
-               json: Qb,
-               bin: Yb
-             } = (0, Vb.G)(bb);
-             Lb = wb(Qb, Yb, Hb)
+         try {
+           RP = await this.host.store.getItem(SP.c, !0)
+         } catch (fP) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", fP)
+         }
+         if (this.Yy || this.ownChanges !== JP) return;
+         const AP = xP(RP);
+         (0, jP.c)(AP, this.playerPack) || (this.ownChanges++, this.setOwn(AP), this.onGamePack || this.change({
+           pack: AP,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L294-L307` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/260.js#L415-L457) · [Before (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/260.js#L294-L307)

```diff
-         } catch {
-           Lb = "is not a binary glTF 2.0 file"
-         } else Lb = "loads data from outside the file";
-         Lb && (Sb[rb] = Lb, Qb && console.warn(kb(bb, rb, Lb)))
-       }
-       return Sb
-     }
- 
-     function ab(bb, Lb) {
-       const Qb = Object.keys(Lb);
-       if (0 === Qb.length) return null;
-       if (1 === Qb.length) return kb(bb, Qb[0], Lb[Qb[0]]);
-       const Yb = Qb.map((bb => `"${bb}" ${Lb[bb]}`)).join("; ");
-       return `Texture pack "${bb}": ${Qb.length} models were not loaded (${Yb}). The default models are used instead.`
+         }
+       }
+     }
+     async function zP(PP, JP, RP) {
+       const AP = (0, lP.b)(await RP.fetchPack(JP));
+       if (null !== AP) return {
+         pack: AP,
+         key: JP
+       };
+       const fP = await RP.packKey(PP);
+       if (null === fP) return null;
+       const sP = (0, lP.b)(await RP.fetchPack(fP));
+       if (null === sP) throw new Error(`no texture pack at ${fP}`);
+       return {
+         pack: sP,
+         key: fP
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   37050: (bb, Lb, Qb) => {
+   37339: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L8` → after: `L7-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L7-L16) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L7-L8)

```diff
-       e: () => Mb,
-       h: () => pb
+       f: () => yP,
+       i: () => xP,
+       l: () => SP,
+       o: () => GP,
+       p: () => sP,
+       r: () => pP,
+       u: () => jP,
+       v: () => vP,
+       x: () => lP,
+       y: () => gP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L10` → after: `L18-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L18-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L18-L111) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L10)

```diff
-     var Yb = Qb(37058);
+     const AP = 1179937895,
+       fP = 1313821514;
+     class sP extends Error {
+       constructor(PP) {
+         super(`GLB refused: it ${PP}`), this.reason = PP, this.name = "GlbRefused"
+       }
+     }
+     class SP extends Error {
+       constructor(PP) {
+         super(PP), this.name = "GlbError"
+       }
+     }
+     class GP extends SP {
+       constructor(PP, JP, RP) {
+         super(`fetching ${PP} failed: ${0===JP?RP:`${JP} ${RP}`}`), this.status = JP
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L12-L21` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L113-L118) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L12-L21)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
+         5120: "i8",
+         5121: "u8",
+         5122: "i16",
+         5123: "u16",
+         5125: "u32",
+         5126: "f32"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L24-L39` → after: `L121-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L121-L126) · [Before (L24-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L24-L39)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       Sb = 1048576,
-       rb = "is not a binary glTF 2.0 file",
-       fb = "loads data from outside the file",
-       mb = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       Ab = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
+         5120: 1,
+         5121: 1,
+         5122: 2,
+         5123: 2,
+         5125: 4,
+         5126: 4
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L42-L43` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L129-L135) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L42-L43)

```diff
-         type: "VEC2",
-         componentTypes: [5126, 5121, 5123]
+         SCALAR: 1,
+         VEC2: 2,
+         VEC3: 3,
+         VEC4: 4,
+         MAT2: 4,
+         MAT3: 9,
+         MAT4: 16
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L45-L48` → after: `L137-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L137-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L137-L171) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L45-L48)

```diff
-       wb = {
-         TANGENT: {
-           type: "VEC4",
-           componentTypes: [5126]
+       xP = [
+         ["POSITION", "position"],
+         ["NORMAL", "normal"],
+         ["TANGENT", "tangent"],
+         ["TEXCOORD_0", "uv"],
+         ["TEXCOORD_1", "uv2"],
+         ["TEXCOORD_2", "uv3"],
+         ["TEXCOORD_3", "uv4"],
+         ["TEXCOORD_4", "uv5"],
+         ["TEXCOORD_5", "uv6"],
+         ["COLOR_0", "color"]
+       ]
+   },
+   37331: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       packDisplayName: () => zP,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L50-L116` → after: `L173-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L173-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L173-L240) · [Before (L50-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L50-L116)

```diff
-         TEXCOORD_1: Fb,
-         TEXCOORD_2: Fb,
-         TEXCOORD_3: Fb,
-         TEXCOORD_4: Fb,
-         TEXCOORD_5: Fb
-       },
-       Xb = new Set(Yb.l.map((bb => {
-         let [Lb] = bb;
-         return Lb
-       }))),
-       Gb = {
-         1: "line",
-         2: "line loop",
-         3: "line strip",
-         5: "triangle strip",
-         6: "triangle fan"
- ... (51 more removed lines; see GitHub link above)
+         fP = () => {
+           if (RP + 4 > PP.byteLength) throw new RangeError("past the stream");
+           const AP = JP.getUint32(RP, !0);
+           return RP += 4, AP
+         },
+         gP = () => {
+           let PP = 0;
+           for (let JP = 0; JP < 35; JP += 7) {
+             const RP = AP();
+             if (PP += (127 & RP) * 2 ** JP, 0 === (128 & RP)) return PP
+           }
+           throw new RangeError("varint too long")
+         };
+       try {
+         for (let PP = 0; PP < sP.length; PP++)
+           if (AP() !== sP.charCodeAt(PP)) return null;
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L121-L124` → after: `L245-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L245-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L245-L299) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L121-L124)

```diff
-       const Hb = null === (Yb = bb.bufferViews) || void 0 === Yb ? void 0 : Yb[Qb];
-       if (!Hb || !Lb || 0 !== Hb.buffer) return null;
-       const Sb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0;
-       return !lb(Sb) || !lb(Hb.byteLength) || Sb + Hb.byteLength > Lb.byteLength ? null : Lb.subarray(Sb, Sb + Hb.byteLength)
+       if (null === (AP = null === (fP = PP.extensionsUsed) || void 0 === fP ? void 0 : fP.includes("KHR_draco_mesh_compression")) || void 0 === AP || !AP) return null;
+       for (const zP of null !== (sP = PP.meshes) && void 0 !== sP ? sP : []) {
+         var sP;
+         for (const AP of zP.primitives) {
+           var SP, GP, lP, wP, IP, jP;
+           const fP = null === (SP = AP.extensions) || void 0 === SP ? void 0 : SP.KHR_draco_mesh_compression;
+           if ("object" !== typeof fP || null === fP) continue;
+           const sP = null === (GP = PP.bufferViews) || void 0 === GP ? void 0 : GP[fP.bufferView];
+           if (null === JP || void 0 === sP) return vP;
+           const zP = null !== (lP = sP.byteOffset) && void 0 !== lP ? lP : 0,
+             pP = gP(JP.subarray(zP, zP + sP.byteLength));
+           if (null === pP && !RP) continue;
+           const xP = null !== (wP = PP.accessors) && void 0 !== wP ? wP : [],
+             LP = null === (IP = xP[AP.attributes.POSITION]) || void 0 === IP ? void 0 : IP.count,
+             HP = void 0 === AP.indices ? 0 : null === (jP = xP[AP.indices]) || void 0 === jP ? void 0 : jP.count;
+           if (null === pP || void 0 === LP || void 0 === HP || 3 * pP.faces !== HP || pP.vertices > LP) return vP;
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L128-L395` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/261.js#L303-L307) · [Before (L128-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/261.js#L128-L395)

```diff
-       var Qb, Vb, Hb;
-       const Sb = Yb.q[Lb.type],
-         rb = Yb.d[Lb.componentType];
-       if (!Sb || !rb || !Number.isInteger(Lb.count) || Lb.count < 0) return !1;
-       if (void 0 === Lb.bufferView) return !0;
-       const fb = null === (Qb = bb.bufferViews) || void 0 === Qb ? void 0 : Qb[Lb.bufferView],
-         mb = null !== (Vb = Lb.byteOffset) && void 0 !== Vb ? Vb : 0;
-       if (!fb || !lb(mb) || mb % rb !== 0) return !1;
-       const Ab = Sb * rb,
-         Fb = null !== (Hb = fb.byteStride) && void 0 !== Hb ? Hb : Ab;
-       if (Fb < Ab) return !1;
-       return (0 === Lb.count ? 0 : mb + Fb * (Lb.count - 1) + Ab) <= fb.byteLength
-     }
- 
-     function pb(bb) {
-       return bb > Vb.fileBytes ? `is ${(bb/Sb).toFixed(1)} MiB (the limit is ${Vb.fileBytes/Sb} MiB)` : null
- ... (252 more removed lines; see GitHub link above)
+       const RP = Object.keys(JP);
+       if (0 === RP.length) return null;
+       if (1 === RP.length) return pP(PP, RP[0], JP[RP[0]]);
+       const AP = RP.map((PP => `"${PP}" ${JP[PP]}`)).join("; ");
+       return `Texture pack "${PP}": ${RP.length} models were not loaded (${AP}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L15` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L8) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L15)

```diff
-   37066: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       animatedBlockTextures: () => fb,
-       armourAtlasUrl: () => Sb,
-       averageColors: () => mb,
-       blockAtlasUrls: () => Hb,
-       blockAtlasWidth: () => Yb,
-       buildHash: () => Fb,
-       builtTextureIndexFingerprint: () => Ab,
-       imagesPerAtlas: () => Vb,
-       outputHash: () => wb,
-       rotatedBlockTextures: () => rb
+   37337: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => rP,
+       f: () => OP,
+       g: () => mP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L17-L20` → after: `L10-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L10-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L10-L40) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L17-L20)

```diff
-     const Yb = 8,
-       Vb = [256, 256, 256, 256, 256, 256, 130],
-       Hb = [Qb(37068), Qb(37073), Qb(37081), Qb(37083), Qb(37092), Qb(37098), Qb(37104)],
-       Sb = Qb(37111),
+     var AP = RP(37339);
+     const fP = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       sP = {
+         items: 1024,
+         perFile: 1024,
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L22-L305` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L42-L43) · [Before (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L22-L305)

```diff
-         "alloy_kiln_top[rot[1": Qb(37116),
-         "alloy_kiln_top[rot[2": Qb(37121),
-         "alloy_kiln_top[rot[3": Qb(37126),
-         "alloy_kiln_top[rot[4": Qb(37129),
-         "auto_bench_top[rot[1": Qb(37137),
-         "auto_bench_top[rot[2": Qb(37145),
-         "auto_bench_top[rot[3": Qb(37147),
-         "auto_bench_top[rot[4": Qb(37156),
-         "belt_tunnel_exit_top[rot[1": Qb(37161),
-         "belt_tunnel_exit_top[rot[2": Qb(37166),
-         "belt_tunnel_exit_top[rot[3": Qb(37175),
-         "belt_tunnel_exit_top[rot[4": Qb(37180),
-         "belt_tunnel_top[rot[1": Qb(37183),
-         "belt_tunnel_top[rot[2": Qb(37187),
-         "belt_tunnel_top[rot[3": Qb(37193),
-         "belt_tunnel_top[rot[4": Qb(37197),
- ... (268 more removed lines; see GitHub link above)
+         type: "VEC2",
+         componentTypes: [5126, 5121, 5123]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L308-L537` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L46-L54) · [Before (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L308-L537)

```diff
-         "Active Radar2": Qb(38699),
-         "Active Radar3": Qb(38706),
-         "Active Radar4": Qb(38715),
-         "Active Radar5": Qb(38720),
-         "Active Radar|meta|rot22": Qb(38699),
-         "Active Radar|meta|rot23": Qb(38706),
-         "Active Radar|meta|rot24": Qb(38715),
-         "Active Radar|meta|rot25": Qb(38720),
-         "Active Radar|meta|rot32": Qb(38699),
-         "Active Radar|meta|rot33": Qb(38706),
-         "Active Radar|meta|rot34": Qb(38715),
-         "Active Radar|meta|rot35": Qb(38720),
-         "Active Radar|meta|rot42": Qb(38699),
-         "Active Radar|meta|rot43": Qb(38706),
-         "Active Radar|meta|rot44": Qb(38715),
-         "Active Radar|meta|rot45": Qb(38720),
- ... (214 more removed lines; see GitHub link above)
+         TANGENT: {
+           type: "VEC4",
+           componentTypes: [5126]
+         },
+         TEXCOORD_1: gP,
+         TEXCOORD_2: gP,
+         TEXCOORD_3: gP,
+         TEXCOORD_4: gP,
+         TEXCOORD_5: gP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L540-L10028` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L61-L65) · [Before (L540-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L540-L10028)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (9473 more removed lines; see GitHub link above)
+         1: "line",
+         2: "line loop",
+         3: "line strip",
+         5: "triangle strip",
+         6: "triangle fan"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L10030-L11103` → after: `L67-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L67-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/262.js#L67-L396) · [Before (L10030-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/262.js#L10030-L11103)

```diff
-       Ab = "fe6dab3",
-       Fb = "356092826fea8082f19c56d59f785baa2c21bbe0f4352c2a85155528bafd236a",
-       wb = "65a12c8a64dfb60e8541d9aad43def76b1d1edc856a60ebfbefcc9203d6a5d23"
-   },
-   38699: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tWVsQrCQAyG+ziCqBR9J8FNF0FxFJ0ddHEsjoKbm+DsO1W+QsIlUlu5Q3RISf/+10v+JHfZbLEuscl0aUzwjMfpMSo3l3453ncqwwerCLABVkXPGBjfKgKrPAEsEYFAwsDCgDWLxjQbCfxyXnRVB3ww1QHA … [truncated]
-   },
-   38706: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42q1VvQrCMBDu4wiiUvSdBDddBMVRdHbQxbE4Cm5ugrPvFPkqF+7Say7EDNeQy0e/n6NptdrsHWqx3IqifoXH/DwQdXiM3e0z+wGARmPXjEShh7MWAHQIwJvSAVEKU2SSTROwbobta4mC9j4HNI73iTs9ay8S … [truncated]
-   },
-   38715: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tVVMQrCQBDMcwRRCfonwU4bQbEUrS20sQyWgp2dYO2fInMwy+4aL4YcosUcd5shmZ1MNtlssS6ByXRpwHqGZbzvlJtLvzw9RgHYoxYIYOOwKnoGqOFaIgKe6QmoBQKEaGFasHRR22YtYV50A3BrgGfxAcXt … [truncated]
-   },
-   38720: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDUlEQVR42q1VuwrCQBDM5wiiEvSfBDttBMVStLbQxjJYCnZ2grX/dDIHc9x7w+WKTcjusDszS+6aze6oEKv13gnmGzwev4U6vaZqeR05oQFAo3joJk4gh5oGAO0D0LU/IDtCJNlLpghA+203Nq35bXzAB8ld3q06P2c6 … [truncated]
-   },
- ... (1058 more removed lines; see GitHub link above)
+       zP = 5126;
+ 
+     function pP(PP) {
+       return PP.toLocaleString("en-US")
+     }
+ 
+     function xP(PP, JP, RP) {
+       return PP > JP ? `has ${pP(PP)} ${RP} (the limit is ${pP(JP)})` : null
+     }
+ 
+     function LP(PP, JP) {
+       return Number.isInteger(PP) && PP >= 0 && PP < (null !== JP && void 0 !== JP ? JP : 0)
+     }
+ 
+     function HP(PP) {
+       return Number.isInteger(PP) && PP >= 0
+ ... (314 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   39084: (bb, Lb, Qb) => {
+   37343: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/263.js#L6)

```diff
-       WasmTextureWorker: () => ab
+       animatedBlockTextures: () => lP,
+       armourAtlasUrl: () => SP,
+       averageColors: () => wP,
+       blockAtlasUrls: () => sP,
+       blockAtlasWidth: () => AP,
+       buildHash: () => gP,
+       builtTextureIndexFingerprint: () => IP,
+       imagesPerAtlas: () => fP,
+       outputHash: () => jP,
+       rotatedBlockTextures: () => GP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L326` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/263.js#L17-L11103) · [Before (L8-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L326)

```diff
-     var Yb = Qb(734),
-       Vb = Qb(5270),
-       Hb = Qb(39088),
-       Sb = Qb.n(Hb);
- 
-     function rb() {
-       return Sb()('(()=>{var bb={d:(Lb,Qb)=>{for(var Yb in Qb)bb.o(Qb,Yb)&&!bb.o(Lb,Yb)&&Object.defineProperty(Lb,Yb,{enumerable:!0,get:Qb[Yb]})},o:(bb,Lb)=>Object.prototype.hasOwnProperty.call(bb,Lb),r:bb=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(b … [truncated]
-     }
-     var fb = Qb(39095),
-       mb = Qb(5298),
-       Ab = Qb(5320),
-       Fb = Qb(5313),
-       wb = Qb(5274);
- 
-     function Xb(bb) {
-       return "" === bb ? [] : bb.split("\0")
- ... (303 more removed lines; see GitHub link above)
+     const AP = 8,
+       fP = [256, 256, 256, 256, 256, 256, 130],
+       sP = [RP(37346), RP(37351), RP(37354), RP(37357), RP(37363), RP(37371), RP(37373)],
+       SP = RP(37380),
+       GP = {
+         "alloy_kiln_top[rot[1": RP(37386),
+         "alloy_kiln_top[rot[2": RP(37388),
+         "alloy_kiln_top[rot[3": RP(37391),
+         "alloy_kiln_top[rot[4": RP(37400),
+         "auto_bench_top[rot[1": RP(37403),
+         "auto_bench_top[rot[2": RP(37411),
+         "auto_bench_top[rot[3": RP(37420),
+         "auto_bench_top[rot[4": RP(37424),
+         "belt_tunnel_exit_top[rot[1": RP(37431),
+         "belt_tunnel_exit_top[rot[2": RP(37434),
+         "belt_tunnel_exit_top[rot[3": RP(37440),
+ ... (11071 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L5-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L11) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L5-L8)

```diff
-   43566: (bb, Lb, Qb) => {
-     function Yb() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   39385: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       WasmTextureWorker: () => LP
+     });
+     var AP = RP(759),
+       fP = RP(5357),
+       sP = RP(39393),
+       SP = RP.n(sP);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10-L11` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L13-L14) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L10-L11)

```diff
-     function Vb(bb) {
-       return bb instanceof Uint8Array && (!Yb() || !Buffer.isBuffer(bb))
+     function GP() {
+       return SP()('(()=>{var PP={d:(JP,RP)=>{for(var AP in RP)PP.o(RP,AP)&&!PP.o(JP,AP)&&Object.defineProperty(JP,AP,{enumerable:!0,get:RP[AP]})},o:(PP,JP)=>Object.prototype.hasOwnProperty.call(PP,JP),r:PP=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(P … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L23) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L15)

```diff
-       return bb instanceof ArrayBuffer
+       return "" === PP ? [] : PP.split("\0")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L19-L44` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L27-L28) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L19-L44)

```diff
-       return !!Yb() && Buffer.isBuffer(bb)
-     }
-     var rb = Qb(43569).b,
-       fb = Qb(43577).c,
-       mb = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Lb.b = function(bb) {
-       if (!Vb(bb) && !Hb(bb) && !Sb(bb)) throw new TypeError(mb);
-       var Lb = !1,
-         Qb = !1;
-       Vb(bb) ? Lb = !0 : Hb(bb) && (Qb = !0, bb = new Uint8Array(bb));
-       var Yb, rb, Ab, Fb = new fb(bb),
-         wb = Fb.maxCompressedLength();
-       if (Lb ? (Yb = new Uint8Array(wb), Ab = Fb.compressToBuffer(Yb)) : Qb ? (Yb = new ArrayBuffer(wb), rb = new Uint8Array(Yb), Ab = Fb.compressToBuffer(rb)) : (Yb = Buffer.alloc(wb), Ab = Fb.compressToBuffer(Yb)), !Yb.slice) {
-         var Xb = new Uint8Array(Array.prototype.slice.call(Yb, 0, Ab));
-         if (Lb) return Xb;
-         if (Qb) return Xb.buffer;
- ... (10 more removed lines; see GitHub link above)
+       if ("" !== PP)
+         for (const JP of PP.split("\n")) console.error(JP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L48-L57` → after: `L32-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L32-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L32-L72) · [Before (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L48-L57)

```diff
-       return bb[Lb] + (bb[Lb + 1] << 8) + (bb[Lb + 2] << 16) + (bb[Lb + 3] << 24)
-     }
- 
-     function Hb(bb, Lb, Qb) {
-       return bb[Lb] === bb[Qb] && bb[Lb + 1] === bb[Qb + 1] && bb[Lb + 2] === bb[Qb + 2] && bb[Lb + 3] === bb[Qb + 3]
-     }
- 
-     function Sb(bb, Lb, Qb, Yb, Vb) {
-       return Qb <= 60 ? (Yb[Vb] = Qb - 1 << 2, Vb += 1) : Qb < 256 ? (Yb[Vb] = 240, Yb[Vb + 1] = Qb - 1, Vb += 2) : (Yb[Vb] = 244, Yb[Vb + 1] = Qb - 1 & 255, Yb[Vb + 2] = Qb - 1 >>> 8, Vb += 3),
-         function(bb, Lb, Qb, Yb, Vb) {
+       return async function(PP, JP) {
+         const RP = Object.keys(PP),
+           AP = [],
+           fP = new Map,
+           sP = new Uint32Array(RP.length);
+         for (const [SP, GP] of RP.entries()) {
+           const {
+             url: JP
+           } = PP[GP];
+           fP.has(JP) || (fP.set(JP, AP.length), AP.push(JP)), sP[SP] = fP.get(JP)
+         }
+         return {
+           sources: await JP(AP),
+           names: RP.join("\0"),
+           sourceOfName: sP
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L59-L60` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L74-L76) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L59-L60)

```diff
-           for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
-         }(bb, Lb, Yb, Vb, Qb), Vb + Qb
+           return (0, jP.f)(null !== (JP = RP.get(PP)) && void 0 !== JP ? JP : PP)
+         })))
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L63-L64` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L79-L81) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L63-L64)

```diff
-     function rb(bb, Lb, Qb, Yb) {
-       return Yb < 12 && Qb < 2048 ? (bb[Lb] = 1 + (Yb - 4 << 2) + (Qb >>> 8 << 5), bb[Lb + 1] = 255 & Qb, Lb + 2) : (bb[Lb] = 2 + (Yb - 1 << 2), bb[Lb + 1] = 255 & Qb, bb[Lb + 2] = Qb >>> 8, Lb + 3)
+     function pP(PP, JP) {
+       const RP = IP.k.from(PP, JP ? IP.j.Optional : IP.j.Error);
+       return RP.code !== IP.j.Fetch && RP.code !== IP.j.Error && (0, wP.e)(RP.message), RP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L67-L69` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L84-L85) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L67-L69)

```diff
-     function fb(bb, Lb, Qb, Yb) {
-       for (; Yb >= 68;) Lb = rb(bb, Lb, Qb, 64), Yb -= 64;
-       return Yb > 64 && (Lb = rb(bb, Lb, Qb, 60), Yb -= 60), rb(bb, Lb, Qb, Yb)
+     function xP(PP) {
+       return PP.message ? new Error(`the texture worker failed: ${PP.message}`) : new IP.k(IP.j.Load, "the texture worker failed to start")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L71-L98` → after: `L87-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L87-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L87-L192) · [Before (L71-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L71-L98)

```diff
- 
-     function mb(bb, Lb, rb, mb, Ab) {
-       for (var Fb = 1; 1 << Fb <= rb && Fb <= 14;) Fb += 1;
-       var wb = 32 - (Fb -= 1);
-       "undefined" === typeof Qb[Fb] && (Qb[Fb] = new Uint16Array(1 << Fb));
-       var Xb, Gb = Qb[Fb];
-       for (Xb = 0; Xb < Gb.length; Xb++) Gb[Xb] = 0;
-       var Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb = Lb + rb,
-         Jb = Lb,
-         eb = Lb,
-         Kb = !0;
-       if (rb >= 15)
-         for (Tb = gb - 15, ib = Yb(Vb(bb, Lb += 1), wb); Kb;) {
-           Nb = 32, ab = Lb;
-           do {
-             if (kb = ib, sb = Nb >>> 5, Nb += 1, ab = (Lb = ab) + sb, Lb > Tb) {
- ... (12 more removed lines; see GitHub link above)
+     class LP {
+       constructor(PP) {
+         this.worker = PP, this.failure = void 0, this.abandonStep = null, PP.addEventListener("error", (PP => {
+           PP.preventDefault(), this.failure ??= xP(PP)
+         }))
+       }
+       static async generateRequired(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IP.c,
+           wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const jP = (0, lP.o)();
+         if (null !== jP) throw pP(new IP.k(IP.j.Load, jP), !1);
+         let vP;
+         const xP = new AbortController;
+         try {
+           vP = new LP(function() {
+             try {
+ ... (90 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L100-L103` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L194-L202) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L100-L103)

```diff
-             Gb[Yb(Vb(bb, Lb - 1), wb)] = Lb - 1 - Jb, lb = Jb + Gb[Pb = Yb(Vb(bb, Lb), wb)], Gb[Pb] = Lb - Jb
-           } while (Hb(bb, Lb, lb));
-           if (!Kb) break;
-           ib = Yb(Vb(bb, Lb += 1), wb)
+             return RP
+           }(TP, hP.imagesPerAtlas.length)), yP(YP), {
+             assets: hP,
+             layerCap: aP,
+             worker: vP
+           }
+         } catch (ZP) {
+           var HP;
+           throw xP.abort(), null === (HP = vP) || void 0 === HP || HP.terminate(), pP(ZP, !1)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L105` → after: `L204-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L204-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L204-L279) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L105)

```diff
-       return eb < gb && (Ab = Sb(bb, eb, gb - eb, mb, Ab)), Ab
+       }
+       async generateOptional() {
+         let PP;
+         try {
+           PP = await this.request({
+             type: "optional"
+           }, [])
+         } catch (JP) {
+           throw pP(JP, !0)
+         } finally {
+           this.terminate()
+         }
+         return yP(PP.warnings),
+           function(PP) {
+             let {
+               blocks: JP,
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L108-L109` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L282-L283) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L108-L109)

```diff
-     function Ab(bb) {
-       this.array = bb
+     function HP(PP, JP) {
+       return JP > 0 ? `${PP}, its module's memory ${Math.round(JP/2**20)} MiB` : PP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L128-L134` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L286-L294) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L128-L134)

```diff
-   43569: (bb, Lb) => {
-     var Qb = [0, 255, 65535, 16777215, 4294967295];
- 
-     function Yb(bb, Lb, Qb, Yb, Vb) {
-       var Hb;
-       for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
-     }
+   39411: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       h: () => fP,
+       k: () => sP,
+       o: () => SP
+     });
+     const AP = 1024,
+       fP = 1024 * AP;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L136-L138` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L296-L297) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L136-L138)

```diff
-     function Vb(bb, Lb, Qb, Yb) {
-       var Vb;
-       for (Vb = 0; Vb < Yb; Vb++) bb[Lb + Vb] = bb[Lb - Qb + Vb]
+     function sP(PP) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, PP / fP)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L142` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L301) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L142)

```diff
-       this.array = bb, this.pos = 0
+       return (PP / fP).toFixed(1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L178` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/264.js#L304) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/264.js#L178)

```diff
-   39088: bb => {
+   39393: PP => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/265.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L10)

```diff
-   45299: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => Hb
-     });
-     var Yb = Qb(39088),
-       Vb = Qb.n(Yb);
- 
+   43952: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/265.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/265.js#L12)

```diff
-       return Vb()('/*! For license information please see replayMoments.worker.eecdcc5d.worker.js.LICENSE.txt */\n(()=>{var bb={4:(bb,Lb,Qb)=>{var Yb=Qb(8),Vb=Qb(15);bb.exports={Protocol:Yb.Service,assemble:Yb.assembleProtocol},Vb.copyOwnProperties(Yb,bb.exports)},8:(bb,Lb,Qb)=>{ … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function fP(PP) {
+       return PP instanceof Uint8Array && (!AP() || !Buffer.isBuffer(PP))
+     }
+ 
+     function sP(PP) {
+       return PP instanceof ArrayBuffer
+     }
+ 
+     function SP(PP) {
+       return !!AP() && Buffer.isBuffer(PP)
+     }
+     var GP = RP(43958).c,
+       lP = RP(43966).d,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/265.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/265.js#L15)

```diff
-   39088: bb => {
+   39393: PP => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   57148: (bb, Lb, Qb) => {
+   45713: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/266.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/266.js#L6-L7)

```diff
-       loadGlbAsset: () => JL,
-       loadGlbTree: () => gL
+       default: () => sP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/266.js#L8) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/266.js#L9-L21)

```diff
-     var Yb = Qb(41507),
-       Vb = Qb(810),
-       Hb = Qb(1489);
- 
-     function Sb(bb) {
-       return (0, Vb.isThroughDiscordProxy)() ? `https://${Hb.b.discordDomain}/${bb.href}` : bb.href
-     }
-     const rb = {
-       scriptUrl: Sb(new Qb.U(Qb(57151))),
-       wasmBinaryUrl: Sb(new Qb.U(Qb(57156)))
-     };
-     var fb = Qb(2979),
-       mb = Qb(39088),
+     var AP = RP(39393),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L25-L1031` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/266.js#L12) · [Before (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/266.js#L25-L1031)

```diff
-       return Ab()('(()=>{class bb extends Error{}function Lb(Lb,Qb){const Yb=Lb._malloc(Qb);if(0===Yb)throw new bb(`Draco: the decoder\'s heap refused ${Qb} bytes`);return Yb}function Qb(Qb,Yb,Vb,Hb){let Sb=null,rb=null,fb=null;try{Sb=new Qb.Decoder,rb=new Qb.DecoderBuffer,rb.Ini … [truncated]
-     }
-     var wb = Qb(111),
-       Xb = Qb(5934),
-       Gb = Qb(1005);
-     const Tb = 2;
-     const kb = 1e3;
-     let ib = null,
-       ab = null;
-     const lb = [],
-       Nb = [];
-     let sb = 0;
-     const xb = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
- ... (991 more removed lines; see GitHub link above)
+       return fP()('/*! For license information please see replayMoments.worker.993c2edc.worker.js.LICENSE.txt */\n(()=>{var PP={16:(PP,JP,RP)=>{var AP=RP(19),fP=RP(35);PP.exports={Protocol:AP.Service,assemble:AP.assembleProtocol},fP.copyOwnProperties(AP,PP.exports)},19:(PP,JP,RP) … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1059` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/266.js#L15) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/266.js#L1059)

```diff
-   39088: bb => {
+   39393: PP => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   57162: (bb, Lb, Qb) => {
+   57566: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/267.js#L6)

```diff
-       default: () => Hb
+       loadGlbAsset: () => YJ,
+       loadGlbTree: () => aJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L8` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L21) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/267.js#L8)

```diff
-     var Yb = Qb(39088),
+     var AP = RP(41835),
+       fP = RP(832),
+       sP = RP(1462);
+ 
+     function SP(PP) {
+       return (0, fP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/${PP.href}` : PP.href
+     }
+     const GP = {
+       scriptUrl: SP(new RP.U(RP(57571))),
+       wasmBinaryUrl: SP(new RP.U(RP(57575)))
+     };
+     var lP = RP(3042),
+       wP = RP(39393),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L12` → after: `L25-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/267.js#L25-L1031) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/267.js#L12)

```diff
-       return Vb()('/*! For license information please see c6caxy.procGen.worker.41b2b556.worker.js.LICENSE.txt */\n(()=>{var bb={68:bb=>{const Lb="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Qb=()=>Lb.now(),Yb=bb=>bb===1/0||(bb= … [truncated]
+       return IP()('(()=>{class PP extends Error{}function JP(JP,RP){const AP=JP._malloc(RP);if(0===AP)throw new PP(`Draco: the decoder\'s heap refused ${RP} bytes`);return AP}function RP(RP,AP,fP,sP){let SP=null,GP=null,lP=null;try{SP=new RP.Decoder,GP=new RP.DecoderBuffer,GP.Ini … [truncated]
+     }
+     var jP = RP(115),
+       vP = RP(5993),
+       yP = RP(1020);
+     const zP = 2;
+     const pP = 1e3;
+     let xP = null,
+       LP = null;
+     const HP = [],
+       ZP = [];
+     let nP = 0;
+     const DP = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+ ... (991 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L15` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/267.js#L1059) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/267.js#L15)

```diff
-   39088: bb => {
+   39393: PP => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   57177: (bb, Lb, Qb) => {
+   57581: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/268.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/268.js#L8)

```diff
-     var Yb = Qb(39088),
+     var AP = RP(39393),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/268.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/268.js#L12)

```diff
-       return Vb()('(()=>{var bb={14:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_bg.f79e172d7f70f1472379.wasm"},23:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/bloxd_wasm_textures_bg.3a1d080c53eb1007c983.wasm"},12:(bb,Lb,Qb)=>{bb.exports=Qb.p+"static/media/zstdDecodeWorker … [truncated]
+       return fP()('/*! For license information please see i61msn.procGen.worker.5adb82f4.worker.js.LICENSE.txt */\n(()=>{var PP={45:PP=>{const JP="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,RP=()=>JP.now(),AP=PP=>PP===1/0||(PP= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/268.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/268.js#L15)

```diff
-   39088: bb => {
+   39393: PP => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   39461: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb
+   57589: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => sP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L11)

```diff
-     const Yb = 1 << 20,
-       Vb = 1 << 21,
-       Hb = 1024,
-       Sb = 2048;
+     var AP = RP(39393),
+       fP = RP.n(AP);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L13-L17` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L12) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L13-L17)

```diff
-     function rb(bb, Lb, Qb) {
-       const rb = bb + Yb,
-         fb = Lb + Hb,
-         mb = Qb + Yb;
-       return rb < 0 || rb >= Vb || mb < 0 || mb >= Vb || fb < 0 || fb >= Sb ? -1 : (rb * Vb + mb) * Sb + fb
+     function sP() {
+       return fP()('(()=>{var PP={6:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/bloxd_wasm_bg.844d6f4518ad22c45527.wasm"},13:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/bloxd_wasm_textures_bg.fc1ceb04f866b7e9246f.wasm"},4:(PP,JP,RP)=>{PP.exports=RP.p+"static/media/zstdDecodeWorker.0 … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L20-L348` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L15-L18) · [Before (L20-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L20-L348)

```diff
-   39452: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb,
-       g: () => Sb,
-       i: () => Vb,
-       k: () => Hb,
-       n: () => Ab,
-       r: () => mb,
-       t: () => fb,
-       u: () => rb
-     });
-     Qb(4855);
-     Qb(39461);
- 
-     function Yb(bb) {}
- 
- ... (313 more removed lines; see GitHub link above)
+   39393: PP => {
+     PP.exports = function(PP, JP, RP, AP) {
+       var fP = self || window;
+       try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L350-L425` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L20) · [Before (L350-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L350-L425)

```diff
-           const Lb = (Fb ? Yb.Y.Draws : 0) | (Hb ? Yb.Y.NetAll : 0) | (zb ? Yb.Y.StopForSends : 0);
-           wb = (0, Gb.f)((() => {
-             let Qb = this.core.frame(bb, Tb, rb.cursor, ab, Lb, lb);
-             for (; Qb === Yb.sd && zb;) {
-               var Vb;
-               if (sb ??= null === (Vb = this.gameHost) || void 0 === Vb ? void 0 : Vb.takeFault(), void 0 === sb && !this.takeSends(zb)) return Yb.F.Fatal;
-               Qb = this.core.mi()
-             }
-             return Qb
-           }))
-         } catch (cb) {
-           xb = {
-             error: cb
-           }
-         }
-         sb ??= null === (Qb = this.gameHost) || void 0 === Qb ? void 0 : Qb.takeFault();
- ... (60 more removed lines; see GitHub link above)
+           var sP;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L427-L428` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L22) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L427-L428)

```diff
-             var Qb, Yb;
-             null === (Qb = (Yb = this.handlers).onEnvEvent) || void 0 === Qb || Qb.call(Yb, Hb)
+             sP = new fP.Blob([PP])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L430-L703` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L24) · [Before (L430-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L430-L703)

```diff
-             return this.crashOn(eb, Vb), !1
-           }
-         }
-         return !this.stopped
-       }
-       setEventWalker(bb) {
-         this.eventWalker = bb
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: bb
-         } = this.rings;
-         try {
-           const Lb = this.unsentUiPrefs;
-           Lb && bb.writeRecord(Yb.nb.UiPrefs, 0, Lb.nametagCutDistance, 0, (0, Yb.Ne)(Lb)) && (this.unsentUiPrefs = null);
- ... (258 more removed lines; see GitHub link above)
+             (sP = new(fP.BlobBuilder || fP.WebKitBlobBuilder || fP.MozBlobBuilder || fP.MSBlobBuilder)).append(PP), sP = sP.getBlob()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L705-L712` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L26-L29) · [Before (L705-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L705-L712)

```diff
-           Ab = bb + (0, Yb.Ie)(fb)
-         }
-         return Hb
-       }
-       takeSends(bb) {
-         this.atSendsStop = !0;
-         try {
-           bb()
+           var SP = fP.URL || fP.webkitURL,
+             GP = SP.createObjectURL(sP),
+             lP = new fP[JP](GP, RP);
+           return SP.revokeObjectURL(GP), lP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L714-L774` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/269.js#L31) · [Before (L714-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/269.js#L714-L774)

```diff
-           this.crashOn(Mb, Lb)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(bb) {
-         this.forEachOut(xb, "net-out", Yb.cb.NetOutPtr, Yb.cb.NetOutLen, Yb.Wb, 0, ((Lb, Qb, Vb, Hb) => {
-           const Sb = (0, Yb.we)(Qb);
-           Sb === Yb._b.Frame ? bb((0, Yb.te)(Qb), Vb) : this.crash(xb, `net-out record at ${Hb} is kind ${Sb}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(bb) {
-         this.forEachOut(zb, "worker-out", Yb.cb.WorkerOutPtr, Yb.cb.WorkerOutLen, Yb.Pd, 4, ((Lb, Qb, Vb, Hb) => {
-           const Sb = 255 & Lb,
-             rb = Sb === Yb.ce.Init ? this.initOf(Vb, Hb) : Vb;
- ... (45 more removed lines; see GitHub link above)
+           return new fP[JP]("data:application/javascript,".concat(encodeURIComponent(PP)), RP)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L10)

```diff
-   39142: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       ITEM_FILES_WITHOUT_SPRITE: () => rb,
-       ITEM_SPRITES: () => Hb,
-       ITEM_SPRITES_WITHOUT_FILE: () => Sb,
-       ITEM_SPRITE_RUNS: () => Vb,
-       MAX_SPRITE_ITEM_ID: () => Yb
+   39762: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L12-L16` → after: `L8-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L949) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/270.js#L12-L16)

```diff
-     const Yb = 10217,
-       Vb = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Hb = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Sb = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       rb = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const AP = 1 << 20,
+       fP = 1 << 21,
+       sP = 1024,
+       SP = 2048;
+ 
+     function GP(PP, JP, RP) {
+       const GP = PP + AP,
+         lP = JP + sP,
+         wP = RP + AP;
+       return GP < 0 || GP >= fP || wP < 0 || wP >= fP || lP < 0 || lP >= SP ? -1 : (GP * fP + wP) * SP + lP
+     }
+   },
+   39753: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP,
+       e: () => SP,
+ ... (926 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   39145: (bb, Lb, Qb) => {
+   39467: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L11` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L10) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L11)

```diff
-       capturePreviewPicture: () => ab,
-       holdPreviewsLow: () => Hb.d,
-       openLiveFigure: () => ib,
-       pageRenderBackend: () => Xb.E,
-       rasterNametag: () => wb.rasterNametag,
-       yoursOnly: () => Gb
+       ITEM_FILES_WITHOUT_SPRITE: () => GP,
+       ITEM_SPRITES: () => sP,
+       ITEM_SPRITES_WITHOUT_FILE: () => SP,
+       ITEM_SPRITE_RUNS: () => fP,
+       MAX_SPRITE_ITEM_ID: () => AP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L13-L232` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/271.js#L12-L16) · [Before (L13-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/271.js#L13-L232)

```diff
-     var Yb = Qb(36893),
-       Vb = Qb(36881),
-       Hb = Qb(39147),
-       Sb = Qb(39152),
-       rb = Qb(4768),
-       fb = Qb(5524);
-     var mb = Qb(39157),
-       Ab = Qb(39177),
-       Fb = Qb(39181),
-       wb = Qb(39186),
-       Xb = Qb(39335);
-     const Gb = !1,
-       Tb = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: Hb.s
- ... (204 more removed lines; see GitHub link above)
+     const AP = 10217,
+       fP = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       sP = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       SP = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       GP = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   39186: (bb, Lb, Qb) => {
+   39469: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       rasterNametag: () => Sb
+       capturePreviewPicture: () => LP,
+       holdPreviewsLow: () => sP.i,
+       openLiveFigure: () => xP,
+       pageRenderBackend: () => vP.G,
+       rasterNametag: () => jP.rasterNametag,
+       yoursOnly: () => yP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L33` → after: `L13-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L13-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/272.js#L13-L230) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L33)

```diff
-     var Yb = Qb(39189),
-       Vb = Qb(39195),
-       Hb = Qb(39291);
-     async function Sb(bb) {
-       var Lb;
-       await Hb.n.load();
-       const Qb = {
-           name: bb.name,
-           info: null,
-           colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
-           ranks: bb.ranks,
-           effects: [],
-           health: null,
-           CS: null,
-           hideNameSeed: null,
-           player: !bb.isYou && void 0 === bb.relation
- ... (10 more removed lines; see GitHub link above)
+     var AP = RP(37190),
+       fP = RP(37184),
+       sP = RP(39476),
+       SP = RP(39479),
+       GP = RP(4882),
+       lP = RP(5626);
+     var wP = RP(39487),
+       IP = RP(39503),
+       gP = RP(39507),
+       jP = RP(39513),
+       vP = RP(39651);
+     const yP = !1,
+       zP = {
+         minGapMs: 250,
+         now: () => performance.now(),
+         skip: sP.s
+ ... (202 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L7)

```diff
-   39327: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => rb,
-       e: () => Sb
+   39513: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       rasterNametag: () => SP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L113` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/273.js#L8-L23) · [Before (L9-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/273.js#L9-L113)

```diff
-     var Yb = Qb(5363);
-     let Vb = null,
-       Hb = null;
- 
-     function Sb() {
-       return Hb ??= Qb.e(270).then((() => Qb(39142))).then((bb => {
-         let {
-           ITEM_SPRITES: Lb,
-           ITEM_SPRITES_WITHOUT_FILE: Qb,
-           ITEM_FILES_WITHOUT_SPRITE: Hb
-         } = bb;
-         Vb = function(bb, Lb, Qb) {
-           const Vb = new Set,
-             Hb = (0, Yb.u)(Lb);
-           let Sb = 0;
-           for (const [Yb, rb] of bb.entries()) Yb === Hb[Sb] ? Sb++ : Vb.add(rb);
- ... (89 more removed lines; see GitHub link above)
+     var AP = RP(39520),
+       fP = RP(39524),
+       sP = RP(39608);
+     async function SP(PP) {
+       var JP;
+       await sP.l.load();
+       const RP = {
+           name: PP.name,
+           info: null,
+           colour: null !== (JP = PP.nameColour) && void 0 !== JP ? JP : "default",
+           ranks: PP.ranks,
+           effects: [],
+           health: null,
+           qS: null,
+           hideNameSeed: null,
+           player: !PP.isYou && void 0 === PP.relation
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L115-L124` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/273.js#L25-L33) · [Before (L115-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/273.js#L115-L124)

```diff
-         visible: !0
-       })
-     }
-     let gb = !1;
-     const Jb = new Set;
- 
-     function eb(bb) {
-       if (bb !== gb) {
-         gb = bb;
-         for (const bb of Jb) bb()
+         SP = document.createElement("canvas");
+       SP.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [GP, lP] = (0, fP.d)((0, fP.f)(AP.e.Nametag, RP), SP, !0);
+       return 0 === GP || 0 === lP ? null : {
+         src: SP.toDataURL("image/png"),
+         width: GP,
+         height: lP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L39) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   39200: (bb, Lb, Qb) => {
+   39649: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => GP,
+       g: () => SP
+     });
+     var AP = RP(5448);
+     let fP = null,
+       sP = null;
+ 
+     function SP() {
+       return sP ??= RP.e(271).then((() => RP(39467))).then((PP => {
+         let {
+           ITEM_SPRITES: JP,
+           ITEM_SPRITES_WITHOUT_FILE: RP,
+           ITEM_FILES_WITHOUT_SPRITE: sP
+         } = PP;
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L19-L30` → after: `L54-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L54-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L54-L139) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L19-L30)

```diff
-   39304: (bb, Lb, Qb) => {
-     function Yb() {
-       return Qb(39310)
-     }
- 
-     function Vb() {
-       return Qb(39319)
-     }
- 
-     function Hb(bb) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(bb)
-     }
+   39556: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => DP,
+       e: () => iP,
+       f: () => WP,
+       h: () => mP
+     });
+     var AP = RP(39559),
+       fP = RP(9042),
+       sP = RP(9134),
+       SP = RP(39566),
+       GP = RP(39570),
+       lP = RP(39575),
+       wP = RP(9485),
+       IP = RP(9619),
+       gP = RP(39580),
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L35-L40` → after: `L143-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L143-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L143-L163) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L35-L40)

```diff
-     })
-   },
-   39571: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
-     }
+     });
+     var AP = RP(10187);
+ 
+     function fP(PP) {
+       const [JP, RP, , , AP] = PP.icon;
+       return {
+         width: JP,
+         height: RP,
+         path: "string" === typeof AP ? AP : AP.join(" ")
+       }
+     }
+     const sP = new Map([
+       ["trophy", fP(AP.e)]
+     ]);
+ 
+     function SP(PP) {
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L45-L48` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L166-L167) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L45-L48)

```diff
-       f: () => rb,
-       j: () => Sb,
-       m: () => mb,
-       n: () => Yb,
+       i: () => lP,
+       k: () => GP,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L51` → after: `L170-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L170-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L170-L245) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L51)

```diff
-     const Vb = "https://discord.gg/playbloxd";
+     var AP = RP(2419);
+     let fP = null,
+       sP = 0;
+     const SP = new Set;
+ 
+     function GP() {
+       return fP
+     }
+ 
+     function lP() {
+       return sP
+     }
+ 
+     function wP(PP) {
+       fP = PP, sP++, (0, AP.d)();
+       for (const JP of SP) JP()
+ ... (60 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L54-L78` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L248-L252) · [Before (L54-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L54-L78)

```diff
-       return "download" === bb ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === bb || "noContext" === bb || "graphicsLost" === bb ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${bb}Title`,
-         help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       return "string" === typeof PP ? (0, lP.o)(PP, JP) : JP
+     }
+ 
+     function LP(PP) {
+       return xP(PP.width, IP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L83-L88` → after: `L339-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L339-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L339-L561) · [Before (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L83-L88)

```diff
-         ...Hb(bb, Lb),
-         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
-       }
-     }
- 
-     function rb(bb) {
+         width: VP,
+         height: EP,
+         draw: PP => {
+           const JP = [];
+           if (PP.fillStyle = NP, PP.fillRect(RJ, AJ, JJ, dP.height), (0, lP.m)(mP, (VP - uP) / 2 + lP.c.HORIZONTAL_PADDING / 2, AJ, dP.height, PP, RP, JP), oP) {
+             const AP = AJ + dP.height;
+             PP.fillStyle = cP, PP.fillRect(RJ, AP, JJ, KP.height), (0, lP.m)(oP, (VP - PJ) / 2 + lP.c.HORIZONTAL_PADDING / 2, AP, KP.height, PP, RP, JP)
+           }
+           let AP = null;
+           if (null !== eP) {
+             const JP = EP - CP - MP;
+             null !== FP && void 0 !== FP && FP.backgroundColour && (PP.fillStyle = FP.backgroundColour, PP.fillRect(RJ, JP, JJ, CP)), PP.fillStyle = function(PP, JP) {
+               const RP = null === PP || void 0 === PP ? void 0 : PP.foregroundColour;
+               if ("string" === typeof RP) return RP;
+               const AP = [...Array.isArray(RP) && RP.length > 0 ? RP : jP].sort(((PP, JP) => PP.healthFraction - JP.healthFraction)),
+                 fP = AP.find((PP => JP <= PP.healthFraction));
+ ... (207 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L90-L97` → after: `L563-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L563-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L563-L623) · [Before (L90-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L90-L97)

```diff
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${bb}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+         width: sP,
+         height: AP + GP.VERTICAL_PADDING,
+         sizes: fP
+       }
+     }
+ 
+     function nP(PP, JP, RP, AP, fP, sP, SP) {
+       JP += xP(void 0, PP[0]);
+       for (let GP = 0; GP < PP.length; GP++) {
+         const lP = DP(PP[GP], JP, RP, AP, fP, sP, SP);
+         JP += 0 === lP ? 0 : lP + xP(PP[GP], PP[GP + 1])
+       }
+     }
+ 
+     function DP(PP, JP, RP, fP, IP, gP, jP, vP) {
+       var yP;
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L101-L112` → after: `L627-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L627-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L627-L733) · [Before (L101-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L101-L112)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: bb.code
-         },
-         discordLink: Lb,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
-     }
+       for (const {
+           image: RP,
+           x: AP,
+           y: fP,
+           size: sP
+         }
+         of PP) JP.imageSmoothingEnabled = !1, JP.drawImage(RP, AP, fP, sP, sP)
+     }
+ 
+     function hP(PP, JP, RP, AP, fP, sP, SP) {
+       const lP = GP.TEXT_SHADOW_WIDTH;
+       for (const GP of [-1, 1])
+         for (const sP of [-1, 1]) aP(PP, JP, RP + lP * GP, AP + lP * sP, fP, SP);
+       aP(PP, JP, RP, AP, fP, sP)
+     }
+ 
+ ... (91 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L115-L124` → after: `L736-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L736-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L736-L825) · [Before (L115-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L115-L124)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
-     }
+       return CP
+     }
+     const tP = new Set;
+ 
+     function bP(PP) {
+       return tP.add(PP), () => {
+         tP.delete(PP)
+       }
+     }
+ 
+     function VP() {
+       CP++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (hP.clear(), aP.clear(), YP = !1, MP = "all") : "none" === MP && (MP = "notBoards");
+       for (const PP of tP) PP()
+     }(0, jP.h)((() => {
+       VP(!1)
+     })), (0, lP.w)((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L127-L140` → after: `L828-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L828-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L828-L956) · [Before (L127-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L127-L140)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Qb ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: bb.reason
-         },
-         discordLink: null === bb.name,
-         confirm: Lb ? "general:reconnect" : bb.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
-     }
-   },
-   39310: (bb, Lb, Qb) => {
+       var AP;
+       const fP = RP ? `${PP}#${RP.join(",")}` : PP,
+         sP = RJ.get(fP);
+       if (sP) return sP.image;
+       const SP = {
+         image: null !== (AP = AJ.get(fP)) && void 0 !== AP ? AP : null
+       };
+       return RJ.set(fP, SP), JP().then((async PP => {
+         if (null === PP) return null;
+         const JP = new Image;
+         JP.crossOrigin = "anonymous", JP.src = PP, await JP.decode();
+         const AP = await createImageBitmap(JP);
+         if (!RP) return AP;
+         try {
+           return function(PP, JP) {
+             let [RP, AP, fP] = JP;
+ ... (113 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L143` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/274.js#L959) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/274.js#L143)

```diff
-   39319: (bb, Lb, Qb) => {
+   39636: (PP, JP, RP) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   43536: (bb, Lb, Qb) => {
+   39530: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(PP, JP).getContext("2d", RP);
+       const AP = document.createElement("canvas");
+       return AP.width = PP, AP.height = JP, AP.getContext("2d", RP)
+     }
+ 
+     function fP(PP, JP) {
+       return PP.getContext("2d", JP)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L10` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L17) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L10)

```diff
-     });
-     const Yb = "The world isn't loaded, so no blocks can be seen.",
-       Vb = "The world isn't loaded, so nothing in it can be seen."
+     })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L12` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L19-L27) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L12)

```diff
-   42789: (bb, Lb, Qb) => {
+   39624: (PP, JP, RP) => {
+     function AP() {
+       return RP(39632)
+     }
+ 
+     function fP() {
+       return RP(39636)
+     }
+ 
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L14` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L29) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L14)

```diff
-       return !(!bb.lobbyLeaderboardInfo && !bb.lobbyManage)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(PP)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L17` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L32-L34) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L17)

```diff
-       d: () => Yb
+       d: () => sP,
+       e: () => AP,
+       g: () => fP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L20` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L37-L40) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L20)

```diff
-   40306: (bb, Lb, Qb) => {
+   39837: (PP, JP, RP) => {
+     function AP(PP) {
+       return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L22-L23` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L42-L49) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L22-L23)

```diff
-       d: () => Vb,
-       e: () => Yb
+       e: () => fP,
+       g: () => lP,
+       k: () => IP,
+       m: () => GP,
+       p: () => SP,
+       r: () => wP,
+       t: () => AP,
+       u: () => sP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L25-L30` → after: `L51-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L51-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L51-L77) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L25-L30)

```diff
-     const Yb = 3,
-       Vb = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     const fP = "https://discord.gg/playbloxd";
+ 
+     function sP(PP, JP) {
+       return "download" === PP ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === PP || "noContext" === PP || "graphicsLost" === PP ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
+         helpValues: {},
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L95-L97` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L83-L84) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L95-L97)

```diff
-         ...bb,
-         type: Lb,
-         ironChest: Qb
+         ...sP(PP, JP),
+         help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L102-L115` → after: `L89-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L89-L96) · [Before (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L102-L115)

```diff
-       const Lb = Ab(bb),
-         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.ownerDbId,
-         Yb = function(bb) {
-           var Lb;
-           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ab(bb);
-           const Yb = Fb(bb),
-             Vb = wb.get(Yb);
-           return Vb ? Vb.lastOpened < (null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.passkeyLastUpdated) && void 0 !== Lb ? Lb : 0) ? (wb.delete(Yb), null) : [...Vb.sr] : null
-         }(bb, Lb);
-       return void 0 === Qb ? {
-         cachedPasskey: Yb
-       } : {
-         ownerDbId: Qb,
-         cachedPasskey: Yb
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L117-L144` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L98-L106) · [Before (L117-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L117-L144)

```diff
-     }(0, mb.l)(Sb.d, (bb => {
-       const Lb = (0, fb.g)(Sb.d, bb);
-       if (!(0, fb.e)(Lb) || Lb.VL) return;
-       if (Gb++, !Lb.Rb || null === Lb.QL) return void(Xb = null);
-       const Qb = Fb(Lb.QL);
-       Xb = {
-         key: Qb,
-         type: Lb.LL
-       }, null !== Lb.YL && wb.set(Qb, {
-         sr: [...Lb.YL],
-         lastOpened: Date.now()
-       })
-     })), (0, mb.f)((() => {
-       wb.clear(), Xb = null, Gb++
-     })), (0, mb.h)((() => {
-       null !== Xb && (Xb = null, Gb++, Yb.i.YF("chestToggleFromServer", !1, !0))
- ... (12 more removed lines; see GitHub link above)
+     }
+ 
+     function lP(PP, JP) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: JP ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: PP.code
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L146-L204` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L108-L110) · [Before (L146-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L146-L204)

```diff
-         ironChestOpenRequested: {
-           watch: bb => (0, Yb.j)("OpenIronChest", (Lb => {
-             let {
-               pos: Qb
-             } = Lb;
-             bb(function(bb) {
-               return {
-                 pos: bb,
-                 ...ib(bb)
-               }
-             }(Qb))
-           }))
-         }
-       },
-       lb = {
-         writeOnBoard(bb) {
- ... (43 more removed lines; see GitHub link above)
+         discordLink: JP,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L206-L215` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L112) · [Before (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L206-L215)

```diff
-   },
-   44822: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => fb,
-       f: () => Sb,
-       j: () => rb
-     });
-     var Yb = Qb(44771),
-       Vb = Qb(6805),
-       Hb = Qb(39482);
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L218-L233` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L115-L122) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L218-L233)

```diff
-       var bb;
-       const Lb = null === (bb = (0, Hb.e)()) || void 0 === bb ? void 0 : bb.api.localId;
-       return void 0 === Lb || Lb === Yb.kd ? null : String(Lb)
-     }
- 
-     function rb(bb) {
-       const Lb = (0, Hb.e)();
-       if (null !== Lb) return bb(Lb);
-       let Qb = null;
-       const Yb = (0, Vb.s)((() => {
-         const Lb = (0, Hb.e)();
-         null !== Lb && null === Qb && (Yb(), Qb = bb(Lb))
-       }));
-       return () => {
-         var bb;
-         Yb(), null === (bb = Qb) || void 0 === bb || bb()
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L239-L241` → after: `L128-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L128-L132) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L239-L241)

```diff
-         current: () => {
-           const Qb = (0, Hb.e)();
-           return null === Qb ? Lb : bb(Qb)()
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: RP ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: PP.reason
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L243-L250` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L134-L136) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L243-L250)

```diff
-         watch: Lb => rb((Yb => {
-           const Vb = bb(Yb);
-           let Hb = Vb();
-           return Lb(Hb), Qb((() => {
-             const bb = Vb();
-             bb !== Hb && (Hb = bb, Lb(bb))
-           }))
-         }))
+         discordLink: null === PP.name,
+         confirm: JP ? "general:reconnect" : PP.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L254-L314` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L140-L141) · [Before (L254-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L254-L314)

```diff
-   44816: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => mb
-     });
-     var Yb = Qb(39482),
-       Vb = Qb(44822),
-       Hb = Qb(44828);
- 
-     function Sb() {
-       var bb, Lb;
-       return null !== (bb = null === (Lb = (0, Yb.e)()) || void 0 === Lb ? void 0 : Lb.itemBridgeSources) && void 0 !== bb ? bb : Hb.d
-     }
- 
-     function rb(bb) {
-       return {
-         current: () => Sb().states[bb].current(),
- ... (45 more removed lines; see GitHub link above)
+   39632: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L316-L889` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/275.js#L143-L144) · [Before (L316-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/275.js#L316-L889)

```diff
-   44828: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => fb
-     });
-     var Yb = Qb(43536),
-       Vb = Qb(40306);
- 
-     function Hb(bb) {
-       return {
-         current: () => bb,
-         watch: () => () => {}
-       }
-     }
- 
-     function Sb() {}
-     const rb = Object.freeze([0, 0, 0]),
- ... (558 more removed lines; see GitHub link above)
+   39636: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L20) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   57226: (bb, Lb, Qb) => {
+   43926: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP,
+       e: () => fP
+     });
+     const AP = "The world isn't loaded, so no blocks can be seen.",
+       fP = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43161: (PP, JP, RP) => {
+     function AP(PP) {
+       return !(!PP.lobbyLeaderboardInfo && !PP.lobbyManage)
+     }
+     RP.d(JP, {
+       d: () => AP
+     })
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L23) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L9)

```diff
-       g: () => mb
+       i: () => AP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L11-L24` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L25-L30) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L24)

```diff
-     var Yb = Qb(40741),
-       Vb = Qb(42390),
-       Hb = Qb(42385);
- 
-     function Sb(bb, Lb, Qb, Yb) {
-       const Vb = Hb.r;
-       Lb.fill(0), bb.gravity.toArray(Lb, Vb.gravity), bb.colorDead.toArray(Lb, Vb.colorDead), Qb[Vb.ramp] = bb.useRampGradients ? 1 : 0;
-       const Sb = bb.getColorGradients(),
-         rb = wb(bb, Sb, "colour", Yb);
-       Qb[Vb.colorCount] = rb;
-       for (let Hb = 0; Hb < rb; Hb++) {
-         var fb;
-         const bb = Sb[Xb(Sb, Hb)];
-         Lb[Vb.colorPositions + Hb] = bb.gradient, bb.color1.toArray(Lb, Vb.color1 + 4 * Hb), (null !== (fb = bb.color2) && void 0 !== fb ? fb : bb.color1).toArray(Lb, Vb.color2 + 4 * Hb)
+     const AP = 3,
+       fP = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L26-L34` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L32-L38) · [Before (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L26-L34)

```diff
-       const mb = bb.getVelocityGradients(),
-         Ab = wb(bb, mb, "Xk", Yb);
-       Qb[Vb.velocityCount] = Ab;
-       for (let Hb = 0; Hb < Ab; Hb++) ab(Lb, Vb.Xk + 4 * Hb, mb[Xb(mb, Hb)]);
-       const Fb = bb.useRampGradients ? bb.getColorRemapGradients() : null,
-         Gb = wb(bb, Fb, "colour remap", Yb);
-       Qb[Vb.remapCount] = Gb;
-       for (let Hb = 0; Hb < Gb; Hb++) ab(Lb, Vb.remap + 4 * Hb, Fb[Xb(Fb, Hb)])
-     }
+   },
+   40638: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP,
+       g: () => fP
+     });
+     let AP = () => null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L36-L40` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L40-L41) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L36-L40)

```diff
-     function rb() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * Hb.m)
-       }
+     function fP(PP) {
+       AP = PP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L45-L49` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L45) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L45-L49)

```diff
-       return Ab(bb, fb), !ib(fb, Lb.key) && (Lb.key.length = 0, Lb.key.push(...fb), Lb.key.length > 0 && function(bb, Lb) {
-         for (let Qb = 0; Qb < Hb.m; Qb++) Vb.j.GetCurrentGradient(Qb / Hb.m, bb, ((bb, Lb, Qb) => {
-           Yb.Color3.LerpToRef(bb.color, Lb.color, Qb, Fb)
-         })), Lb[4 * Qb] = 255 * Fb.r, Lb[4 * Qb + 1] = 255 * Fb.g, Lb[4 * Qb + 2] = 255 * Fb.b, Lb[4 * Qb + 3] = 255
-       }(bb.getRampGradients(), Lb.texels), !0)
+       return AP(PP, JP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L52-L58` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L63-L66) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L52-L58)

```diff
-     function Ab(bb, Lb) {
-       Lb.length = 0;
-       const Qb = bb.useRampGradients ? bb.getRampGradients() : null;
-       if (null !== Qb && void 0 !== Qb && Qb.length) {
-         Lb.push(Qb.length);
-         for (const bb of Qb) Lb.push(bb.gradient, bb.color.r, bb.color.g, bb.color.b)
-       }
+     function IP(PP) {
+       var JP, RP;
+       const AP = (0, sP.h)();
+       return AP ? null === (JP = (0, fP.e)(AP.api, PP[0], PP[1], PP[2])) || void 0 === JP || null === (RP = JP.persisted) || void 0 === RP ? void 0 : RP.shared : void 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L62-L63` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L69-L70) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L62-L63)

```diff
-     function wb(bb, Lb, Qb, Yb) {
-       return Lb ? Lb.length > Hb.c ? (Yb(`particleStops:${Qb}`, `GPU particles use the first 2 and last ${Hb.c-2} of more than ${Hb.c} ${Qb} gradient stops (${bb.name})`), Hb.c) : Lb.length : 0
+     function gP(PP) {
+       return `${PP[0]},${PP[1]},${PP[2]}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L66-L67` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L76-L77) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L66-L67)

```diff
-     function Xb(bb, Lb) {
-       return Lb < 2 || bb.length <= Hb.c ? Lb : bb.length - Hb.c + Lb
+     function zP() {
+       return yP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L72-L73` → after: `L80-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L80-L98) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L72-L73)

```diff
-     function kb(bb, Lb, Qb) {
-       return Sb(bb, Gb, Tb, Qb), Lb && ib(Tb, Lb) ? null : Tb.slice()
+     function pP(PP) {
+       const JP = null !== vP && vP.key === gP(PP.pos) ? vP.type : null;
+       if (null === JP) return PP;
+       let RP = null;
+       if ("Iron" === JP) {
+         const {
+           cachedPasskey: JP,
+           ...AP
+         } = xP(PP.pos);
+         RP = {
+           jG: null !== JP && void 0 !== JP ? JP : [0, 0, 0, 0],
+           ...AP
+         }
+       }
+       return {
+         ...PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L76-L81` → after: `L101-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L101-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L101-L215) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L76-L81)

```diff
-     function ib(bb, Lb) {
-       if (bb.length !== Lb.length) return !1;
-       for (let Qb = 0; Qb < bb.length; Qb++)
-         if (bb[Qb] !== Lb[Qb]) return !1;
-       return !0
-     }
+     function xP(PP) {
+       const JP = IP(PP),
+         RP = null === JP || void 0 === JP ? void 0 : JP.ownerDbId,
+         AP = function(PP) {
+           var JP;
+           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IP(PP);
+           const AP = gP(PP),
+             fP = jP.get(AP);
+           return fP ? fP.lastOpened < (null !== (JP = null === RP || void 0 === RP ? void 0 : RP.passkeyLastUpdated) && void 0 !== JP ? JP : 0) ? (jP.delete(AP), null) : [...fP.jG] : null
+         }(PP, JP);
+       return void 0 === RP ? {
+         cachedPasskey: AP
+       } : {
+         ownerDbId: RP,
+         cachedPasskey: AP
+       }
+ ... (99 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L83` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L217) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L83)

```diff
-     function ab(bb, Lb, Qb) {
+     function SP() {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L85` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L219-L220) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L85)

```diff
-       bb[Lb] = Qb.gradient, bb[Lb + 1] = Qb.factor1, bb[Lb + 2] = null !== (Yb = Qb.factor2) && void 0 !== Yb ? Yb : Qb.factor1
+       const JP = null === (PP = (0, sP.h)()) || void 0 === PP ? void 0 : PP.api.localId;
+       return void 0 === JP || JP === AP.Yc ? null : String(JP)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L87-L96` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L222-L229) · [Before (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L87-L96)

```diff
-   },
-   45262: (bb, Lb, Qb) => {
-     function Yb(bb, Lb, Qb) {
-       const Yb = Lb * Lb * 4,
-         Vb = bb[0].layers,
-         Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
-         Sb = new Uint8Array(Hb * Yb);
-       bb.forEach(((Lb, Qb) => {
-         const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
-         Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
+ 
+     function GP(PP) {
+       const JP = (0, sP.h)();
+       if (null !== JP) return PP(JP);
+       let RP = null;
+       const AP = (0, fP.r)((() => {
+         const JP = (0, sP.h)();
+         null !== JP && null === RP && (AP(), RP = PP(JP))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L98-L109` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L231-L233) · [Before (L98-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L98-L109)

```diff
-       const rb = Math.max(1, Math.min(Hb, Qb || Hb));
-       if (rb === Hb) return [{
-         pixels: Sb,
-         layers: Hb
-       }];
-       const fb = [];
-       for (let mb = 0; mb < Hb; mb += rb) {
-         const bb = Math.min(Hb, mb + rb);
-         fb.push({
-           pixels: Sb.slice(mb * Yb, bb * Yb),
-           layers: bb - mb
-         })
+       return () => {
+         var PP;
+         AP(), null === (PP = RP) || void 0 === PP || PP()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L120-L141` → after: `L238-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L238-L250) · [Before (L120-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L120-L141)

```diff
-       var Yb, Hb;
-       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
-       Vb.set(bb, Sb);
-       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
-       Sb.set(Lb[0], rb);
-       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
-       if (fb) return fb.built;
-       const mb = {
-         urls: [...Lb],
-         built: Qb()
-       };
-       return rb.push(mb), mb.built.catch((() => {
-         rb.splice(rb.indexOf(mb), 1)
-       })), mb.built
-     }
-   },
- ... (6 more removed lines; see GitHub link above)
+       return {
+         current: () => {
+           const RP = (0, sP.h)();
+           return null === RP ? JP : PP(RP)()
+         },
+         watch: JP => GP((AP => {
+           const fP = PP(AP);
+           let sP = fP();
+           return JP(sP), RP((() => {
+             const PP = fP();
+             PP !== sP && (sP = PP, JP(PP))
+           }))
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L148` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L254) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L148)

```diff
-   57273: (bb, Lb, Qb) => {
+   45171: (PP, JP, RP) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L150-L152` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L256) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L150-L152)

```diff
-       createLiteRendererAsync: () => UA,
-       liteBabylonBackend: () => tb,
-       setPipelineFailureHook: () => rL
+       c: () => wP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L154-L199` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L258-L260) · [Before (L154-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L154-L199)

```diff
-     var Yb = Qb(40741),
-       Vb = Qb(41076),
-       Hb = Qb(41502),
-       Sb = Qb(40806),
-       rb = Qb(41512);
-     class fb extends rb.d {
-       constructor() {
-         for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-         super(...Lb), this.color = new Yb.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: Lb[0].N_().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (30 more removed lines; see GitHub link above)
+     var AP = RP(39781),
+       fP = RP(45177),
+       sP = RP(45185);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L201-L253` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L262-L264) · [Before (L201-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L201-L253)

```diff
-     function ab(bb, Lb) {
-       bb.updateColor4("color", Lb.color, Lb.alpha)
-     }
-     var lb = Qb(41437),
-       Nb = Qb(40872);
-     var sb = Qb(40822),
-       xb = Qb(40765),
-       zb = Qb(41420),
-       Pb = Qb(41432),
-       gb = Qb(40792),
-       Jb = Qb(40800),
-       eb = Qb(40811);
-     const Kb = xb.d.GLSL;
-     class pb {
-       constructor(bb, Lb) {
-         this.name = bb, this.hT = Lb, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.x_ = {
- ... (37 more removed lines; see GitHub link above)
+     function SP() {
+       var PP, JP;
+       return null !== (PP = null === (JP = (0, AP.h)()) || void 0 === JP ? void 0 : JP.itemBridgeSources) && void 0 !== PP ? PP : sP.c
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L258` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L268-L274) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L258)

```diff
-       return Mb.has(bb)
+       return {
+         current: () => SP().states[PP].current(),
+         watch: JP => (0, fP.i)((RP => {
+           const AP = RP.itemBridgeSources.states[PP];
+           return JP(AP.current()), AP.watch(JP)
+         }))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L262` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L278-L280) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L262)

```diff
-       Mb.add(bb)
+       return {
+         watch: JP => (0, fP.i)((RP => RP.itemBridgeSources.events[PP].watch(JP)))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L265-L281` → after: `L283-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L283-L287) · [Before (L265-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L265-L281)

```diff
-       create: (bb, Lb) => ((0, sb.n)(bb, new pb(bb.name, Lb)), Jb.b.defines()),
-       write: () => {},
-       addFeature: (bb, Lb) => {
-         const Qb = bb.mirror;
-         Lb.feature === Pb.g && Lb.state.dirLightCount > 0 && (bb.disableLighting = !0, (0, gb.bb)(bb)), "BLOXD_LIGHTING" in Lb.defines && (0, Nb.j)(Qb), Lb.feature === zb.f && ((0, lb.g)(Lb.state, Kb), function(bb, Lb) {
-           const Qb = bb.N_().MG();
-           setTimeout((() => {
-             Qb.atlasArrays(Lb.sources).then((Qb => {
-               (0, lb.b)(bb, Lb, Qb.map((bb => ({
-                 atlas: bb,
-                 layers: bb.layers
-               }))), Qb[0].layerWidth, Kb)
-             })).catch((bb => {
-               console.error("Failed to build the atlas's texture arrays", bb)
-             }))
-           }))
- ... (1 more removed lines; see GitHub link above)
+       states: {
+         inventory: GP("inventory"),
+         hotbar: GP("hotbar"),
+         crafting: GP("crafting"),
+         heldItemAim: GP("heldItemAim")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L283-L289` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L289-L297) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L283-L289)

```diff
-       texture: (bb, Lb, Qb) => {
-         let {
-           data: Yb,
-           sets: Vb
-         } = Qb;
-         var Hb;
-         (jb(bb), Yb) && (bb.uvSet = null !== (Hb = null === Vb || void 0 === Vb ? void 0 : Vb.coordinatesIndex) && void 0 !== Hb ? Hb : 0, (0, sb._)(bb.matrix, null !== Vb && void 0 !== Vb ? Vb : {}))
+       events: {
+         hotbarSlotRequested: lP("hotbarSlotRequested"),
+         hotbarScrolled: lP("hotbarScrolled"),
+         numberKeyPressed: lP("numberKeyPressed"),
+         inventoryDropRequested: lP("inventoryDropRequested"),
+         chestToggled: lP("chestToggled"),
+         chestRefreshed: lP("chestRefreshed"),
+         inventorySynced: lP("inventorySynced"),
+         enchantingTableOpened: lP("enchantingTableOpened")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L291-L372` → after: `L299-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L299-L309) · [Before (L291-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L291-L372)

```diff
-       cube: jb,
-       canvas: (bb, Lb, Qb) => {
-         let {
-           width: Yb,
-           height: Vb,
-           mipmaps: Hb,
-           samplingMode: Sb = eb.k.trilinear,
-           hasAlpha: rb = !1,
-           wrap: fb = eb.d.clamp
-         } = Qb;
-         const mb = function(bb) {
-             return bb.getContext("2d", {
-               willReadFrequently: !0
-             }), bb
-           }(bb.MG().createCanvas(Yb, Vb)),
-           Ab = new eb.n("2d", {
- ... (66 more removed lines; see GitHub link above)
+       commands: {
+         selectHotbarSlot: PP => SP().commands.selectHotbarSlot(PP),
+         removeInventoryItem: PP => SP().commands.removeInventoryItem(PP),
+         swapInventorySlots: PP => SP().commands.swapInventorySlots(PP),
+         moveInventoryItem: PP => SP().commands.moveInventoryItem(PP),
+         quickMoveInventoryItem: PP => SP().commands.quickMoveInventoryItem(PP),
+         closeChest: PP => SP().commands.closeChest(PP),
+         focusCrafting: PP => SP().commands.focusCrafting(PP),
+         craftRecipe: PP => SP().commands.craftRecipe(PP),
+         salvageItem: PP => SP().commands.salvageItem(PP),
+         enchantItem: PP => SP().commands.enchantItem(PP)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L374-L409` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L311-L312) · [Before (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L374-L409)

```diff
-       WAb: () => {},
-       setBabylonFog: () => {},
-       RAb: hb,
-       YFb: () => {},
-       linesFromArrays: (bb, Lb, Qb) => (0, Hb.i)(bb, Lb, Qb, fb),
-       tT: () => {},
-       QFb: hb
-     };
-     var Cb = Qb(57331),
-       qb = Qb(57344),
-       ub = Qb(57355);
-     class cb {
-       constructor(bb) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const Lb = new Promise((bb => {
-           this.refused = bb
- ... (20 more removed lines; see GitHub link above)
+       queries: {
+         enchantingOffer: PP => SP().queries.enchantingOffer(PP)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L412-L413` → after: `L315-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L315-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L315-L321) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L412-L413)

```diff
-     var yb = Qb(45262),
-       Wb = Qb(42398);
+   },
+   45185: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => lP
+     });
+     var AP = RP(43926),
+       fP = RP(40631);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L416-L430` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L324-L327) · [Before (L416-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L416-L430)

```diff
-       return Math.max(4, 4 * Math.ceil(bb / 4))
-     }
- 
-     function Ub(bb, Lb, Qb, Yb) {
-       const Vb = bb.createBuffer({
-         label: Yb,
-         size: Db(Lb.byteLength),
-         usage: Qb,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(Vb.getMappedRange(), 0, Lb.byteLength).set(new Uint8Array(Lb.buffer, Lb.byteOffset, Lb.byteLength)), Vb.unmap(), Vb
-     }
- 
-     function Zb(bb, Lb) {
-       return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
+       return {
+         current: () => PP,
+         watch: () => () => {}
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L433-L439` → after: `L330-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L330-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L330-L403) · [Before (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L433-L439)

```diff
-     function nb(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = bb.createTexture({
-           label: Hb,
-           size: {
-             width: Qb,
-             height: Yb,
-             depthOrArrayLayers: Vb
+     function SP() {}
+     const GP = Object.freeze([0, 0, 0]),
+       lP = {
+         states: {
+           health: sP({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: sP({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (58 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L441-L486` → after: `L405-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L405-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L405-L460) · [Before (L441-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L441-L486)

```diff
-           format: "rgba8unorm",
-           mipLevelCount: Zb(Qb, Yb),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         rb = (Lb, Qb, Yb, Hb) => {
-           bb.queue.writeTexture({
-             texture: Sb,
-             mipLevel: Qb
-           }, Lb, {
-             bytesPerRow: 4 * Yb,
-             rowsPerImage: Hb
-           }, {
-             width: Yb,
-             height: Hb,
-             depthOrArrayLayers: Vb
-           })
- ... (30 more removed lines; see GitHub link above)
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+           chestToggled: {
+             watch: () => () => {}
+           },
+           chestRefreshed: {
+ ... (40 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L488-L522` → after: `L462-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L462-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L462-L561) · [Before (L488-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L488-L522)

```diff
-         }(Lb, Qb, Yb, Vb)) rb(mb.data, fb++, mb.width, mb.height);
-       return Sb
-     }
-     const vb = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
-     function Rb(bb) {
-       if (bb.startsWith("data:")) {
-         const Lb = bb.search(/[;,]/);
-         return `data:${Lb>5?bb.slice(5,Lb):""} URL of ${bb.length} characters`
-       }
-       return bb.length > 80 ? `${bb.slice(0,80)}...` : bb
-     }
-     async function db(bb) {
- ... (19 more removed lines; see GitHub link above)
+         },
+         commands: {
+           selectHotbarSlot: SP,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: SP,
+           setInventoryOpen: SP,
+           changeIronChestPasskey: SP,
+           dragReplayCamera: SP,
+           applyTemporaryThirdPerson: SP,
+           holdEmoteWheel: SP,
+           recordFlyingMiddleText: SP,
+           focusCrafting: SP,
+           craftRecipe: () => ({
+ ... (84 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L524-L589` → after: `L563-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L563-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L563-L585) · [Before (L524-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L524-L589)

```diff
-     }
- 
-     function LL(bb, Lb) {
-       return (0, yb.e)(bb, Lb.urls, (async () => {
-         const Qb = await Promise.all(Lb.urls.map((async (bb, Qb) => {
-             var Yb, Vb, Hb, Sb, rb;
-             return null !== (Sb = null !== (Vb = null === (Hb = Lb.pixels) || void 0 === Hb ? void 0 : Hb[Qb]) && void 0 !== Vb ? Vb : null, rb = Lb.layerWidth, Yb = null !== Sb && void 0 !== Sb && Sb.byteLength && rb && Sb.byteLength % (rb * rb * 4) === 0 ? {
-               pixels: Sb,
-               layerWidth: rb,
-               layers: Sb.byteLength / (rb * rb * 4)
-             } : null) && void 0 !== Yb ? Yb : await async function(bb) {
-               const {
-                 pixels: Lb,
-                 width: Qb
-               } = await bL(bb);
-               return {
- ... (50 more removed lines; see GitHub link above)
+   },
+   45126: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => aP,
+       f: () => hP,
+       g: () => YP,
+       h: () => TP,
+       j: () => nP
+     });
+     var AP = RP(43318),
+       fP = RP(433),
+       sP = RP(2437),
+       SP = RP(2449),
+       GP = RP(5441),
+       lP = RP(40638),
+       wP = RP(1637),
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L592-L594` → after: `L588-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L588-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L588-L597) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L592-L594)

```diff
-       for (const Lb of (0, Wb.n)(bb))
-         if (!YL.has((0, Wb.j)(Lb))) return !1;
-       return !0
+       const JP = new Map,
+         RP = RP => {
+           if ("string" !== typeof RP) return;
+           let AP = JP.get(RP);
+           return void 0 === AP && (AP = PP(RP), void 0 !== AP && JP.set(RP, AP)), AP
+         };
+       return new Proxy({}, {
+         get: (PP, JP) => RP(JP),
+         has: (PP, JP) => void 0 !== RP(JP)
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L598-L605` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L601-L602) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L598-L605)

```diff
-       const Lb = YL.get(bb);
-       if (!Lb) return null;
-       const [Qb, Yb, Vb] = Lb;
-       return {
-         srcFactor: QL.get(Qb),
-         dstFactor: QL.get(Yb),
-         operation: Vb
-       }
+       const JP = (0, GP.b)(PP);
+       return void 0 !== JP && (0, GP.f)(JP) === PP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L621-L637` → after: `L607-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L607-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L607-L626) · [Before (L621-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L621-L637)

```diff
-       mL(bb) || (null === (Hb = SL) || void 0 === Hb || Hb(Lb, Qb, Yb, Vb))
-     }
-     class FL {
-       constructor(bb) {
-         this.resources = bb, this.matrixKey = {
-           capacity: 0
-         }, this.attributesKey = {
-           capacity: 0
-         }, this.inputs = Object.create(null);
-         for (let Lb = 0; Lb < 4; Lb++) this.inputs[`world${Lb}`] = new GL(this.matrixKey, 16 * Lb, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
-       }
-       bind(bb, Lb) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, bb, !0), Lb && this.resources.vertexBufferCreated(this.attributesKey, Lb, !0)
- ... (1 more removed lines; see GitHub link above)
+       const RP = null === (JP = (0, IP.h)()) || void 0 === JP ? void 0 : JP.tables;
+       if (void 0 === RP || !LP(PP)) return;
+       const AP = {
+           displayName: RP.getDisplayName(PP)
+         },
+         fP = RP.getItemStat(PP, "description");
+       void 0 !== fP && null !== fP && (AP.description = fP);
+       const {
+         rootName: sP
+       } = RP.getMetaInfo(PP);
+       sP !== PP && (AP.rootName = sP);
+       const SP = RP.getItemStat(PP, "armourReduction");
+       return void 0 !== SP && null !== SP && (AP.armourReduction = SP), AP
+     }(0, IP.t)((PP => {
+       pP = PP
+     }));
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L639-L652` → after: `L628-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L628-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L628-L648) · [Before (L639-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L639-L652)

```diff
-     class wL extends FL {
-       constructor(bb, Lb, Qb) {
-         super(bb), this.mesh = Lb, this.rowStride = void 0, this.matrices = null, this.attributes = null;
-         const Yb = this.inputs;
-         let Vb = 0;
-         for (const {
-             size: Sb
-           }
-           of Qb) Vb += Sb;
-         for (const {
-             name: Sb,
-             offset: rb,
-             size: fb,
-             type: mb
+     let DP = null;
+     const TP = {
+         inventory: function() {
+           const PP = zP.c.states.inventory;
+           let JP = null;
+           const RP = PP => {
+             var RP;
+             return null === PP.chest ? PP : ((null === (RP = JP) || void 0 === RP ? void 0 : RP.from) === PP && JP.chestVersion === (0, yP.d)() || (JP = {
+               from: PP,
+               chestVersion: (0, yP.d)(),
+               view: {
+                 ...PP,
+                 chest: (0, yP.l)(PP.chest)
+               }
+             }), JP.view)
+           };
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L654-L774` → after: `L650-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L650-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L650-L664) · [Before (L654-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L654-L774)

```diff
-           of Qb) Yb[Sb] = new GL(this.attributesKey, 4 * rb, 4 * Vb, fb, !0, mb);
-         this.rowStride = Vb, bb.HYb.set(Lb, this);
-         const Hb = Lb.isVerticesDataPresent;
-         Lb.isVerticesDataPresent = (bb, Qb) => bb in Yb || Hb.call(Lb, bb, Qb)
-       }
-       attach(bb, Lb) {
-         this.matrices = bb, this.attributes = Lb, this.bind(bb, Lb), this.mirror(bb, bb.length, bb.length / 16)
-       }
-       rebind() {
-         this.bind(this.matrices, this.attributes)
-       }
-       BYb(bb) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, bb ? 64 * bb : void 0)
-       }
-       hYb() {
-         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
- ... (105 more removed lines; see GitHub link above)
+         }(),
+         crafting: zP.c.states.crafting,
+         stationItems: {
+           current() {
+             var PP;
+             return (null === (PP = DP) || void 0 === PP ? void 0 : PP.namesVersion) !== (0, GP.g)() && (DP = {
+               namesVersion: (0, GP.g)(),
+               items: {
+                 enchantable: xP((PP => {
+                   const JP = (0, GP.b)(PP);
+                   return void 0 !== JP && null !== pP && pP.enchantmentPerksOf(JP).length > 0 || void 0
+                 })),
+                 salvageable: xP((PP => !(!LP(PP) || null === (0, lP.d)(PP)) || void 0))
+               }
+             }), DP.items
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L776-L782` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L666) · [Before (L776-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L776-L782)

```diff
-           writeMask: rb
-         }]
-       } : {
-         ...bb,
-         constants: {
-           ...bb.constants,
-           [TL]: 1
+           watch: () => () => {}
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L784-L815` → after: `L668-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L668-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L668-L681) · [Before (L784-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L784-L815)

```diff
-         targets: [{
-           format: Sb,
-           writeMask: rb
-         }]
-       }
-     }
- 
-     function lL(bb, Lb) {
-       bb._renderables.push(Lb)
-     }
- 
-     function NL(bb) {
-       return bb._device
-     }
- 
-     function sL(bb) {
- ... (16 more removed lines; see GitHub link above)
+         itemInfo: function() {
+           let PP = null;
+           const JP = () => {
+             var JP;
+             return (null === (JP = PP) || void 0 === JP ? void 0 : JP.namesVersion) !== (0, GP.g)() && (PP = {
+               namesVersion: (0, GP.g)(),
+               infos: xP(HP)
+             }), PP.infos
+           };
+           return {
+             current: JP,
+             watch: RP => (0, SP.o)((AP => {
+               AP.some(ZP) && (PP = null, RP(JP()))
+             }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L817-L821` → after: `L683-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L683-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L683-L691) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L817-L821)

```diff
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
+         }(),
+         creativeVisibility: (0, SP.k)((function() {
+           const PP = {};
+           for (const fP of null !== (JP = null === (RP = pP) || void 0 === RP ? void 0 : RP.creativeItemIds()) && void 0 !== JP ? JP : []) {
+             var JP, RP, SP, lP;
+             const wP = (0, GP.f)(fP);
+             if (void 0 === wP) continue;
+             const IP = null !== (SP = sP.b.get((0, AP.d)(wP, "showInCreativeInven"))) && void 0 !== SP ? SP : null === (lP = pP) || void 0 === lP ? void 0 : lP.showInCreativeInvenOf(fP);
+             "boolean" === typeof IP && (PP[wP] = IP)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L823-L872` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L693-L695) · [Before (L823-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L823-L872)

```diff
-         }]
-       })
-     }
-     const PL = "greater-equal",
-       gL = 2e5,
-       JL = 1e5,
-       eL = new WeakMap;
- 
-     function KL(bb, Lb) {
-       let Qb = eL.get(bb);
-       if (!Qb) {
-         Qb = {
-           module: bb.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
- ... (34 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, fP.O)((0, wP.c)().lobbyName),
+             shownInGame: PP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L874` → after: `L697-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L697-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L697-L744) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L874)

```diff
-         }), Qb.pipelines.set(Yb, Vb)
+         }), ["connectedGameChanged"], (0, SP.i)("ShowInCreativeInven")),
+         fullInventory: (0, SP.k)(nP, [], (0, SP.j)("useInventory", "useFullInventory"))
+       },
+       hP = {
+         inventoryDropRequested: zP.c.events.inventoryDropRequested,
+         chestToggled: zP.c.events.chestToggled,
+         chestRefreshed: zP.c.events.chestRefreshed,
+         inventorySynced: zP.c.events.inventorySynced,
+         enchantingTableOpened: zP.c.events.enchantingTableOpened
+       },
+       aP = {
+         removeInventoryItem: zP.c.commands.removeInventoryItem,
+         swapInventorySlots: zP.c.commands.swapInventorySlots,
+         moveInventoryItem: zP.c.commands.moveInventoryItem,
+         quickMoveInventoryItem: zP.c.commands.quickMoveInventoryItem,
+         closeChest: zP.c.commands.closeChest,
+ ... (32 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L876-L915` → after: `L746-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L746-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L746-L758) · [Before (L876-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L876-L915)

```diff
-       return Vb
-     }
- 
-     function pL(bb, Lb, Qb) {
-       const Yb = Lb.eye,
-         Vb = Lb.viewMatrix;
-       bb[0] = Yb[0] + Vb[2] * Qb, bb[1] = Yb[1] + Vb[6] * Qb, bb[2] = Yb[2] + Vb[10] * Qb
-     }
-     var ML = Qb(41546),
-       oL = Qb(57223),
-       jL = Qb(40775),
-       IL = Qb(39531),
-       EL = Qb(42430);
-     const OL = Math.PI,
-       BL = OL / 1.95,
-       hL = [5e-4 / 94, 125e-7, 5e-4 / 18],
- ... (24 more removed lines; see GitHub link above)
+   },
+   39748: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       h: () => IP,
+       j: () => SP,
+       k: () => fP,
+       l: () => GP,
+       m: () => wP
+     });
+     class AP extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L951-L988` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L763) · [Before (L951-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L951-L988)

```diff
-       return WL.replace(new RegExp(`\\b(${DL.join("|")})\\b`, "g"), (Lb => UL(Lb, bb)))
-     }
- 
-     function nL(bb, Lb, Qb) {
-       return {
-         position: Lb,
-         exposure: `${bb}.exposure`,
-         turbidity: `${bb}.turbidity`,
-         rayleigh: `${bb}.rayleigh`,
-         zenithOffset: `${bb}.zenithOffset`,
-         tint: Qb
-       }
-     }
-     const vL = [128, 64],
-       RL = {
-         texture: "earthSkyLut",
- ... (22 more removed lines; see GitHub link above)
+       return PP instanceof RangeError && /call stack/i.test(PP.message) || PP instanceof Error && "InternalError" === PP.name && /recursion/i.test(PP.message)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L991-L992` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L767-L769) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L991-L992)

```diff
-     function bQ(bb, Lb) {
-       return `fn ${bb}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Lb}.y;\n\tlet fogEnd = ${Lb}.z;\n\tlet fogDensity = ${Lb}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Lb}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+     function SP(PP) {
+       var JP;
+       return PP instanceof WebAssembly.RuntimeError || PP instanceof AP || fP(PP) && sP.test(null !== (JP = PP.stack) && void 0 !== JP ? JP : "")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1024-L1054` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L773-L774) · [Before (L1024-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1024-L1054)

```diff
-       const Qb = new Map;
-       let Yb = 0;
-       const Vb = [],
-         Hb = [],
-         Sb = [];
-       for (const mb of Lb) {
-         var rb, fb;
-         const Lb = null !== (rb = mb.type.trim().split(/\s+/).pop()) && void 0 !== rb ? rb : mb.type,
-           Ab = QQ.get(Lb);
-         if (!Ab) throw new Error(`Lite: no uniform layout for ${mb.name}: ${mb.type}`);
-         const Fb = null !== (fb = mb.arraySize) && void 0 !== fb ? fb : 0,
-           wb = Fb ? 4 : Ab.align;
-         Yb = Math.ceil(Yb / wb) * wb;
-         const Xb = Fb ? 4 * Math.ceil(Ab.floats / 4) : Ab.floats;
-         if (Qb.set(mb.name, {
-             offset: Yb,
- ... (15 more removed lines; see GitHub link above)
+       if (SP(PP)) throw PP;
+       console.error(JP, PP)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1152-L1167` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L777-L778) · [Before (L1152-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1152-L1167)

```diff
-     function TQ(bb, Lb) {
-       const Qb = `${IL.m}.lit != 0u`,
-         Yb = {
-           ...Lb,
-           luminance: `${bb}.exposure`,
-           turbidity: `${bb}.turbidity`,
-           rayleigh: `${bb}.rayleigh`,
-           yCameraOffset: `${bb}.zenithOffset.y`,
-           fogColour: `${bb}.fogColour`,
-           sunOpacity: `${bb}.sunOpacity`,
-           moonOpacity: `${bb}.moonOpacity`,
-           starOpacity: `${bb}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${bb}.skyLightColour, ${Qb})`,
-           ambientLightColour: `select(vec3f(1.0), ${bb}.ambientLightColour, ${Qb})`
-         };
-       return `BloxdSkyIn(${GQ.map((bb=>Yb[bb])).join(", ")})`
+     function lP(PP, JP, RP, fP, sP) {
+       if (JP % fP !== 0 || JP + RP > PP.byteLength) throw new AP(`${sP}: ${RP} bytes at ${JP}, ${fP}-aligned, outside ${PP.byteLength} bytes of memory`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1170-L1184` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L781-L782) · [Before (L1170-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1170-L1184)

```diff
-     function kQ(bb, Lb, Qb) {
-       const Yb = function(bb, Lb) {
-           return {
-             position: `${bb}.position`,
-             exposure: `${bb}.luminance`,
-             turbidity: `${bb}.turbidity`,
-             rayleigh: `${bb}.rayleigh`,
-             zenithOffset: `vec3f(${Lb}.zenithOffset.x, ${bb}.yCameraOffset, ${Lb}.zenithOffset.z)`,
-             tint: `${bb}.tint`
-           }
-         }("bloxdSpIn", bb),
-         Vb = nL(bb, Yb.position, Yb.tint),
-         Hb = Object.keys(Yb).filter((bb => Yb[bb] !== Vb[bb])).map((bb => `all(vec3f(${Yb[bb]}) == vec3f(${Vb[bb]}))`)),
-         Sb = dL(bb, Vb, "let bloxdSpPlain", !0 === Qb ? "" : Lb, Qb);
-       return `fn ${LQ.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Hb.join(" && ")}) {\n${Sb.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${dL(bb,Yb,"let bloxdSpColour",Lb)}\treturn BloxdSky(bloxdSpColour);\n}\n`
+     function wP(PP, JP, RP, AP, fP) {
+       return 0 === RP ? null : (lP(JP, RP, AP * PP.BYTES_PER_ELEMENT, PP.BYTES_PER_ELEMENT, fP), new PP(JP, RP, AP))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1188-L1189` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L785-L786) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1188-L1189)

```diff
-     function aQ(bb, Lb) {
-       return bb ? `\n\t${iQ} = ${Lb};\n` : ""
+     function IP(PP, JP, RP, AP, fP) {
+       return 0 === JP ? null : (lP(PP, JP, RP, AP, fP), new DataView(PP, JP, RP))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1191-L1200` → after: `L788-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L788-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L788-L806) · [Before (L1191-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1191-L1200)

```diff
-     const lQ = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${wQ}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${wQ}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
- 
-     function NQ(bb, Lb) {
-       if (!bb) return "";
-       const Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
-       if (!Lb) return `fn ${LQ.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${LQ.g}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${Qb}`;
-       const Yb = IL.h,
-         Vb = IL.x,
-         Hb = wQ;
-       return `${rQ.wgsl}@group(${Yb}) @binding(${Vb.lookup}) var ${fQ.texture}: texture_2d<f32>;\n@group(${Yb}) @binding(${Vb.lookupSampler}) var ${fQ.sampler}: sampler;\n@group(${Yb}) @binding(${Vb.uniform}) var<uniform> ${Hb}: ${HQ};\n@group(${Yb}) @binding(${Vb.cube}) var blox … [truncated]
+   },
+   39781: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP,
+       f: () => xP,
+       h: () => zP,
+       i: () => pP,
+       j: () => jP,
+       m: () => vP,
+       q: () => IP,
+       t: () => gP,
+       x: () => yP
+     });
+     class AP extends Error {
+       constructor(PP) {
+         super(`the join's code did not load: ${PP instanceof Error?PP.message:String(PP)}`, {
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1202` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L808-L812) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1202)

```diff
-     const sQ = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;
+     let fP = null,
+       sP = null,
+       SP = null;
+     const GP = [];
+     let lP = null;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1205-L1248` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L815-L818) · [Before (L1205-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1205-L1248)

```diff
-       const Qb = new Map(Lb),
-         Yb = [],
-         Vb = [],
-         Hb = () => 0 === Vb.length || Vb[Vb.length - 1].active;
-       let Sb = null;
-       const rb = () => {
-         const bb = [...Qb].filter((bb => {
-             let [, Lb] = bb;
-             return !0 !== Lb
-           })),
-           Lb = bb.map((bb => {
-             let [Lb] = bb;
-             return Lb
-           })).join("|");
-         Sb = bb.length ? new RegExp(`\\b(${Lb})\\b`, "g") : null
-       };
- ... (28 more removed lines; see GitHub link above)
+       try {
+         PP(JP)
+       } catch (RP) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", RP)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1254-L1328` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L822) · [Before (L1254-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1254-L1328)

```diff
-     function zQ(bb, Lb, Qb) {
-       return bb.replace(Lb, (bb => {
-         const Lb = Qb.get(bb);
-         return "string" === typeof Lb ? Lb : bb
-       }))
-     }
- 
-     function PQ(bb, Lb) {
-       var Qb;
-       const Yb = null !== (Qb = bb.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Qb ? Qb : [];
-       let Vb = 0;
-       const Hb = () => Yb[Vb],
-         Sb = () => Yb[Vb++],
-         rb = bb => {
-           const Qb = /^\d/.test(bb) ? bb : Lb.get(bb);
-           return "string" === typeof Qb ? parseInt(Qb) : Number.NaN
- ... (59 more removed lines; see GitHub link above)
+     function IP() {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1374-L1529` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L827) · [Before (L1374-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1374-L1529)

```diff
-       return Math.ceil(bb * bb / 32)
-     }
-     const LY = 8192,
-       QY = 1 << 18,
-       YY = 65536,
-       VY = 294912,
-       HY = 128,
-       SY = 4096,
-       rY = 16,
-       fY = 16385,
-       mY = 81921,
-       AY = 147457,
-       FY = 4194304;
-     const wY = [0, 0, 0],
-       XY = [0, 0, 0];
- 
- ... (140 more removed lines; see GitHub link above)
+       GP.push(PP), null !== lP && wP(PP, lP)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1533` → after: `L831-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L831-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L831-L837) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1533)

```diff
-       return Math.min(127, Math.max(0, Math.floor((.5 * bb + .5) * HY)))
+       return fP ??= Promise.all([RP.e(94), RP.e(127), RP.e(97), RP.e(181), RP.e(101), RP.e(246), RP.e(286), RP.e(125), RP.e(274), RP.e(105), RP.e(146), RP.e(342), RP.e(270), RP.e(343), RP.e(104), RP.e(245), RP.e(55), RP.e(188), RP.e(118), RP.e(231), RP.e(147), RP.e(344), RP.e(78) … [truncated]
+         JP.loadAudio(PP), lP = JP;
+         for (const PP of GP) wP(PP, JP);
+         return JP
+       })).catch((PP => {
+         throw fP = null, PP
+       })), fP
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1535-L1538` → after: `L839-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L839-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L839-L845) · [Before (L1535-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1535-L1538)

```diff
- 
-     function iY(bb, Lb, Qb, Yb, Vb) {
-       for (let Hb = 0; Hb < 4; Hb++)
-         for (let Sb = 0; Sb < 4; Sb++) Vb[4 * Hb + Sb] = bb[Lb + 4 * Hb] * Qb[Yb + Sb] + bb[Lb + 4 * Hb + 1] * Qb[Yb + 4 + Sb] + bb[Lb + 4 * Hb + 2] * Qb[Yb + 8 + Sb] + bb[Lb + 4 * Hb + 3] * Qb[Yb + 12 + Sb]
+     async function vP(PP, JP) {
+       try {
+         const RP = await jP(PP);
+         await RP.loadClientGame(JP)
+       } catch (RP) {
+         throw new AP(RP)
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1541-L1578` → after: `L848-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L848-L851) · [Before (L1541-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1541-L1578)

```diff
-     function aY(bb, Lb, Qb, Yb, Vb) {
-       const Hb = bb[0] - Lb,
-         Sb = bb[1] - Qb,
-         rb = bb[2] - Yb,
-         fb = bb[3] - Lb,
-         mb = bb[4] - Qb,
-         Ab = bb[5] - Yb,
-         Fb = bb[6] - Lb,
-         wb = bb[7] - Qb,
-         Xb = bb[8] - Yb;
-       if (Math.min(Hb, fb, Fb) > Vb || Math.max(Hb, fb, Fb) < -Vb) return !1;
-       if (Math.min(Sb, mb, wb) > Vb || Math.max(Sb, mb, wb) < -Vb) return !1;
-       if (Math.min(rb, Ab, Xb) > Vb || Math.max(rb, Ab, Xb) < -Vb) return !1;
-       const Gb = fb - Hb,
-         Tb = mb - Sb,
-         kb = Ab - rb,
- ... (22 more removed lines; see GitHub link above)
+     function yP(PP, JP) {
+       sP = {
+         running: PP,
+         shell: JP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1586-L1588` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L855-L856) · [Before (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1586-L1588)

```diff
-     function sY(bb) {
-       const [Lb, Qb, Yb] = NY.m;
-       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${bb.group}) @binding(${bb.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
+     function zP() {
+       return SP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1590-L1596` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L858-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L858-L867) · [Before (L1590-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1590-L1596)

```diff
- 
-     function xY(bb) {
-       let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Vb, Hb, Sb] = MQ, [rb, fb, mb] = pQ, Ab = Math.log2(KQ), Fb = Yb ? "var<private> bloxdSpCrossed: bool;\n" : "", wb = Yb ? "\t\t\tbloxdSpCrossed = true;\n" : "";
-       return `@group(${bb.group}) @binding(${bb.Uw}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${bb.group}) @binding(${bb.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Qb?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Fb}struct BloxdSpBoxE … [truncated]
+     async function pP(PP) {
+       const JP = sP;
+       if ((null === JP || void 0 === JP ? void 0 : JP.running) !== PP) throw new Error("the core's session has ended");
+       const RP = await jP(JP.shell.audio).catch((PP => {
+         throw new AP(PP)
+       }));
+       if (null !== SP) return SP;
+       if (sP !== JP || PP.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (SP = RP.startGameHost(PP, JP.shell), null === SP) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return SP
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1608-L1609` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L871) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1608-L1609)

```diff
-       const bb = zY;
-       return `${sY(bb)}${xY(bb,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${NY.b}>,\n}\n@group(${bb.group}) @binding(${bb.work}) var<uniform> bloxd … [truncated]
+       null !== SP && (null !== lP ? lP.endGameHost(SP) : SP.closeGame()), SP = null, sP = null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1611-L1612` → after: `L873-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L873-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L873-L882) · [Before (L1611-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1611-L1612)

```diff
-     const gY = 2;
-     const JY = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
+   },
+   43318: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => sP,
+       d: () => GP
+     });
+     var AP = RP(457),
+       fP = RP(6095);
+     const sP = new Set(fP.q),
+       SP = new Map;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L1615-L1627` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/276.js#L885-L888) · [Before (L1615-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/276.js#L1615-L1627)

```diff
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const Yb = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Lb.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         Vb = "trace" === Qb || "lit" === Qb,
-         Hb = "maskEdge" === Qb ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         Sb = Vb ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Lb.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         rb = bb.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Vb?function(){const[bb,Lb,Qb]=NY.m;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         fb = bb.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Lb.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Lb.renderOffset} … [truncated]
-       return `${Yb}${rb}${fb}`
-     }
-     const KY = "bloxdSpOwnTexture";
- 
-     function pY(bb) {
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${bb.texture}) - 1u)))`
+       let RP = SP.get(JP);
+       void 0 === RP && (RP = new Map, SP.set(JP, RP));
+       let fP = RP.get(PP);
+       return void 0 === fP && (fP = `${PP}${(0,AP.y)(JP)}`, RP.set(PP, fP)), fP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L21` → after: `L4-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L34) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L21)

```diff
-   39580: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       capturePreviewPicture: () => ib,
-       holdPreviewsLow: () => Xb,
-       openLiveFigure: () => kb,
-       pageRenderBackend: () => wb,
-       rasterNametag: () => Ab.rasterNametag,
-       yoursOnly: () => Fb
-     });
-     var Yb = Qb(36893),
-       Vb = Qb(36881),
-       Hb = Qb(4768),
-       Sb = Qb(5536),
-       rb = Qb(39157),
-       fb = Qb(39177),
-       mb = Qb(39181),
- ... (2 more removed lines; see GitHub link above)
+   57659: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => pP,
+       f: () => GP,
+       i: () => SP,
+       j: () => wP
+     });
+     var AP = RP(41084),
+       fP = RP(42743),
+       sP = RP(42735);
+ 
+     function SP(PP, JP, RP, AP) {
+       const fP = sP.v;
+       JP.fill(0), PP.gravity.toArray(JP, fP.gravity), PP.colorDead.toArray(JP, fP.colorDead), RP[fP.ramp] = PP.useRampGradients ? 1 : 0;
+       const SP = PP.getColorGradients(),
+         GP = jP(PP, SP, "colour", AP);
+ ... (15 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L24` → after: `L37-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L37-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L37-L67) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L24)

```diff
-       return "js"
+       return {
+         key: [],
+         texels: new Uint8Array(4 * sP.n)
+       }
+     }
+     const lP = [];
+ 
+     function wP(PP, JP) {
+       return IP(PP, lP), !xP(lP, JP.key) && (JP.key.length = 0, JP.key.push(...lP), JP.key.length > 0 && function(PP, JP) {
+         for (let RP = 0; RP < sP.n; RP++) fP.k.GetCurrentGradient(RP / sP.n, PP, ((PP, JP, RP) => {
+           AP.Color3.LerpToRef(PP.color, JP.color, RP, gP)
+         })), JP[4 * RP] = 255 * gP.r, JP[4 * RP + 1] = 255 * gP.g, JP[4 * RP + 2] = 255 * gP.b, JP[4 * RP + 3] = 255
+       }(PP.getRampGradients(), JP.texels), !0)
+     }
+ 
+     function IP(PP, JP) {
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L28` → after: `L138-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L138-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L138-L356) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L28)

```diff
-       return () => {}
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
+       const JP = new Set;
+       return (RP, AP) => {
+         JP.has(RP) || (JP.add(RP), console.warn(PP + AP))
+       }
+     }
+     RP.d(JP, {
+       c: () => AP
+     })
+   },
+   57699: (PP, JP, RP) => {
+     RP.d(JP, {
+       createLiteRendererAsync: () => bI,
+       liteBabylonBackend: () => qP,
+       setPipelineFailureHook: () => GJ
+     });
+ ... (203 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L34` → after: `L360-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L360-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L360-L392) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L32-L34)

```diff
-       return new Promise((bb => {
-         requestAnimationFrame((() => {
-           bb()
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
+     }
+     const qP = {
+       ASP: kP,
+       eIP: (PP, JP) => {
+         const RP = new FP(PP.engine, AP.c.FromArray(JP.clearColor), AP.Color3.FromArray(JP.ambientColor));
+         (0, SP.b)(oP, RP), PP.Rp = RP,
+           function(PP, JP) {
+             const RP = Object.assign((0, NP.j)(PP, "camera"), {
+               layerMask: 268435455
+             });
+             PP.model.nodes.setWorldSource(RP.row, PP.model.view.worldMatrix), PP.camera = JP.activeCamera = RP
+           }(PP, RP), (0, fP.k)(PP, ((PP, JP, RP) => (0, sP.j)(PP, JP, RP, GP.d)))
+       },
+       cIP: () => {},
+       setBabylonFog: () => {},
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L36` → after: `L394-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L394-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L394-L489) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L36)

```diff
-       }))
+       }
+       frameDrawn() {
+         this.refusedFrames = 0
+       }
+       frameFailed(PP) {
+         (function(PP) {
+           const {
+             name: JP,
+             message: RP
+           } = null !== PP && void 0 !== PP ? PP : {};
+           return "InvalidStateError" === JP && "string" === typeof RP && RP.startsWith("GPUDevice.")
+         })(PP) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
+           reason: "unknown",
+           message: PP.message,
+           framesRefused: !0
+         }))
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L39-L43` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L492-L493) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L39-L43)

```diff
-       resize: () => {},
-       turn: () => {},
-       readHitMask: () => {},
-       hitMask: () => null,
-       close: () => {}
+       premultiplyAlpha: "none",
+       colorSpaceConversion: "none"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L47-L51` → after: `L619-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L619-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L619-L1047) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L47-L51)

```diff
-       let Fb;
-       try {
-         Fb = Vb.e.openCharacter(bb, "player")
-       } catch (Nb) {
-         return console.warn("[loading-character] your figure couldn't open", Nb), Tb
+       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var sP;
+       wJ(PP) || (null === (sP = SJ) || void 0 === sP || sP(JP, RP, AP, fP))
+     }
+     class gJ {
+       constructor(PP) {
+         this.resources = PP, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+         for (let JP = 0; JP < 4; JP++) this.inputs[`world${JP}`] = new yJ(this.matrixKey, 16 * JP, 64, 4)
+       }
+       release() {
+         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+       }
+ ... (413 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L53` → after: `L1049-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1049-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L1049-L1153) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L53)

```diff
-       let wb = !1,
+       return {
+         slots: RP,
+         floats: Math.max(4, 4 * Math.ceil(AP / 4)),
+         wgsl: `${sP.join("\n")}\nstruct ${PP} {\n${fP.join("\n")}\n}\n`,
+         stridedArrays: SP
+       }
+     }
+     const fR = [{
+         name: "fogColour",
+         type: "vec3"
+       }, {
+         name: "sunOpacity",
+         type: "float"
+       }, {
+         name: "skyLightColour",
+         type: "vec3"
+ ... (89 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L55-L56` → after: `L1155-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1155-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L1155-L1269) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L55-L56)

```diff
-           alpha: Yb.c.player.yaw,
-           beta: Yb.c.player.pitch
+           ...JP,
+           luminance: `${PP}.exposure`,
+           turbidity: `${PP}.turbidity`,
+           rayleigh: `${PP}.rayleigh`,
+           yCameraOffset: `${PP}.zenithOffset.y`,
+           fogColour: `${PP}.fogColour`,
+           sunOpacity: `${PP}.sunOpacity`,
+           moonOpacity: `${PP}.moonOpacity`,
+           starOpacity: `${PP}.starOpacity`,
+           skyLightColour: `select(vec3f(1.0), ${PP}.skyLightColour, ${RP})`,
+           ambientLightColour: `select(vec3f(1.0), ${PP}.ambientLightColour, ${RP})`
+         };
+       return `BloxdSkyIn(${yR.map((PP=>AP[PP])).join(", ")})`
+     }
+ 
+     function pR(PP, JP, RP) {
+ ... (99 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L58-L67` → after: `L1271-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1271-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L1271-L1274) · [Before (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L58-L67)

```diff
-         kb = null,
-         ib = 0;
-       const ab = () => !wb && Fb.isReady(),
-         lb = () => Fb.dev.canvas();
-       return Fb.ready.then((() => !wb && (Fb.playEmote(null), (0, mb.f)(Fb, Lb, (bb => {
-         bb()
-       }))))).then((async bb => {
-         ab() && await async function(bb, Lb, Qb) {
-           for (let Yb = Qb; Yb > 0; Yb--) {
-             if (await Gb(), !Lb()) return !1;
+         lP = () => {
+           const PP = SP();
+           if ("!" === PP) return !lP();
+           if ("(" === PP) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L69-L89` → after: `L1276-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1276-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L1276-L1305) · [Before (L69-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L69-L89)

```diff
-             if (Qb.isConnected && (0, fb.d)(Qb)) return !0
-           }
-           return !1
-         }(lb, ab, mb.e) && (Qb(!0), bb && await async function(bb, Lb, Qb) {
-           for (let Yb = mb.e; Yb > 0; Yb--) {
-             if (!Lb() || !bb().isConnected) return;
-             const Yb = (0, rb.d)(bb()),
-               Vb = (0, rb.j)(Yb);
-             if (null === Vb) return;
-             if ("SF" === Qb.wanted(Vb.height)) return void Qb.SF();
-             const Hb = (0, Sb.k)(),
-               fb = (0, rb.i)(Yb);
-             if (null !== fb) return void Qb.taken(fb, Vb.height, Hb);
-             await Gb()
-           }
-         }(lb, ab, Ab))
- ... (5 more removed lines; see GitHub link above)
+             return SP(), PP
+           }
+           if ("defined" === PP) {
+             const PP = "(" === sP();
+             PP && SP();
+             const RP = SP();
+             return PP && SP(), JP.has(RP)
+           }
+           const RP = sP();
+           if ("==" === RP || "!=" === RP || ">" === RP || "<" === RP || ">=" === RP || "<=" === RP) {
+             SP();
+             const JP = GP(PP),
+               AP = GP(SP());
+             if (Number.isNaN(JP) || Number.isNaN(AP)) return !1;
+             switch (RP) {
+               case "==":
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L91-L95` → after: `L1307-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1307-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/277.js#L1307-L1315) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/277.js#L91-L95)

```diff
-         turn: (bb, Lb) => {
-           ab() && (Xb = (0, Hb.k)(Xb, bb, Lb), Fb.setOrbit({
-             yaw: Xb.alpha,
-             pitch: Xb.beta
-           }))
+         wP = () => {
+           let PP = lP();
+           for (;
+             "&&" === sP();) {
+             SP();
+             const JP = lP();
+             PP = PP && JP
+           }
+           return PP
```
