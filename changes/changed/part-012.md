# Changed — Bundle Modifications Report (Part 012 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `12 / 82` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L391-L416` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L102-L104) · [Before (L391-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L391-L416)

```diff
-     class Gx extends ox.b {
-       constructor() {
-         super(Mx, {
-           hud: {
-             wire: null,
-             scheduleAt: [],
-             shrinkAt: 0
-           },
-           lobby: {
-             wire: ["none"],
-             startsAt: 0
-           },
-           roundEnd: {
-             wire: ["none"],
-             lobbyAt: 0
-           },
- ... (10 more removed lines; see GitHub link above)
+     class pP {
+       constructor(PP, JP, RP) {
+         this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L418-L438` → after: `L106-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L106-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L106-L124) · [Before (L418-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L418-L438)

```diff
-       Ls(xx, px) {
-         switch (xx) {
-           case "bedwarsHud":
-             return this.receiveHud(px), !0;
-           case Px: {
-             const xx = px;
-             return this.set("lobby", {
-               wire: xx,
-               startsAt: "lobby" === xx[0] ? (0, Ox.b)(xx[2], this.get("lobby").startsAt) : 0
-             }), !0
-           }
-           case "bedwarsRoundEnd": {
-             const xx = px;
-             return this.set("roundEnd", {
-               wire: xx,
-               lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[9] : 0
- ... (5 more removed lines; see GitHub link above)
+       loadModel(PP) {
+         const {
+           modelGlb: JP,
+           texture: RP,
+           animation: AP
+         } = PP, fP = (0, lP.l)(JP, RP);
+         return fP in this.modelCache || (this.modelCache[fP] = (async () => {
+           try {
+             const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
+               sP = void 0 === AP ? null : (0, wP.j)(AP, (PP => {
+                 const JP = fP.get(PP);
+                 return JP ? (0, wP.g)(JP) : null
+               }));
+             return {
+               nodesByName: fP,
+               bones: null === sP ? null : new IP(sP, fP)
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L440-L444` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L126) · [Before (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L440-L444)

```diff
-           case "bedwarsEvent":
-             return this.receiveEvent(px), !0;
-           default:
-             return !1
-         }
+         })()), this.modelCache[fP]
```

#### 22. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L446` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L128) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L446)

```diff
-       receiveHud(xx) {
+       async update(PP, JP) {
```

#### 23. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L448-L467` → after: `L130-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L130-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L130-L169) · [Before (L448-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L448-L467)

```diff
-         const gx = this.get("hud"),
-           Zx = (null === (px = gx.wire) || void 0 === px ? void 0 : px[0]) === xx[0];
-         if (gx.wire && !Zx && "lobby" === xx[0]) {
-           for (const xx of Vx) this.set(xx, null);
-           this.set("eliminations", [])
-         }
-         const Px = new Map(Zx && gx.wire ? gx.wire[6].map(((xx, px) => {
-             let [Zx] = xx;
-             return [Zx, gx.scheduleAt[px]]
-           })) : []),
-           [Ux, bx] = xx[7];
-         this.set("hud", {
-           wire: xx,
-           scheduleAt: xx[6].map((xx => {
-             var px;
-             let [gx, Zx] = xx;
- ... (4 more removed lines; see GitHub link above)
+         const {
+           thinInstMgr: sP,
+           WU: SP
+         } = this;
+         this.cosmeticNames[PP] = JP;
+         const GP = this.attachmentsByType[PP];
+         if (GP)
+           for (const {
+               mesh: fP,
+               destNode: wP,
+               bones: IP,
+               walkPosed: gP
+             }
+             of GP) {
+             null !== IP && (0, AP.tb)(this.shownBones, IP), null === gP || void 0 === gP || gP.write(0, 0), vP(fP, !1);
+             const PP = sP.getNamedNode(SP, wP);
+ ... (24 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L469-L480` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L171-L176) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L469-L480)

```diff
-       receiveEvent(xx) {
-         switch (xx[0]) {
-           case "finalKill":
-             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(xx)]);
-             break;
-           case "bedDestroyed":
-             this.set("bedDestroyed", this.entry(xx));
-             break;
-           case "teamEliminated": {
-             const px = this.entry(xx);
-             this.set("teamEliminated", px), this.set("eliminations", [...this.get("eliminations"), px]);
-             break
+       writeWalk(PP, JP, RP) {
+         for (const AP in this.attachmentsByType)
+           for (const fP of this.attachmentsByType[AP]) {
+             const AP = null === fP.bones ? (0, sP.b)(PP.attachmentClips, fP.modelGlb) : void 0,
+               SP = void 0 === AP ? null : xP(fP, AP);
+             null !== SP && (SP.write(JP * SP.lengthSeconds, RP), fP.walkPosed = 0 === RP ? null : SP)
```

#### 25. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L492-L711` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L179-L181) · [Before (L492-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L492-L711)

```diff
-     }
-     var Sx = gx(43042),
-       ux = gx(43048),
-       ix = gx(43052);
- 
-     function rx(xx) {
-       let {
-         store: px,
-         votes: gx
-       } = xx;
-       const Zx = (0, ox.f)(px, "lobby");
-       if ("lobby" !== Zx.wire[0]) return null;
-       const Px = Zx.wire;
-       return (0, Tx.jsx)(Sx.c, {
-         status: (0, Tx.jsx)(mx, {
-           wire: Px,
- ... (204 more removed lines; see GitHub link above)
+       writePoses(PP) {
+         for (const JP of this.shownBones) JP.write(PP)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L714-L741` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L184-L195) · [Before (L714-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L714-L741)

```diff
-     function Up(xx) {
-       let {
-         phase: px,
-         endsAt: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, dx.D)(), Px = (0, nx.e)(gx), Ux = (0, Lx.A)(px);
-       return (0, Tx.jsxs)("div", {
-         className: zx()("BedwarsPhaseChip SmallTextBold", {
-           Red: "bedsGone" === px,
-           Pulse: Px <= 10
-         }),
-         children: [null !== Ux && (0, Tx.jsx)("span", {
-           className: "BedwarsPhaseItem",
-           children: (0, Tx.jsx)(hx.d, {
- ... (12 more removed lines; see GitHub link above)
+     function xP(PP, JP) {
+       let RP = PP.walkBones.get(JP);
+       if (void 0 === RP) {
+         const {
+           nodesByName: AP
+         } = PP, fP = (0, wP.j)(JP, (PP => {
+           const JP = AP.get(PP);
+           return JP ? (JP.rotationQuaternion ??= SP.Quaternion.FromEulerVector(JP.rotation), (0, wP.g)(JP)) : null
+         }));
+         RP = null === fP ? null : new IP(fP, AP), PP.walkBones.set(JP, RP)
+       }
+       return RP
```

#### 27. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L743-L763` → after: `L197-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L197-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L197-L250) · [Before (L743-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L743-L763)

```diff
- 
-     function bp(xx) {
-       let {
-         endsAt: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, dx.D)(), Zx = (0, nx.e)(px);
-       return (0, Tx.jsxs)("div", {
-         className: zx()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== px && Zx <= 10
-         }),
-         children: [(0, Tx.jsx)(Ix.b, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, Tx.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+   },
+   45700: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       openCharacterPreview: () => rJ
+     });
+     var AP = RP(42042),
+       fP = RP(3016),
+       sP = RP(752),
+       SP = RP(41034),
+       GP = RP(2956),
+       lP = RP(41029),
+       wP = RP(44379),
+       IP = RP(44638),
+       gP = RP(45597),
+       jP = RP(40965),
+       vP = RP(44799),
+ ... (38 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L767-L811` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L254-L255) · [Before (L767-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L767-L811)

```diff
-       let {
-         toast: px
-       } = xx;
-       const {
-         accent: gx,
-         iconItem: Zx,
-         icon: Px = "arrow-up",
-         title: Ux,
-         sub: bx
-       } = px, Fx = "team" in gx ? gx.team : null;
-       return (0, Tx.jsxs)("div", {
-         className: zx()("BedwarsToast SmallTextBold", "tone" in gx ? gx.tone : "Team"),
-         style: null === Fx ? void 0 : (0, Lx.q)(Fx),
-         children: [null !== Zx && (0, Tx.jsx)("span", {
-           className: "BedwarsToastItem",
-           children: (0, Tx.jsx)(hx.d, {
- ... (29 more removed lines; see GitHub link above)
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new jP.Cy(PP[0] * JP, PP[1] * JP, PP[2] * JP)
```

#### 29. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L813-L849` → after: `L257-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L257-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L257-L283) · [Before (L813-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L813-L849)

```diff
- 
-     function Np(xx) {
-       let {
-         currencies: px
-       } = xx;
-       const [gx, Px] = (0, Zx.useState)(null), [Ux, bx] = (0, Zx.useState)(null), Fx = function(xx, px) {
-         const [gx, Px] = (0, Zx.useState)(!1);
-         return (0, Zx.useLayoutEffect)((() => {
-           const gx = null === xx || void 0 === xx ? void 0 : xx.closest(".BottomScreenStatBarList");
-           if (!xx || !px || !gx) return;
-           const Zx = () => {
-             const Zx = gx.getBoundingClientRect(),
-               Ux = gx.querySelector(".BottomScreenStatBarWrapper"),
-               bx = Zx.left + px.getBoundingClientRect().width,
-               Fx = Ux ? Ux.getBoundingClientRect().left - 8 : Zx.right;
-             Px(Fx - bx < xx.scrollWidth)
- ... (21 more removed lines; see GitHub link above)
+     class rP {
+       constructor(PP, JP) {
+         this.Rp = PP, this.scale = JP, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(PP) {
+         var JP;
+         this.petName = PP, null === (JP = this.shownPet) || void 0 === JP || JP.node.lD(!1), this.shownPet = null;
+         const RP = (0, DP.h)(PP);
+         if (!RP) return;
+         let AP;
+         try {
+           AP = await this.petNode(RP.model)
+         } catch {
+           return
+         }
+         this.petName === PP && (AP.node.lD(!0), this.shownPet = AP)
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L851-L884` → after: `L285-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L285-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L285-L304) · [Before (L851-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L851-L884)

```diff
-           openEverythingMenuName: Px
-         } = (0, wx.p)(["openEverythingMenuName"]), Ux = Px === kx.k.SHOP, [bx, Fx] = (0, Zx.useState)([]), fx = (0, Zx.useRef)({}), zx = (0, Zx.useRef)({}), sx = (0, Zx.useRef)(0);
-         (0, Zx.useEffect)((() => {
-           let px = !1;
-           for (const Zx of Lx.c) {
-             const Px = xx[Zx],
-               bx = fx.current[Zx];
-             var gx;
-             if (fx.current[Zx] = Px, void 0 !== bx && Px > bx && !Ux) zx.current[Zx] = (null !== (gx = zx.current[Zx]) && void 0 !== gx ? gx : 0) + Px - bx, px = !0
-           }
-           px && (window.clearTimeout(sx.current), sx.current = window.setTimeout((() => {
-             const xx = performance.now(),
-               px = Lx.c.flatMap((px => {
-                 var gx;
-                 const Zx = null !== (gx = zx.current[px]) && void 0 !== gx ? gx : 0;
-                 return Zx > 0 ? [{
- ... (18 more removed lines; see GitHub link above)
+           scale: GP
+         } = this, {
+           opts: lP,
+           half: wP
+         } = (0, hP.e)(JP), IP = SP(this.Rp, `aura|${PP}`, lP.capacity), gP = this.particleTexture(JP.particles.texture);
+         IP.texture = gP, (0, aP.e)(IP, {
+           ...lP,
+           minSize: lP.minSize * GP,
+           maxSize: lP.maxSize * GP,
+           minEmitPower: lP.minEmitPower * GP,
+           maxEmitPower: lP.maxEmitPower * GP,
+           gravity: lP.gravity && [lP.gravity[0] * GP, lP.gravity[1] * GP, lP.gravity[2] * GP]
+         }), IP.emitRate = lP.emitRate, IP.createBoxEmitter(OP(null !== (AP = lP.dir1) && void 0 !== AP ? AP : WP), OP(null !== (fP = lP.dir2) && void 0 !== fP ? fP : WP), OP(wP, -GP), OP(wP, GP));
+         const [vP, yP, zP] = JP.offset;
+         IP.emitter = new jP.Cy(vP * GP, (yP - 1) * GP, zP * GP), IP.start(), this.aura = IP;
+         const pP = gP.mirror;
+ ... (4 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L886` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L306) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L886)

```diff
-               until: px
+               message: AP
```

#### 32. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L888-L920` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L308) · [Before (L888-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L888-L920)

```diff
-             return px > ax
-           }));
-         return (0, kp.b)(null !== (px = null === (gx = Nx[0]) || void 0 === gx ? void 0 : gx.until) && void 0 !== px ? px : 0), Nx
-       }((0, Zx.useMemo)((() => (0, Lx.M)(px, null)), [px]));
-       return (0, Tx.jsxs)(Tx.Fragment, {
-         children: [(0, Tx.jsx)("span", {
-           ref: bx,
-           className: "BedwarsWalletReach"
-         }), (0, Tx.jsx)("div", {
-           ref: Px,
-           className: zx()("BedwarsWallet", {
-             AboveBars: Fx
-           }),
-           children: Lx.c.map((xx => {
-             const px = fx[xx];
-             return (0, Tx.jsxs)("div", {
- ... (17 more removed lines; see GitHub link above)
+             console.error(`Preview aura ${PP}'s texture failed to load: ${AP}`), JP()
```

#### 33. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1014-L1056` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L311-L312) · [Before (L1014-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1014-L1056)

```diff
-       })), (0, Ex.g)(Mx("teamEliminated"), (px => {
-         var gx;
-         const Zx = null === (gx = xx.get("hud").wire) || void 0 === gx ? void 0 : gx[3];
-         if (!px || px.wire[1] === Zx) return;
-         const Ux = px.wire[1];
-         hx(Ux), Yx({
-           accent: {
-             team: Ux
-           },
-           iconItem: (0, Lx.i)(Ux),
-           title: Px(`${Lx.g}teamEliminated`, {
-             team: (0, Lx.m)(Px, Ux)
-           }),
-           sub: ""
-         })
-       })), (0, Ex.g)(Mx("finalKills"), (xx => {
- ... (27 more removed lines; see GitHub link above)
+       }
+       writePose(PP) {
```

#### 34. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1058-L1118` → after: `L314-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L314-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L314-L323) · [Before (L1058-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1058-L1118)

```diff
-         const gx = Yp(xx),
-           Zx = performance.now();
-         if ("match" === (null === (px = xx.wire) || void 0 === px ? void 0 : px[0]))
-           for (const [bx, Fx] of null !== (Ux = vx.current) && void 0 !== Ux ? Ux : []) {
-             var Ux;
-             !gx.has(bx) && Fx <= Zx + 2e3 && Yx({
-               accent: {
-                 tone: "bedsGone" === bx ? "Red" : "Cyan"
-               },
-               iconItem: (0, Lx.A)(bx),
-               title: (0, Lx.k)(Px, bx),
-               sub: Px(`${Lx.g}phaseReached_${bx}`)
-             })
-           }
-         vx.current = gx
-       }));
- ... (45 more removed lines; see GitHub link above)
+         if (!this.shownPet) return;
+         const RP = (0, DP.h)(this.petName),
+           {
+             scale: AP
+           } = this;
+         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, RP);
+         const [fP, sP, SP] = RP.followOffset, {
+           node: GP
+         } = this.shownPet;
+         GP.position.set(fP * AP, (sP + (0, TP.h)(RP, PP) - 1) * AP, SP * AP), GP.rotation.y = RP.yawOffset, GP.rg.BRP(RP.scale * AP), null !== (JP = RP.clips) && void 0 !== JP && JP.fly && this.shownPet.play(RP.clips.fly, PP)
```

#### 35. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1120-L1601` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L325-L326) · [Before (L1120-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1120-L1601)

```diff
-     }
- 
-     function Yp(xx) {
-       var px, gx;
-       return new Map((null !== (px = null === (gx = xx.wire) || void 0 === gx ? void 0 : gx[6]) && void 0 !== px ? px : []).map(((px, gx) => {
-         let [Zx] = px;
-         return [Zx, xx.scheduleAt[gx]]
-       })))
-     }
- 
-     function qp(xx) {
-       let {
-         store: px
-       } = xx;
-       const gx = (0, ox.f)(px, "hud"),
-         Px = (0, qx.r)(),
- ... (466 more removed lines; see GitHub link above)
+       isolatePet() {
+         this.petIsolated = !0
```

#### 36. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1603-L1627` → after: `L328-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L328-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L328-L340) · [Before (L1603-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1603-L1627)

```diff
-   },
-   36980: (xx, px, gx) => {
-     gx.d(px, {
-       A: () => ax,
-       E: () => fx,
-       I: () => kx,
-       M: () => cx,
-       c: () => Ux,
-       g: () => Px,
-       i: () => Fx,
-       k: () => sx,
-       m: () => zx,
-       q: () => bx,
-       s: () => Nx,
-       v: () => lx,
-       x: () => vx
- ... (9 more removed lines; see GitHub link above)
+       writeIsolatedPose(PP, JP) {
+         var RP, AP, fP;
+         const {
+           node: sP
+         } = PP;
+         sP.position.BRP(0), sP.rotation.y = JP.yawOffset, sP.rg.BRP(1);
+         const SP = null !== (RP = null === (AP = JP.clips) || void 0 === AP ? void 0 : AP.perch) && void 0 !== RP ? RP : null === (fP = JP.clips) || void 0 === fP ? void 0 : fP.fly;
+         SP && PP.play(SP, 0);
+         const {
+           min: GP,
+           max: lP
+         } = sP.getHierarchyBoundingVectors(!0), wP = 2 * this.scale / (lP.y - GP.y);
+         sP.rg.BRP(wP), sP.position.set(-(GP.x + lP.x) / 2 * wP, -(GP.y + lP.y) / 2 * wP, -(GP.z + lP.z) / 2 * wP)
```

#### 37. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1629-L1669` → after: `L342-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L342-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L342-L354) · [Before (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1629-L1669)

```diff
-     }
- 
-     function Fx(xx) {
-       return `${(0,Zx.S)(xx)} Bed`
-     }
- 
-     function fx(xx) {
-       const px = /^_?(\w+) Bed$/.exec(xx);
-       return px ? (0, Zx.N)(px[1]) : null
-     }
- 
-     function zx(xx, px) {
-       return xx(`${Px}team_${px}`)
-     }
- 
-     function kx(xx, px) {
- ... (25 more removed lines; see GitHub link above)
+       petNode(PP) {
+         let JP = this.petNodes.get(PP);
+         return JP || (JP = (0, LP.g)(this.Rp, PP, void 0, {
+           keepTransforms: !0,
+           backFaceCulling: !0
+         }).then((JP => {
+           const RP = new HP.c(`pet|${PP}`, this.Rp);
+           RP.lD(!1);
+           for (const PP of JP.rootNodes) PP.parent = RP, (0, LP.n)(PP, !0);
+           return new mP(RP)
+         }), (JP => {
+           throw this.petNodes.delete(PP), console.error(`Failed to load preview pet ${PP}:`, JP), JP
+         })), this.petNodes.set(PP, JP)), JP
```

#### 38. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1671-L1733` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L356-L358) · [Before (L1671-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1671-L1733)

```diff
-     }
-     const wx = new Set(["armour", "damage", "generator"]);
- 
-     function Nx(xx, px, gx) {
-       return wx.has(px) ? xx(`${Px}upgrade_${px}`, {
-         level: (0, Zx.O)(gx)
-       }) : xx("alarm" === px && gx >= 2 ? `${Px}upgrade_recallAlarm` : `${Px}upgrade_${px}`)
-     }
- 
-     function lx(xx) {
-       return xx.chest ? null : Ux.map((px => {
-         let gx = 0;
-         for (const Px of xx.player) {
-           var Zx;
-           if ((null === Px || void 0 === Px ? void 0 : Px.name) === px) gx += null !== (Zx = Px.amount) && void 0 !== Zx ? Zx : 1
-         }
- ... (47 more removed lines; see GitHub link above)
+       particleTexture(PP) {
+         let JP = this.particleTextures.get(PP);
+         return JP || (JP = (0, ZP.n)(this.Rp, (0, YP.g)(PP)), this.particleTextures.set(PP, JP)), JP
```

#### 39. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1736-L1933` → after: `L361-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L361-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L361-L402) · [Before (L1736-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1736-L1933)

```diff
-   },
-   43065: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx
-     });
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(40193),
-       bx = gx(1526);
- 
-     function Fx(xx) {
-       let {
-         place: px,
-         hidden: gx = !1,
-         children: Zx
-       } = xx;
- ... (182 more removed lines; see GitHub link above)
+     var XP = RP(44955),
+       oP = RP(44969),
+       NP = RP(44984);
+ 
+     function cP(PP) {
+       const JP = [],
+         RP = [],
+         AP = [],
+         fP = [],
+         sP = void 0 !== PP.width ? PP.width : void 0 !== PP.size ? PP.size : 1,
+         SP = void 0 !== PP.height ? PP.height : void 0 !== PP.size ? PP.size : 1,
+         GP = 0 === PP.sideOrientation ? 0 : PP.sideOrientation || oP.b.DEFAULTSIDE,
+         lP = sP / 2,
+         wP = SP / 2;
+       RP.push(-lP, -wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 1 : 0), RP.push(lP, -wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 1 : 0), RP.push(lP, wP, 0), AP.push(0, 0, -1), fP.push(1, NP.d ? 0 : 1), RP.push(-lP, wP, 0), AP.push(0, 0, -1), fP.push(0, NP.d ? 0 : 1), JP.push(0) … [truncated]
+       const IP = new oP.b;
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1936-L1957` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L405-L419) · [Before (L1936-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1936-L1957)

```diff
-         this.Ak = xx, this.api = px, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = xx => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: xx
-           }), this.flush()
-         }, this.addMap = (xx, px) => {
-           this.api.sendMessageToServer(Zx.d, {
-             lobbyMapKey: xx,
-             shownPrice: px
-           })
-         }, this.showAddMap = xx => {
-           this.api.sendMessageToServer(Zx.h, {
-             shown: xx
- ... (6 more removed lines; see GitHub link above)
+         this.scale = JP, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new qP.d("previewNametag", this.canvas, PP, !1, pP.d.BILINEAR_SAM … [truncated]
+         const RP = new zP.StandardMaterial("previewNametag", PP);
+         RP.diffuseTexture = this.texture, RP.useAlphaFromDiffuseTexture = !0, RP.emissiveColor = yP.Color3.White(), RP.disableLighting = !0, this.plane = FP("previewNametag", {
+           size: 1
+         }, PP), this.plane.material = RP, this.plane.billboardMode = eP.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = MP.b, this.plane.sp = !1, this.plane.lD(!1)
+       }
+       set(PP) {
+         var JP;
+         if (PP !== this.shown) {
+           if (this.shown = PP, null === (JP = this.stopRedrawing) || void 0 === JP || JP.call(this), this.stopRedrawing = null, null === PP || void 0 === PP || !PP.name) return this.heightPx = 0, void this.plane.lD(!1);
+           BP.l.untilLoadedFor(PP.name).then((() => {
+             this.shown === PP && (this.draw(PP), this.stopRedrawing = (0, BP.h)((() => {
+               this.draw(PP)
+             })))
+           }))
```

#### 41. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1960-L1961` → after: `L422-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L422-L434) · [Before (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1960-L1961)

```diff
-       getView() {
-         return this.view
+       update(PP, JP) {
+         if (0 === this.heightPx) return;
+         const RP = -this.scale,
+           AP = CP.e + JP,
+           fP = AP * this.scale + RP,
+           sP = PP.position,
+           SP = Math.hypot(sP.x, sP.y - fP, sP.z) / this.scale,
+           GP = 2 * SP * Math.tan(PP.fov / 2) * PP.Ky().getAspectRatio(PP),
+           lP = Math.min((0, CP.h)(SP), .9 * GP / (QP.b.TEXT_PLANE_RATIO * this.widthPx)),
+           wP = lP * QP.b.TEXT_PLANE_RATIO * this.heightPx;
+         this.plane.position.set(0, RP + (AP + .5 * wP - .05) * this.scale, 0);
+         const IP = lP * QP.b.TEXT_PLANE_RATIO * this.scale;
+         this.plane.rg.set(IP * this.widthPx, IP * this.heightPx, 1)
```

#### 42. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1963-L1975` → after: `L436-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L436-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L436-L445) · [Before (L1963-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1963-L1975)

```diff
-       onCards(xx) {
-         const px = xx.map((xx => xx[0])).join("\n");
-         if (px !== this.cardsKey) return this.cardsKey = px, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const gx = this.view.pending;
-         if (null === gx) return;
-         const Zx = xx.find((xx => xx[0] === gx));
-         (!Zx || Zx[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
-         }))
+       draw(PP) {
+         const JP = (0, dP.b)(this.canvas),
+           RP = (0, KP.c)({
+             name: PP.name,
+             ranks: PP.ranks,
+             colour: PP.nameColour,
+             mesh: !0
+           }, JP, BP.s);
+         if (null === RP) return this.heightPx = 0, void this.plane.lD(!1);
+         this.texture.scaleTo(Math.ceil(2 * RP.width), Math.ceil(2 * RP.height)), JP.scale(2, 2), RP.draw(JP), this.texture.update(), this.widthPx = RP.width, this.heightPx = RP.height, this.plane.lD(!0)
```

#### 43. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1977-L1991` → after: `L447-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L447-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L447-L453) · [Before (L1977-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1977-L1991)

```diff
-       dispose() {
-         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
-       }
-       flush() {
-         const xx = this.view.pending;
-         this.unsent && null !== xx && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zx.i, {
-           lobbyMapKey: xx
-         }), this.spacingTimer = setTimeout((() => {
-           this.spacingTimer = null, this.flush()
-         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
-           this.pendingTimer = null, this.unsent || this.view.pending !== xx || this.set({
-             ...this.view,
-             pending: null
-           })
-         }), Px.b))
+     }
+     var tP = RP(151),
+       bP = RP(43223);
+     const VP = CP.e - .05;
+     class EP {
+       constructor(PP, JP, RP) {
+         this.camera = PP, this.scale = JP, this.pitch = RP, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
```

#### 44. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1993-L1994` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L455-L456) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1993-L1994)

```diff
-       clearPendingTimer() {
-         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
+       get rise() {
+         return this.nametagRise
```

#### 45. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1996-L1997` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L458-L459) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1996-L1997)

```diff
-       set(xx) {
-         this.view = xx, this.Ak(xx)
+       wear(PP, JP) {
+         this.worn.set(PP, JP), this.raise()
```

#### 46. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1999-L2039` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L461-L462) · [Before (L1999-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L1999-L2039)

```diff
-     }
- 
-     function fx(xx) {
-       return new Fx((xx => {
-         Ux.m.Ak(bx, xx, !0)
-       }), xx)
-     }
-   },
-   43052: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => zp
-     });
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(43010),
- ... (25 more removed lines; see GitHub link above)
+       setFits(PP) {
+         this.fits = PP, this.raise()
```

#### 47. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2041-L2105` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L464-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L464-L471) · [Before (L2041-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2041-L2105)

```diff
-     };
-     new RegExp("^[A-Za-z0-9_-]{1,64}$");
- 
-     function Hx(xx) {
-       var px;
-       let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cx;
-       return null !== (px = (0, Tx.d)(gx, xx)) && void 0 !== px ? px : null
-     }
-     var Bx = gx(42135),
-       ex = gx(4251);
-     var Xx = gx(3840),
-       yx = gx(2406),
-       Dx = gx(1596),
-       Jx = gx(1495),
-       Qx = gx(1526);
-     const Kx = 1e4,
- ... (49 more removed lines; see GitHub link above)
+       orbit(PP) {
+         this.raiseTo(0), PP(), this.raise()
+       }
+       raise() {
+         let PP = 0;
+         for (const [RP, AP] of this.worn) {
+           var JP;
+           PP = Math.max(PP, null !== (JP = (0, tP.b)(bP.e[RP], AP)) && void 0 !== JP ? JP : 0)
```

#### 48. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2109-L2270` → after: `L482-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L482-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L482-L501) · [Before (L2109-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2109-L2270)

```diff
- 
-     function Vx(xx) {
-       let {
-         name: px,
-         src: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, hx.D)();
-       return (0, Qx.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, Qx.jsx)("img", {
-           alt: "",
-           src: gx
-         }), (0, Qx.jsx)("div", {
-           className: "MapAddConfirmName",
- ... (146 more removed lines; see GitHub link above)
+     var uP = RP(42393),
+       PJ = RP(41699);
+     const JJ = (0, PJ.j)(PJ.b, uP.o);
+     class RJ {
+       constructor(PP, JP) {
+         this.animator = PP, this.attachments = JP, this.walk = null, this.cycle = 0, this.shown = !1
+       }
+       set(PP) {
+         PP !== this.walk && (this.release(), this.walk = PP, this.cycle = 0)
+       }
+       write(PP) {
+         const {
+           walk: JP,
+           animator: RP
+         } = this;
+         null !== JP && (RP.isAnimationPlaying(lP.i.Emote) ? this.release() : (this.cycle = (this.cycle + PP * JJ) % 1, JP.bodyPose(RP).apply(RP, JP.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JP, this.cycle, 1), this.shown = !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2272-L2359` → after: `L503-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L503-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L503-L530) · [Before (L2272-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2272-L2359)

```diff
- 
-     function zp(xx) {
-       var px, gx, Px, ax, wx;
-       let {
-         maps: vx,
-         myVoteWeight: qx,
-         votes: Tx,
-         imageDir: Cx,
-         mutationLabel: Bx,
-         className: ex,
-         mapAdd: Xx
-       } = xx;
-       const {
-         t: yx
-       } = (0, hx.D)(), Jx = qx > 1, Kx = (0, kx.g)(), Vx = !Jx && Kx, [Mx, ux] = (0, Zx.useState)(null), ix = (0, cx.h)(ox.d, Tx.getView()), {
-         isTouchScreen: Fp,
- ... (72 more removed lines; see GitHub link above)
+     var AJ = RP(42072),
+       fJ = RP(41050),
+       sJ = (RP(45641), RP(45029), RP(45644), RP(37190)),
+       SJ = RP(39479),
+       GJ = RP(45705);
+     let lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ;
+     const DJ = 8.33,
+       TJ = document.createElement("canvas");
+     async function hJ() {
+       await new Promise((PP => {
+         setTimeout((() => {
+           PP()
+         }), 100)
+       }))
+     }
+     TJ.classList.add("CharCustomisationPreviewCanvas");
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2362-L2471` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L533) · [Before (L2362-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2362-L2471)

```diff
-       }), [qp, Tx]);
-       const hp = Vx && !ap;
-       (0, Zx.useEffect)((() => {
-         hp && (0, sx.e)()
-       }), [hp]);
-       const np = null !== (px = null !== (gx = ix.pending) && void 0 !== gx ? gx : null === (Px = vx.find((xx => xx[6]))) || void 0 === Px ? void 0 : Px[0]) && void 0 !== px ? px : null,
-         op = null !== (ax = null === (wx = vx.find((xx => xx[0] === np))) || void 0 === wx ? void 0 : wx[1]) && void 0 !== ax ? ax : null;
-       return ap ? null : ix.hidden ? (0, Qx.jsx)(Fx.g, {
-         children: (0, Qx.jsxs)("button", {
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
-           ...(0, nx.g)((() => {
-             Tx.setHidden(!1)
-           }), "pointerup"),
-           children: [(0, Qx.jsx)("span", {
- ... (94 more removed lines; see GitHub link above)
+       "walk" !== PP ? "pet" === PP ? aJ.pet = xJ.setPet(JP) : "aura" === PP ? aJ.aura = xJ.setAura(JP) : aJ[PP] = pJ.update(PP, JP) : nJ.set((0, AJ.b)(JP))
```

#### 51. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2474-L2507` → after: `L536-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L536-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L536-L549) · [Before (L2474-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2474-L2507)

```diff
-     function kp(xx) {
-       let {
-         map: px,
-         chance: gx,
-         mine: Px,
-         onVote: bx,
-         showHeads: Fx,
-         imageDir: zx,
-         mutationLabel: kx,
-         addShown: sx
-       } = xx;
-       const {
-         t: wx
-       } = (0, hx.D)(), [Nx, lx, Ix, , cx, , , vx, dx, Yx] = px, [qx, ox] = (0, Zx.useState)(!1);
-       return (0, Qx.jsxs)("button", {
-         type: "button",
- ... (18 more removed lines; see GitHub link above)
+     function iJ(PP, JP) {
+       const [RP, AP] = (0, SJ.f)(PP, JP, window.devicePixelRatio);
+       lJ.setSize(Math.max(RP, Math.floor(PP)), Math.max(AP, Math.floor(JP)))
+     }
+     let WJ = 0;
+     class mJ {
+       constructor(PP, JP) {
+         var RP;
+         this.framing = JP, this.ready = ZJ, this.dev = {
+           canvas: () => TJ,
+           captureFrame: PP => (0, GJ.b)((() => this.closed ? null : TJ), (PP => {
+             const JP = IJ.onAfterRenderObservable.addOnce(PP);
+             return () => {
+               IJ.onAfterRenderObservable.remove(JP)
```

#### 52. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2509-L2541` → after: `L551-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L551-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L551-L560) · [Before (L2509-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2509-L2541)

```diff
-           }), cx && (0, Qx.jsx)("span", {
-             className: "MapVoteCardNew",
-             children: wx("clientGameLobby:new")
-           }), Yx && sx && (0, Qx.jsx)(ix, {
-             addedBy: Yx
-           }), null !== kx && (0, Qx.jsx)("span", {
-             className: "MapVoteCardMutation",
-             children: kx
-           }), !Px && (0, Qx.jsx)("span", {
-             className: "MapVoteCardVoteLabel",
-             children: wx("clientGameLobby:vote")
-           }), Px && (0, Qx.jsx)("span", {
-             className: "MapVoteCardCheck",
-             children: (0, Qx.jsx)(fx.b, {
-               name: "check"
-             })
- ... (17 more removed lines; see GitHub link above)
+           }), PP),
+           isolateHead(PP) {
+             const JP = vJ.getNodeNames(yJ);
+             for (let RP = 0; RP < JP.length; RP++) "HeadMesh" !== JP[RP] && "__root__" !== JP[RP] && "TorsoNode" !== JP[RP] && vJ.setNodeEnabled(yJ, RP, !1);
+             if (PP) {
+               const PP = vJ.getNamedNode(yJ, "HeadMesh");
+               vJ.setNodeDisableColorWrite(yJ, PP, !0, (PP => {
+                 const JP = new zP.StandardMaterial(`${PP.name}_depthOnly`, PP.YM());
+                 return JP.disableColorWrite = !0, JP
+               }))
```

#### 53. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2543-L2555` → after: `L562-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L562-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L562-L629) · [Before (L2543-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2543-L2555)

```diff
-           })
-         }), (0, Qx.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [Fx && (0, Qx.jsx)(sp, {
-             voters: vx
-           }), (0, Qx.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: wx("clientGameLobby:chance", {
-               percent: gx
-             })
-           })]
-         })]
-       })
+             vJ.setPosition(yJ, 0, -12, 0), LJ.set(null), YJ("pet", "pet_none"), YJ("aura", "aura_none"), YJ("walk", "walk_none")
+           },
+           fitOutfit: PP => {
+             HJ.setFits(PP && "player" === this.framing)
+           },
+           isolatePet() {
+             const PP = vJ.getNodeNames(yJ).length;
+             for (let JP = 0; JP < PP; JP++) vJ.setNodeEnabled(yJ, JP, !1);
+             jJ.lD(!1), YJ("aura", "aura_none"), LJ.set(null), xJ.isolatePet()
+           }
+         }, this.closed = !1, this.resetCamera(), null === (RP = LJ) || void 0 === RP || RP.set(null);
+         const AP = PP.getBoundingClientRect();
+         iJ(AP.width, AP.height), WJ++, lJ.stopRenderLoop(), lJ.runRenderLoop((() => {
+           var PP, JP, RP, AP, fP;
+           const sP = lJ.getDeltaTime();
+           null === (PP = nJ) || void 0 === PP || PP.write(sP), null === (JP = zJ) || void 0 === JP || JP.render(sP);
+ ... (52 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2560` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L634-L637) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2560)

```diff
-         voters: px
+         yaw: JP,
+         pitch: RP,
+         radius: AP,
+         target: fP
```

#### 55. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2562-L2570` → after: `L639-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L639-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L639-L667) · [Before (L2562-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2562-L2570)

```diff
-       const gx = (0, qx.g)("players");
-       return (0, Qx.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: px.slice(0, Fp).map((xx => {
-           var px;
-           const Zx = null === (px = gx.byId[xx]) || void 0 === px ? void 0 : px.cosmetics;
-           return Zx && (0, Qx.jsx)(wx.c, {
-             cosmetics: Zx
-           }, xx)
+       HJ.orbit((() => {
+         wJ.alpha = JP, wJ.beta = RP, AP && (wJ.radius = AP), fP && wJ.target.set(fP[0], fP[1], fP[2])
+       }))
+     }
+ 
+     function rJ(PP, JP) {
+       return PP.appendChild(TJ), lJ || function() {
+         lJ = new wP.c(TJ, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const PP = (0, fP.h)();
+         lJ.RGP = PP.og.engine.RGP, IJ = new IP.b(lJ), IJ.clearColor = new yP.c(0, 0, 0, 0), IJ.ambientColor = new yP.Color3(1, 1, 1), wJ = new gP.e("vx", 0, 0, 1, jP.Cy.Zero(), IJ), wJ.attachControl(TJ, !0), wJ.panningSensibility = 0, HJ = new EP(wJ, DJ, sJ.d.player.pitch), ZJ =  … [truncated]
+           gJ = JP.meshApi, jJ = JP.capeMesh, vJ = PP.og.aU, yJ = (0, AP.h)("Player", DJ, !0, !0), vJ.setPosition(yJ, 0, -DJ, 0);
+           const RP = vJ.getNamedNode(yJ, "BodyMesh");
+           vJ.attachTransformNode(jJ, yJ, RP), vJ.set(yJ, "aOpacity", 1), vJ.TE(yJ, "aOpacity", 1), pJ = new LP.c(IJ, vJ, yJ), xJ = new rP(IJ, DJ), LJ = new UP(IJ, DJ), zJ = new xP.AnimatorState, zJ.mj = PP, zJ.thinInstMgr = vJ, zJ.WU = yJ, zJ.ISP = vJ.hSP(yJ, 0), zJ.modelLifeform … [truncated]
+           const fP = jJ.yE().boundingBox;
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2572` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L669) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2572)

```diff
-       })
+       }(), new mJ(PP, JP)
```

#### 57. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2575` → after: `L672-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L672-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L672-L711) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2575)

```diff
-   43014: (xx, px, gx) => {
+   45644: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CapeMaterialPlugin: () => ZP,
+       HueTintMaterialPlugin: () => nP,
+       LifeformMaterialPlugin: () => DP,
+       OverlayMaterialPlugin: () => TP
+     });
+     var AP = RP(45647),
+       fP = RP(41950);
+     class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
+     var SP = RP(41207);
+     class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
+     var lP = RP(41785);
+     class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
+     var IP = RP(41237),
+       gP = RP(44819),
+ ... (24 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2577-L2579` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L713) · [Before (L2577-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2577-L2579)

```diff
-       g: () => ax,
-       b: () => Nx,
-       f: () => wx
+       d: () => sP
```

#### 59. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2581-L2634` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L715) · [Before (L2581-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2581-L2634)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1693),
-       bx = gx(1770),
-       Fx = gx(6090),
-       fx = gx(6938),
-       zx = gx(3903),
-       kx = gx(43023),
-       sx = gx(1526);
- 
-     function ax(xx) {
-       let {
-         titleId: px,
-         title: gx,
-         meta: Zx,
-         leading: fx,
- ... (38 more removed lines; see GitHub link above)
+     var AP = RP(1556);
```

#### 60. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2636-L2657` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L717-L719) · [Before (L2636-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2636-L2657)

```diff
-     function wx(xx) {
-       let {
-         columns: px,
-         teamStyle: gx,
-         rows: Zx,
-         getRowKey: Ux,
-         renderRow: bx,
-         className: Fx
-       } = xx;
-       return (0, sx.jsx)("div", {
-         className: Px()("MatchBoardColumn", Fx),
-         style: gx,
-         children: (0, sx.jsx)(fx.c, {
-           className: Px()("MatchBoardTable", {
-             Team: void 0 !== gx
-           }),
- ... (6 more removed lines; see GitHub link above)
+     function fP() {
+       var PP, JP;
+       return null !== (PP = null === (JP = screen.orientation) || void 0 === JP ? void 0 : JP.type) && void 0 !== PP ? PP : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 61. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2659-L2693` → after: `L721-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L721-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L721-L756) · [Before (L2659-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2659-L2693)

```diff
- 
-     function Nx(xx) {
-       let {
-         playerId: px,
-         name: gx,
-         mine: Zx,
-         dead: Ux,
-         values: bx,
-         lead: Fx,
-         note: fx,
-         style: zx
-       } = xx;
-       return (0, sx.jsxs)("tr", {
-         className: Px()({
-           Mine: Zx,
-           Dead: Ux
- ... (19 more removed lines; see GitHub link above)
+     const sP = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
+       }
+       isHeld() {
+         return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
+       }
+       hold() {
+         this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
+         }), 6e4)
+       }
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2696-L2738` → after: `L759-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L759-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L759-L776) · [Before (L2696-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2696-L2738)

```diff
-   43094: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => zx
-     });
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1693),
-       bx = gx(1526);
-     const Fx = 19,
-       fx = 2 * Math.PI * Fx;
- 
-     function zx(xx) {
-       let {
-         secondsLeft: px,
-         totalSeconds: gx,
-         done: Zx,
- ... (27 more removed lines; see GitHub link above)
+   45705: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       return new Promise((AP => {
+         const fP = setTimeout((() => {
+             sP(), AP(null)
+           }), RP),
+           sP = JP((() => {
+             clearTimeout(fP);
+             const JP = PP();
+             AP(null === JP ? null : function(PP) {
+               if (0 === PP.width || 0 === PP.height) return null;
+               const JP = document.createElement("canvas");
+               JP.width = PP.width, JP.height = PP.height;
+               const RP = JP.getContext("2d");
+               return RP ? (RP.drawImage(PP, 0, 0), JP) : null
+             }(JP))
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2741` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L782) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2741)

```diff
-   43088: (xx, px, gx) => {
+   39479: (PP, JP, RP) => {
```

#### 64. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2743` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L784-L785) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2743)

```diff
-       c: () => Fx
+       e: () => AP,
+       f: () => sP
```

#### 65. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2745-L2748` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L787-L788) · [Before (L2745-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2745-L2748)

```diff
-     var Zx = gx(1693),
-       Px = gx(43094),
-       Ux = gx(43023),
-       bx = gx(1526);
+     const AP = 4e5,
+       fP = 2;
```

#### 66. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2750-L2787` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L790-L793) · [Before (L2750-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2750-L2787)

```diff
-     function Fx(xx) {
-       let {
-         killerId: px,
-         eyebrow: gx,
-         title: Fx,
-         detail: fx,
-         state: zx
-       } = xx;
-       return (0, bx.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== px && (0, bx.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, bx.jsx)(Ux.c, {
-             playerId: px
-           })
-         }), null === px && (0, bx.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
+     function sP(PP, JP, RP) {
+       let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
+       const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
+       return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
```

#### 67. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2790` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L796) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2790)

```diff
-   43023: (xx, px, gx) => {
+   11227: (PP, JP, RP) => {
```

#### 68. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2792` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L798) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2792)

```diff
-       c: () => sx,
+       b: () => fP,
```

#### 69. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2794-L2797` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L800-L801) · [Before (L2794-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2794-L2797)

```diff
-       j: () => Nx,
-       n: () => ax,
-       r: () => wx,
-       s: () => kx
+       g: () => GP,
+       k: () => lP
```

#### 70. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2799-L2825` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L803-L805) · [Before (L2799-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2799-L2825)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(2473),
-       Fx = gx(3831),
-       fx = gx(1495),
-       zx = gx(1526);
- 
-     function kx() {
-       const xx = (0, bx.g)("hiddenPlayerNames");
-       return (0, Zx.useCallback)((px => "" === px ? "" : (0, fx.e)(px, xx)), [xx])
-     }
- 
-     function sx(xx) {
-       var px;
-       let {
- ... (11 more removed lines; see GitHub link above)
+     var AP = RP(23);
+     const fP = "touchSprintChanged";
+     let sP = !0;
```

#### 71. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2828` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L808) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2828)

```diff
-       return (0, bx.f)("connectedGame", (xx => xx.replay))
+       return sP
```

#### 72. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2832-L2849` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L812) · [Before (L2832-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2832-L2849)

```diff
-       let {
-         icon: px,
-         value: gx,
-         label: Zx,
-         gold: Px = !1
-       } = xx;
-       return (0, zx.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, zx.jsxs)("b", {
-           className: Ux()("FullyFancyText", {
-             Gold: Px
-           }),
-           children: [px, gx]
-         }), (0, zx.jsx)("span", {
-           className: "SmallTextBold",
-           children: Zx
- ... (2 more removed lines; see GitHub link above)
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
```

#### 73. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2852-L2859` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L815-L816) · [Before (L2852-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2852-L2859)

```diff
-     function lx(xx) {
-       let {
-         children: px
-       } = xx;
-       return (0, zx.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: px
-       })
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 74. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2862` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L819) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2862)

```diff
-   43084: (xx, px, gx) => {
+   45647: (PP, JP, RP) => {
```

#### 75. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2864` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L821-L823) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2864)

```diff
-       b: () => Ux
+       b: () => KP,
+       d: () => HP,
+       e: () => bP
```

#### 76. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2866-L2867` → after: `L825-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L825-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L825-L847) · [Before (L2866-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2866-L2867)

```diff
-     var Zx = gx(74),
-       Px = gx(3903);
+     var AP = RP(44819),
+       fP = RP(45650),
+       sP = RP(45692),
+       SP = RP(45655),
+       GP = RP(41761),
+       lP = RP(41763),
+       wP = RP(41769),
+       IP = RP(41773),
+       gP = RP(41183),
+       jP = RP(41137),
+       vP = RP(41139),
+       yP = RP(45657),
+       zP = RP(41113),
+       pP = RP(41131),
+       xP = RP(41104);
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2870-L2874` → after: `L850-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L850-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L850-L873) · [Before (L2870-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2870-L2874)

```diff
-       (0, Zx.useEffect)((() => {
-         if (!xx) return;
-         const px = (0, Px.L)(Px.G);
-         return () => {
-           px(), (0, Px.p)()
+       const JP = class extends yP.b {
+           constructor(JP, RP) {
+             const AP = (0, pP.eb)(JP),
+               fP = AP && (0, pP.z)(AP, PP.name);
+             for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
+             super(JP, PP.name, PP.priority, fP ? fP.defines : PP.defines(...SP), !1), this.featureState = void 0, this.featureState = RP, this._pluginManager._addPlugin(this), this._enable(!0), (0, pP.A)(this._material, PP, this.featureState, this._pluginDefineNames)
+           }
+           getClassName() {
+             return PP.className
+           }
+           isCompatible(PP) {
+             return PP === xP.d.GLSL || PP === xP.d.WGSL
+           }
+         },
+         RP = (0, zP.g)(PP);
+       for (const [AP, fP] of Object.entries(zP.e)) {
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L875-L876) · [Before (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2876)

```diff
-       }), [xx])
+       }
+       return JP
```

#### 79. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2878-L2885` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L878-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L878-L881) · [Before (L2878-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2878-L2885)

```diff
-   },
-   43079: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Ux,
-       g: () => bx
-     });
-     var Zx = gx(74);
-     const Px = 3e3;
+     class ZP extends(HP(GP.e)) {}
+     var nP = RP(44379),
+       DP = RP(45666),
+       TP = RP(45669);
```

#### 80. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2887-L2888` → after: `L883-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L883-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L883-L985) · [Before (L2887-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2887-L2888)

```diff
-     function Ux(xx, px) {
-       return xx >= px - Px
+     function hP(PP, JP, RP) {
+       return (0, TP.g)(RP, JP.urls, (() => async function(PP, JP, RP) {
+         const {
+           width: AP
+         } = PP[0].getSize(), fP = PP.map(((PP, RP) => {
+           var fP;
+           const sP = Math.round(PP.getSize().height / AP),
+             SP = null === JP || void 0 === JP ? void 0 : JP[RP];
+           return {
+             pixels: SP && SP.byteLength === AP * AP * sP * 4 ? SP : null !== (fP = aP.get(PP.getInternalTexture())) && void 0 !== fP ? fP : PP._readPixelsSync(),
+             layers: sP
+           }
+         })), sP = Math.min(RP.Ky().getCaps().texture2DArrayMaxLayerCount, 256), GP = (0, TP.e)(fP, AP, sP).map((PP => {
+           let {
+             pixels: JP,
+             layers: fP
+ ... (87 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2892-L2905` → after: `L989-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L989-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L989-L997) · [Before (L2892-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2892-L2905)

```diff
-       var gx;
-       const Px = (0, Zx.useRef)(performance.now()),
-         bx = (0, Zx.useRef)(px);
-       !px && bx.current && (Px.current = performance.now()), bx.current = px;
-       const Fx = (0, Zx.useRef)(null);
-       return xx && Ux(xx.at, Px.current) && (Fx.current = {
-         diedAt: Px.current,
-         wire: xx.wire
-       }), (null === (gx = Fx.current) || void 0 === gx ? void 0 : gx.diedAt) === Px.current ? Fx.current.wire : null
-     }
-   },
-   43056: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => fx
+       if (!(JP instanceof AP.StandardMaterial) || JP.specularTexture) return;
+       const {
+         r: RP,
+         g: fP,
+         b: sP
+       } = JP.specularColor;
+       0 === RP && 0 === fP && 0 === sP && (PP.SPECULARTERM = !1)
+     }(0, IP.f)({
+       disableUnusedSpecularTerm: KP
```

#### 82. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2907-L2911` → after: `L999-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L999-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L999-L1037) · [Before (L2907-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2907-L2911)

```diff
-     var Zx = gx(74),
-       Px = gx(37116),
-       Ux = gx(2157);
-     const bx = "--clientGameKillfeedOffset",
-       Fx = .3;
+     var BP = RP(41148),
+       QP = RP(41407);
+     const CP = new RegExp(`^#define ${wP.e}\\s*$`, "m");
+     class MP extends(HP(wP.h)) {
+       constructor(PP, JP) {
+         super(PP, JP), this.Yy = !1, JP.ditherOnlyWhileFading && (QP.d.add(PP), this.prewarmDitherTwins(PP))
+       }
+       prewarmDitherTwins(PP) {
+         const JP = new WeakSet;
+         PP.onEffectCreatedObservable.add((RP => {
+           let {
+             effect: AP,
+             subMesh: fP
+           } = RP;
+           if (this.featureState.prewarmingDither || JP.has(AP)) return;
+           JP.add(AP);
+ ... (23 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2914-L2932` → after: `L1040-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1040-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1040-L1068) · [Before (L2914-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2914-L2932)

```diff
-       (0, Zx.useLayoutEffect)((() => {
-         if (!xx || null === px) return;
-         let gx = null;
-         const Zx = xx => {
-             gx = xx, null === xx ? document.body.style.removeProperty(bx) : document.body.style.setProperty(bx, `${xx}px`)
-           },
-           fx = () => {
-             var px;
-             const bx = document.querySelector(".InGameUi .Killfeed");
-             if (!bx) return void Zx(null);
-             const fx = Fx * (0, Ux.getRemInPx)(),
-               zx = bx.getBoundingClientRect().top - (null !== (px = gx) && void 0 !== px ? px : fx);
-             Zx(Math.max(Math.ceil(fx), Math.ceil(xx.getBoundingClientRect().bottom + Px.c - zx)))
-           },
-           zx = new ResizeObserver(fx);
-         zx.observe(xx);
- ... (3 more removed lines; see GitHub link above)
+       tP.set(PP, JP)
+     }
+     bP(GP.e, ZP), bP(lP.h, iP), bP(wP.h, MP), bP(IP.g, dP), bP(gP.e, UP), (0, jP.b)({
+       create: (PP, JP) => {
+         const RP = new AP.StandardMaterial(PP.name, JP);
+         return (0, BP.p)(PP, RP), RP.detailMap._pluginDefineNames
+       },
+       write: (PP, JP, RP) => {
+         (0, BP.Q)(PP.mirror, JP, RP)
+       },
+       addFeature: (PP, JP, RP) => {
+         const AP = tP.get(JP.feature);
+         if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
+         new AP(PP.mirror, JP.state, ...RP)
+       },
+       texture: (PP, JP, RP) => {
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2934-L2935` → after: `L1070-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1070-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1070-L1126) · [Before (L2934-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2934-L2935)

```diff
-       }), [xx, px])
-     }
+         const IP = {},
+           gP = new Promise(((PP, JP) => {
+             IP.onLoad = PP, IP.onError = (PP, RP) => {
+               JP(new Error(`${lP.context}: ${(null===RP||void 0===RP?void 0:RP.message)||PP||"Failed to load texture"}`))
+             }
+           })),
+           {
+             mimeType: jP,
+             bytes: yP,
+             label: zP
+           } = lP,
+           pP = {
+             noMipmap: fP,
+             invertY: !1,
+             samplingMode: GP,
+             ...IP,
+ ... (41 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2937` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1128) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2937)

```diff
-   43070: (xx, px, gx) => {
+   45689: (PP, JP, RP) => {
```

#### 86. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2939` → after: `L1130-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1130-L1132) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2939)

```diff
-       b: () => Px
+       d: () => IP,
+       f: () => gP,
+       j: () => jP
```

#### 87. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2941` → after: `L1134-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1134-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1134-L1234) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2941)

```diff
-     var Zx = gx(74);
+     var AP = RP(45675),
+       fP = RP(44616),
+       sP = RP(44857),
+       SP = RP(44972),
+       GP = RP(45680),
+       lP = RP(44969),
+       wP = RP(41282);
+     class IP extends SP.c {
+       constructor() {
+         super(...arguments), this.model = null, this.onGeometryUpdated = (PP, JP) => {
+           this.releaseUnlessInstanced(JP)
+         }, this.onLinked = null
+       }
+       link(PP) {
+         var JP;
+         (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
+ ... (85 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2943-L2950` → after: `L1236-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1236-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1236-L1251) · [Before (L2943-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2943-L2950)

```diff
-     function Px(xx) {
-       const [px, gx] = (0, Zx.useReducer)((xx => xx + 1), 0);
-       (0, Zx.useEffect)((() => {
-         const px = xx - performance.now();
-         if (0 === xx || px <= 0) return;
-         const Zx = window.setTimeout(gx, Math.ceil(px));
-         return () => {
-           window.clearTimeout(Zx)
+     function gP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GP.d(PP, RP);
+       const fP = (0, wP.n)(JP),
+         {
+           positions: sP,
+           normals: gP,
+           uvs: jP,
+           indices: vP,
+           named: yP = {}
+         } = JP,
+         zP = new lP.b;
+       zP.positions = sP, zP.normals = null !== gP && void 0 !== gP ? gP : null, zP.uvs = null !== jP && void 0 !== jP ? jP : null, zP.indices = vP;
+       const pP = new IP(SP.c.RandomId(), RP, zP, !1, AP);
+       for (const {
+           kind: SP,
+           components: GP
```

#### 89. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2952` → after: `L1253-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1253-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1253-L1271) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2952)

```diff
-       }), [xx, px])
+         of fP.vertexAttributes) SP in yP && AP.setVerticesData(SP, yP[SP], !1, GP);
+       return pP.link(fP), AP
+     }
+ 
+     function jP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = new GP.d(PP, RP),
+         {
+           positions: sP,
+           normals: SP,
+           uvs: wP,
+           indices: IP
+         } = JP;
+       return Object.assign(new lP.b, {
+         positions: sP,
+         normals: SP,
+ ... (3 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2955` → after: `L1274-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1274-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1274-L1298) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2955)

```diff
-   43010: (xx, px, gx) => {
+   45669: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       const AP = JP * JP * 4,
+         fP = PP[0].layers,
+         sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
+         SP = new Uint8Array(sP * AP);
+       PP.forEach(((JP, RP) => {
+         const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
+         SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
+       }));
+       const GP = Math.max(1, Math.min(sP, RP || sP));
+       if (GP === sP) return [{
+         pixels: SP,
+         layers: sP
+       }];
+       const lP = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2957-L2961` → after: `L1300-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1300-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1300-L1301) · [Before (L2957-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2957-L2961)

```diff
-       c: () => Fx,
-       d: () => Ux,
-       h: () => bx,
-       i: () => Zx,
-       k: () => Px
+       e: () => AP,
+       g: () => sP
```

#### 92. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2963` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1303) · [Before (L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2963)

```diff
-     const Zx = "lobbyMapVote";
+     const fP = new WeakMap;
```

#### 93. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2965-L2967` → after: `L1305-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1305-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L1305-L1319) · [Before (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L2965-L2967)

```diff
-     function Px(xx, px) {
-       const gx = xx.reduce(((xx, px) => xx + px[5]), 0);
-       return 0 === gx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[px][5] / gx * 100)
+     function sP(PP, JP, RP) {
+       var AP, sP;
+       const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
+       fP.set(PP, SP);
+       const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
+       SP.set(JP[0], GP);
+       const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
+       if (lP) return lP.built;
+       const wP = {
+         urls: [...JP],
+         built: RP()
+       };
+       return GP.push(wP), wP.built.catch((() => {
+         GP.splice(GP.indexOf(wP), 1)
+       })), wP.built
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   45188: (xx, px, gx) => {
+   37115: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L6-L10)

```diff
-       d: () => Ix,
-       h: () => ax,
-       j: () => Nx,
-       m: () => wx,
-       n: () => lx
+       d: () => gP
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L12-L30` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L8-L14) · [Before (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L12-L30)

```diff
-     var Zx = gx(462),
-       Px = gx(2935),
-       Ux = gx(142),
-       bx = gx(40660),
-       Fx = gx(40893),
-       fx = gx(40750),
-       zx = gx(41132);
-     class kx {
-       constructor(xx, px) {
-         this.pose = xx, this.nodes = void 0, this.nodes = xx.boneNames.map((xx => px.get(xx)))
-       }
-       get lengthSeconds() {
-         return this.pose.clip.lengthSeconds
-       }
-       write(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1826),
+       SP = RP(1817),
+       GP = RP(2563),
+       lP = RP(2359),
+       wP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L33-L47` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L17-L22) · [Before (L33-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L33-L47)

```diff
-       xx.unfreezeWorldMatrix();
-       for (const px of xx.getChildren()) sx(px)
-     }
-     async function ax(xx, px, gx, Zx) {
-       let {
-         keepTransforms: Px,
-         backFaceCulling: Ux
-       } = Zx;
-       const bx = await (0, fx.l)(px, xx),
-         Fx = (0, fx.d)(null !== gx && void 0 !== gx ? gx : px, xx, void 0, Ux);
-       (0, fx.m)(bx, Fx, {
-         keepTransforms: Px,
-         backFaceCulling: Ux,
-         onProcessedMesh: px => {
-           xx.Ibx(px, !1), px.isVisible = !1
+       return Array.isArray(PP) ? PP.map((PP => "object" === typeof PP && "style" in PP && PP.style ? {
+         ...PP,
+         style: {
+           ...PP.style,
+           colour: void 0,
+           color: void 0
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L49-L55` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L24) · [Before (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L49-L55)

```diff
-       });
-       for (const fx of bx.rootNodes) sx(fx);
-       return bx
-     }
- 
-     function wx(xx, px) {
-       for (const gx of [xx, ...xx.getChildMeshes()]) "isVisible" in gx && (gx.isVisible = px)
+       } : PP)) : PP
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L61` → after: `L28-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L28-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L28-L81) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L59-L61)

```diff
-       const px = new Map;
-       for (const gx of xx.getNodes()) px.set(gx.name, gx);
-       return px
+       var JP, RP;
+       let {
+         title: AP,
+         buttonText: gP,
+         onClick: jP,
+         analyticsClick: vP,
+         touchPressOn: yP,
+         compact: zP = !1
+       } = PP;
+       return (0, wP.jsxs)("div", {
+         className: fP()("ShopHyperOffer", {
+           Compact: zP
+         }),
+         "data-pad-focusable": !0,
+         ...(0, sP.getAnalyticsClickAttributes)(vP),
+         ...yP ? (0, SP.f)(jP, yP) : {
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L64-L65` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L90-L92) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L64-L65)

```diff
-     function lx(xx, px, gx, Zx) {
-       wx(xx, !0), (0, fx.p)(xx, px.overlayColour), gx.attachTransformNode(xx, Zx, gx.getNamedNode(Zx, px.destNode))
+     function fP(PP, JP) {
+       const RP = performance.now() + PP;
+       return 0 !== JP && Math.abs(RP - JP) < AP ? JP : RP
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L68-L91` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L103-L104) · [Before (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L68-L91)

```diff
-       constructor(xx, px, gx) {
-         this.Rl = xx, this.thinInstMgr = px, this.vG = gx, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(xx) {
-         const {
-           modelGlb: px,
-           texture: gx,
-           animation: Zx
-         } = xx, Px = (0, fx.h)(px, gx);
-         return Px in this.modelCache || (this.modelCache[Px] = (async () => {
-           try {
-             const Px = Nx(await ax(this.Rl, px, gx, (0, Fx.c)(xx))),
-               Ux = void 0 === Zx ? null : (0, zx.j)(Zx, (xx => {
-                 const px = Px.get(xx);
-                 return px ? (0, zx.i)(px) : null
-               }));
- ... (8 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.sliceEvent = PP, this.slices = JP, this.seq = 0
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L93-L134` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L106-L107) · [Before (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L93-L134)

```diff
-       async update(xx, px) {
-         var gx;
-         const {
-           thinInstMgr: Ux,
-           vG: bx
-         } = this;
-         this.cosmeticNames[xx] = px;
-         const Fx = this.attachmentsByType[xx];
-         if (Fx)
-           for (const {
-               mesh: Px,
-               destNode: zx,
-               bones: kx,
-               walkPosed: sx
-             }
-             of Fx) {
- ... (26 more removed lines; see GitHub link above)
+       get(PP) {
+         return this.slices[PP]
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L136-L142` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L109-L110) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L136-L142)

```diff
-       writeWalk(xx, px, gx) {
-         for (const Zx in this.attachmentsByType)
-           for (const Px of this.attachmentsByType[Zx]) {
-             const Zx = null === Px.bones ? (0, Ux.d)(xx.attachmentClips, Px.modelGlb) : void 0,
-               bx = void 0 === Zx ? null : cx(Px, Zx);
-             null !== bx && (bx.write(px * bx.lengthSeconds, gx), Px.walkPosed = 0 === gx ? null : bx)
-           }
+       set(PP, JP) {
+         this.slices[PP] = JP, AP.m.lg(this.sliceEvent(PP), JP, !0)
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L144-L145` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L112-L117) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L144-L145)

```diff
-       writePoses(xx) {
-         for (const px of this.shownBones) px.write(xx)
+       entry(PP) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: PP
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L150-L160` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L122) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L150-L160)

```diff
-       let gx = xx.walkBones.get(px);
-       if (void 0 === gx) {
-         const {
-           nodesByName: Zx
-         } = xx, Px = (0, zx.j)(px, (xx => {
-           const px = Zx.get(xx);
-           return px ? (px.rotationQuaternion ??= bx.Quaternion.FromEulerVector(px.rotation), (0, zx.i)(px)) : null
-         }));
-         gx = null === Px ? null : new kx(Px, Zx), xx.walkBones.set(px, gx)
-       }
-       return gx
+       return (0, fP.e)(PP.sliceEvent(JP), (() => PP.get(JP)))
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L163` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L125) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L163)

```diff
-   45152: (xx, px, gx) => {
+   43332: (PP, JP, RP) => {
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L165-L167` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L127) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L165-L167)

```diff
-       openMobLineupPreview: () => rx,
-       openMobPreview: () => ix,
-       openPetPreview: () => mx
+       default: () => BJ
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L169-L188` → after: `L129-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L129-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L129-L159) · [Before (L169-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L169-L188)

```diff
-     var Zx = gx(43953),
-       Px = gx(44206),
-       Ux = gx(45161),
-       bx = gx(40777),
-       Fx = gx(40660),
-       fx = gx(44353),
-       zx = gx(45179),
-       kx = gx(42111),
-       sx = gx(40746),
-       ax = gx(40724),
-       wx = gx(40656),
-       Nx = gx(42002),
-       lx = gx(41998),
-       Ix = gx(41729),
-       cx = gx(40893),
-       vx = gx(40750),
- ... (4 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     const fP = "bedwarsLobby";
+     var sP = RP(3902),
+       SP = RP(41970),
+       GP = RP(43338),
+       lP = RP(1337),
+       wP = RP.n(lP),
+       IP = RP(445),
+       gP = RP(433),
+       jP = RP(752),
+       vP = RP(16),
+       yP = RP(11192),
+       zP = RP(2460),
+       pP = RP(1706),
+       xP = RP(2359),
+       LP = RP(1784),
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L191-L225` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L162-L163) · [Before (L191-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L191-L225)

```diff
-       const gx = function(xx) {
-         return xx.flatMap((xx => {
-           var px;
-           let [gx, Zx] = xx;
-           const Px = void 0 === Zx || null === (px = (0, qx.l)(gx, Zx)) || void 0 === px ? void 0 : px.attachments;
-           return null !== Px && void 0 !== Px ? Px : []
-         }))
-       }(px).map((px => function(xx, px) {
-         const {
-           modelGlb: gx,
-           texture: Zx
-         } = px, Px = (0, cx.c)(px), Ux = `${(0,vx.h)(gx,Zx)}|${Px.keepTransforms}`;
-         let bx = hx.get(Ux);
-         return bx || (bx = (0, Yx.h)(xx, gx, Zx, Px).then(Yx.j, (xx => {
-           throw hx.delete(Ux), xx
-         })), hx.set(Ux, bx)), bx
- ... (19 more removed lines; see GitHub link above)
+       return PP(WP["player" === JP ? "other" : JP])
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L227-L244` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L165-L171) · [Before (L227-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L227-L244)

```diff
-     function Kx() {
-       if (null !== Dx) return Dx;
-       const xx = document.createElement("canvas");
-       xx.classList.add("MobPreviewCanvas");
-       const px = new Zx.c(xx, !0, {
-         preserveDrawingBuffer: !0
-       });
-       px.cbx = (0, dx.g)().Ts.engine.cbx;
-       const gx = new Px.c(px);
-       gx.clearColor = new bx.b(0, 0, 0, 0), gx.ambientColor = new bx.Color3(1, 1, 1);
-       const zx = new Ux.b("Ic", Math.PI / 2, Math.PI / 2, Hx, Fx.rN.Zero(), gx),
-         kx = new fx.d("light", new Fx.rN(-.1, 1, -.3), gx);
-       return kx.diffuse = new bx.Color3(1, 1, 1), kx.specular = new bx.Color3(1, 1, 1), kx.groundColor = new bx.Color3(.5, .5, .5), Dx = {
-         engine: px,
-         Rl: gx,
-         canvas: xx,
- ... (2 more removed lines; see GitHub link above)
+     function OP(PP, JP) {
+       const [, RP, AP, fP, sP] = JP;
+       return "spectated" === RP ? "" === fP ? PP(`${iP}matchOver`) : PP(`${iP}teamWins`, {
+         team: (0, aP.l)(PP, fP)
+       }) : "win" === RP ? PP(`${iP}victory`) : 0 === AP || sP.length <= 2 ? PP(`${iP}defeat`) : PP(`${iP}placeTitle`, {
+         place: String(AP)
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L248-L250` → after: `L175-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L175-L182) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L248-L250)

```diff
-       return Jx[xx] ??= (0, Ix.w)(xx, Kx().Rl, !0).catch((px => {
-         throw delete Jx[xx], px
-       })), Jx[xx]
+       var JP;
+       const RP = null === (JP = (0, hP.e)(PP, "hud").wire) || void 0 === JP ? void 0 : JP[0],
+         {
+           wire: AP,
+           lobbyAt: fP
+         } = (0, hP.e)(PP, "roundEnd"),
+         sP = (0, TP.g)(fP) > 0;
+       return "ended" === RP && "roundEnd" === AP[0] && "spectated" !== AP[1] && sP ? AP : null
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L254-L257` → after: `L186-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L186-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L186-L206) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L254-L257)

```diff
-       let px = Qx.get(xx);
-       return px || (px = Tx.v[xx].loadModel(Kx().Rl, !1).then((xx => (xx.pT(!1), xx)), (px => {
-         throw Qx.delete(xx), px
-       })), Qx.set(xx, px)), px
+       let {
+         result: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), AP = JP[3];
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsResultHeading", {
+           Won: "win" === JP[1]
+         }),
+         children: [(0, YP.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: OP(RP, JP)
+         }), "" !== AP && (0, YP.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, aP.o)(AP),
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L260-L261` → after: `L209-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L209-L222) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L260-L261)

```diff
-     function Ox() {
-       return 2 * Hx * Math.tan(Kx().camera.fov / 2)
+     function oP(PP) {
+       let {
+         team: JP,
+         gone: RP = !1
+       } = PP;
+       return (0, YP.jsx)("span", {
+         className: wP()("BedwarsBedIcon", {
+           Gone: RP
+         }),
+         children: (0, YP.jsx)(DP.d, {
+           itemName: (0, aP.h)(JP),
+           amount: 0
+         })
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L265` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L226) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L265)

```diff
-       var px, gx, Zx;
+       var JP;
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L267-L276` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L228-L230) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L267-L276)

```diff
-         mobType: Px,
-         variation: Ux,
-         animation: bx
-       } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const qx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== px ? px : 1,
-         hx = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== gx ? gx : [],
-         Hx = null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.WC) && void 0 !== Zx ? Zx : null;
-       let Xx = !1,
-         yx = null,
-         Dx = null;
+         store: RP,
+         variation: AP
+       } = PP;
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L278-L343` → after: `L232-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L232-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L232-L284) · [Before (L278-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L278-L343)

```diff
-         engine: Jx,
-         Rl: Qx
-       } = Kx(), Vx = Qx.onBeforeRenderObservable.add((() => {
-         var xx;
-         null === (xx = Dx) || void 0 === xx || xx.render(Jx.getDeltaTime())
-       })), Mx = null === Hx ? null : tx(Hx).catch((xx => (console.error(`Mob preview: could not load ${Hx}`, xx), null)));
-       return Promise.all([Wx(Px), Mx, nx(Kx().Rl, hx)]).then((xx => {
-         var px, gx, Zx, nx;
-         let [Jx, Qx, Wx] = xx;
-         if (Xx) return;
-         const tx = (0, dx.g)().Ts.lG,
-           {
-             hitBoxDimensions: Vx
-           } = (0, kx.g)(Px),
-           Mx = Bx / Math.max(Vx.height, Vx.width);
-         if (yx = (0, Ix.m)(Px, Mx * qx, !0, !0), tx.setPosition(yx, cx, -Vx.height * Mx / 2 + (null !== (px = null === fx || void 0 === fx ? void 0 : fx.lift) && void 0 !== px ? px : 0) * Ox(), 0), tx.setRotationEulerY(yx, ex), Jx.meshApi instanceof Lx.c && hx.length > 0) {
- ... (50 more removed lines; see GitHub link above)
+         t: fP
+       } = (0, HP.A)(), SP = (0, hP.e)(RP, "leaderboard"), GP = (0, hP.e)(RP, "spectators"), lP = (0, nP.o)(), [, gP = "", jP = "", zP = "", , xP = []] = null !== (JP = (0, hP.e)(RP, "hud").wire) && void 0 !== JP ? JP : [], DP = xP.filter((PP => PP[3] > 0)), TP = (0, aP.I)(DP, zP) … [truncated]
+       return (0, YP.jsx)(ZP.f, {
+         titleId: "bedwarsBoardTitle",
+         title: fP(`${iP}mode_${null!==AP&&void 0!==AP?AP:"4v4v4v4"}`),
+         className: wP()("BedwarsBoard", {
+           BedwarsBoardCols3: FP(xP.length)
+         }),
+         leading: (0, YP.jsxs)(LP.J, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, yP.e)()
+           },
+           children: [(0, YP.jsx)(pP.b, {
+             name: "arrow-left"
+           }), " ", fP(`${iP}leave`)]
+ ... (37 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L348-L443` → after: `L289-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L289-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L289-L354) · [Before (L348-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L348-L443)

```diff
-         mobType: px,
-         variation: gx,
-         metaInfo: Zx,
-         tamed: Px
-       } = xx, Ux = !1, bx = null, Fx = 0;
-       const fx = (0, dx.g)(),
-         zx = fx.Ts.lG,
-         kx = xx => {
-           Fx += yx * (xx / 1e3) % (2 * Math.PI), zx.setRotationEulerY(bx, Fx)
-         };
-       return Wx(px).then((xx => {
-         if (Ux) return;
-         bx = (0, Ix.m)(px, Xx, !0, !0), zx.setPosition(bx, 0, -Xx, 0), xx.meshApi.updateVariation(bx, px, gx);
-         const Fx = {
-           wool: "Sheared" !== Zx,
-           saddle: "Saddled" === Zx,
- ... (80 more removed lines; see GitHub link above)
+         team: [JP, RP, AP, , fP],
+         mine: sP,
+         rows: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, HP.A)(), lP = (0, nP.o)(), IP = (0, nP.l)(), gP = (0, zP.l)("lobbyLeaderboardRows"), jP = (0, zP.l)("players"), vP = [{
+         key: "name",
+         header: (0, YP.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, YP.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, YP.jsx)(oP, {
+               team: JP,
+               gone: "gone" === RP
+             }), (0, aP.l)(GP, JP), sP && (0, YP.jsxs)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L445-L448` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L356-L357) · [Before (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L445-L448)

```diff
-         }));
-         for (const Zx of this.placed.slice(xx.length)) null === Zx || void 0 === Zx || Zx.remove();
-         this.placed = gx
-       }
+         }
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L452` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L361) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L452)

```diff
-       return new Sx(xx, Vx)
+       return 3 === PP || 5 === PP || 6 === PP
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L455-L456` → after: `L364-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L364-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L364-L370) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L455-L456)

```diff
-     function rx(xx) {
-       return new ux(xx)
+     function kP(PP, JP) {
+       var RP;
+       if ((null === PP || void 0 === PP ? void 0 : PP.name) !== JP) return JP;
+       const AP = null === (RP = PP.cosmetics) || void 0 === RP ? void 0 : RP.nameColour;
+       return (0, YP.jsx)(xP.d, {
+         text: (0, gP.E)(PP.ranks, JP, AP === jP.b ? void 0 : AP)
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L460-L491` → after: `L374-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L374-L383) · [Before (L460-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L460-L491)

```diff
-       return new Sx(xx, Gx)
-     }
-   },
-   42529: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => ax
-     });
-     var Zx = gx(40787),
-       Px = gx(40908),
-       Ux = gx(40887),
-       bx = gx(40803),
-       Fx = gx(40791);
- 
-     function fx(xx) {
-       return `\n\t\t\t\t${(0,Fx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
- ... (16 more removed lines; see GitHub link above)
+       var JP, RP;
+       const AP = null === PP || void 0 === PP || null === (JP = PP.values) || void 0 === JP ? void 0 : JP.rank,
+         fP = null === PP || void 0 === PP || null === (RP = PP.values) || void 0 === RP ? void 0 : RP.mmrDisplay;
+       return void 0 === AP || void 0 === fP ? null : (0, YP.jsxs)(YP.Fragment, {
+         children: [(0, YP.jsx)(xP.d, {
+           text: AP
+         }), " \xb7 ", (0, YP.jsx)(xP.d, {
+           text: fP
+         })]
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L495` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L389) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L495)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Fx.n)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+       return `bedwars:${PP}`
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L497-L534` → after: `L391-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L391-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L391-L427) · [Before (L497-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L497-L534)

```diff
-     const sx = {
-         x: 0,
-         y: 0,
-         z: 0,
-         ps(xx, px) {
-           return this.x = xx[px], this.y = xx[px + 1], this.z = xx[px + 2], this
-         }
-       },
-       ax = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (xx, px) => ({
-           ...(0, Zx.b)("CAPE"),
-           BLOXD_CAPE_BONES: `${xx}`,
-           BLOXD_CAPE_MAX_Y: (0, Px.Cb)(px)
- ... (22 more removed lines; see GitHub link above)
+     class BP extends hP.c {
+       constructor() {
+         super(KP, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L536-L577` → after: `L429-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L429-L434) · [Before (L536-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L536-L577)

```diff
-         }
-       };
-     (0, bx.k)(ax)
-   },
-   42416: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => kx,
-       d: () => sx
-     });
-     var Zx = gx(40787),
-       Px = gx(40887),
-       Ux = gx(40791),
-       bx = gx(40803);
-     const Fx = "bloxdTextLodBias",
-       fx = [{
-         name: Fx,
- ... (26 more removed lines; see GitHub link above)
+           case "bedwarsRoundEnd": {
+             const PP = JP;
+             return this.set("roundEnd", {
+               wire: PP,
+               lobbyAt: "roundEnd" === PP[0] ? performance.now() + PP[9] : 0
+             }), !0
```

#### 32. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L604-L605` → after: `L446-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L446-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L446-L490) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L604-L605)

```diff
-       dispose(xx) {
-         (0, kx.n)(this._material), super.dispose(xx)
+       receiveHud(PP) {
+         var JP;
+         const RP = this.get("hud"),
+           AP = (null === (JP = RP.wire) || void 0 === JP ? void 0 : JP[0]) === PP[0];
+         if (RP.wire && !AP && "lobby" === PP[0]) {
+           for (const PP of dP) this.set(PP, null);
+           this.set("eliminations", [])
+         }
+         const fP = new Map(AP && RP.wire ? RP.wire[6].map(((PP, JP) => {
+             let [AP] = PP;
+             return [AP, RP.scheduleAt[JP]]
+           })) : []),
+           [sP, SP] = PP[7];
+         this.set("hud", {
+           wire: PP,
+           scheduleAt: PP[6].map((PP => {
+ ... (29 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L638` → after: `L498-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L498-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L498-L519) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L638)

```diff
-       xx !== Ux && (Ux = xx, Zx.m.Ak(Px, xx))
+       let {
+         store: JP,
+         votes: RP
+       } = PP;
+       const AP = (0, hP.e)(JP, "lobby");
+       if ("lobby" !== AP.wire[0]) return null;
+       const fP = AP.wire;
+       return (0, YP.jsx)(QP.c, {
+         status: (0, YP.jsx)(tP, {
+           wire: fP,
+           startsAt: AP.startsAt
+         }),
+         cards: fP[7].length > 0 && (0, YP.jsx)(MP.e, {
+           maps: fP[7],
+           myVoteWeight: fP[8],
+           mapAdd: fP[9],
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L641-L642` → after: `L563-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L563-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L563-L593) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L641-L642)

```diff
-     function fx(xx, px) {
-       return null !== xx && null !== px && xx > px
+     function JJ(PP) {
+       let {
+         moments: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), {
+         isTouchScreen: AP
+       } = (0, vP.q)(["isTouchScreen"]), {
+         bedLost: fP,
+         stamp: sP
+       } = JP;
+       return (0, YP.jsxs)(YP.Fragment, {
+         children: [null !== fP && (0, YP.jsx)("div", {
+           className: "BedwarsBedLostEdge"
+         }, fP), null !== sP && (0, YP.jsx)(PJ.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L667-L671` → after: `L596-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L596-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L596-L617) · [Before (L667-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L667-L671)

```diff
-     function vx(xx, px) {
-       return Object.assign((function(xx, gx, Zx, Px) {
-         return px(this.featureState, xx, gx, Zx, Px)
-       }), {
-         bs: xx
+     function RJ(PP) {
+       let {
+         myTeam: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)();
+       return (0, YP.jsxs)("div", {
+         className: "BedwarsBedLostBanner",
+         children: [(0, YP.jsxs)("div", {
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, YP.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, YP.jsx)(DP.d, {
+               itemName: (0, aP.h)(JP),
+               amount: 0
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L676-L688` → after: `L622-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L622-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L622-L636) · [Before (L676-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L676-L688)

```diff
-       const px = class extends Nx.d {
-           constructor(px, gx) {
-             const Zx = (0, Ix.db)(px),
-               Px = Zx && (0, Ix.z)(Zx, xx.name);
-             for (var Ux = arguments.length, bx = new Array(Ux > 2 ? Ux - 2 : 0), Fx = 2; Fx < Ux; Fx++) bx[Fx - 2] = arguments[Fx];
-             super(px, xx.name, xx.priority, Px ? Px.defines : xx.defines(...bx), !1), this.featureState = void 0, this.featureState = gx, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ix.C)(this._material, xx, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return xx.className
-           }
-           isCompatible(xx) {
-             return xx === cx.e.GLSL || xx === cx.e.WGSL
-           }
+       let {
+         hud: JP,
+         wire: RP,
+         moments: fP
+       } = PP;
+       const [sP, SP] = (0, AP.useState)(null), [GP, lP] = (0, AP.useState)(null), {
+         top: wP
+       } = (0, EP.s)(GP, sP);
+       (0, uP.c)(GP, wP);
+       const [, , , IP, , gP, jP, vP] = RP, yP = "scheduled" === vP[0] && (0 === jP.length || JP.shrinkAt < JP.scheduleAt[0]);
+       return (0, YP.jsxs)("div", {
+         ref: SP,
+         className: "BedwarsTopHud",
+         style: null === wP ? void 0 : {
+           top: wP
```

#### 37. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L690-L698` → after: `L638-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L638-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L638-L693) · [Before (L690-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L690-L698)

```diff
-         gx = (0, lx.h)(xx);
-       for (const [Zx, Px] of Object.entries(lx.c)) {
-         const Ux = xx[Zx];
-         if (Ux) {
-           const xx = gx[Zx];
-           Object.defineProperty(px.prototype, Px, {
-             value: vx(Ux, xx),
-             writable: !0,
-             configurable: !0
+         children: [(0, YP.jsxs)("div", {
+           ref: lP,
+           className: "BedwarsTopStatus",
+           children: [(0, YP.jsx)("div", {
+             className: "BedwarsTeamStrip",
+             children: (0, aP.I)(gP, IP).map((PP => (0, YP.jsx)(fJ, {
+               team: PP,
+               mine: PP[0] === IP,
+               flashing: fP.flashes.has(PP[0])
+             }, PP[0])))
+           }), (0, YP.jsxs)("div", {
+             className: "BedwarsPhaseRow",
+             children: [jP.length > 0 && !yP && (0, YP.jsx)(sJ, {
+               phase: jP[0][0],
+               endsAt: JP.scheduleAt[0]
+             }), "collapsing" === vP[0] && (0, YP.jsx)(SJ, {
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L700-L702` → after: `L695-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L695-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L695-L711) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L700-L702)

```diff
-         }
-       }
-       return px
+         }), !gP && !jP && (0, YP.jsx)("span", {
+           className: "BedwarsTeamChipCount",
+           children: lP
+         }), !gP && IP > 1 && (0, YP.jsx)("span", {
+           className: "BedwarsTeamChipPips",
+           children: Array.from({
+             length: IP
+           }, ((PP, JP) => (0, YP.jsx)("i", {
+             className: wP()({
+               On: JP < lP
+             })
+           }, JP)))
+         }), RP && !sP && (0, YP.jsx)("span", {
+           className: "BedwarsYouTag",
+           children: fP(`${aP.d}you`)
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L709-L763` → after: `L714-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L714-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L714-L741) · [Before (L709-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L709-L763)

```diff
-     function ox(xx, px, gx) {
-       return (0, nx.f)(gx, px.urls, (() => async function(xx, px, gx) {
-         const {
-           width: Zx
-         } = xx[0].getSize(), Px = xx.map(((xx, gx) => {
-           var Px;
-           const Ux = Math.round(xx.getSize().height / Zx),
-             bx = null === px || void 0 === px ? void 0 : px[gx];
-           return {
-             pixels: bx && bx.byteLength === Zx * Zx * Ux * 4 ? bx : null !== (Px = Lx.get(xx.getInternalTexture())) && void 0 !== Px ? Px : xx._readPixelsSync(),
-             layers: Ux
-           }
-         })), Ux = Math.min(gx.uN().getCaps().texture2DArrayMaxLayerCount, 256), Fx = (0, nx.e)(Px, Zx, Ux).map((xx => {
-           let {
-             pixels: px,
-             layers: Px
- ... (39 more removed lines; see GitHub link above)
+     function sJ(PP) {
+       let {
+         phase: JP,
+         endsAt: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, HP.A)(), fP = (0, TP.g)(RP), sP = (0, aP.B)(JP);
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === JP,
+           Pulse: fP <= 10
+         }),
+         children: [null !== sP && (0, YP.jsx)("span", {
+           className: "BedwarsPhaseItem",
+           children: (0, YP.jsx)(DP.d, {
+ ... (12 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L765-L781` → after: `L743-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L743-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L743-L923) · [Before (L765-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L765-L781)

```diff
-     var Hx = gx(45242),
-       Bx = gx(44403),
-       ex = gx(40660),
-       Xx = gx(45247),
-       yx = gx(44517),
-       Dx = gx(44397),
-       Jx = gx(45179),
-       Qx = gx(41103),
-       Kx = gx(45256);
-     class Wx extends Hx.d {
-       getData() {
-         return null
-       }
-       _rebuild() {}
-       restore() {
-         super._rebuild()
- ... (1 more removed lines; see GitHub link above)
+ 
+     function SJ(PP) {
+       let {
+         endsAt: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, HP.A)(), AP = (0, TP.g)(JP);
+       return (0, YP.jsxs)("div", {
+         className: wP()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== JP && AP <= 10
+         }),
+         children: [(0, YP.jsx)(pP.b, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+         }), (0, YP.jsx)("span", {
+ ... (165 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L784-L795` → after: `L928-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L928-L929) · [Before (L784-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L784-L795)

```diff
-       Mesh: Xx.d,
-       TransformNode: Jx.d,
-       xs: Hx.d,
-       VertexBuffer: Hx.g,
-       BoundingInfo: Bx.d,
-       rN: ex.rN,
-       ArenaBuffer: Wx,
-       SubMesh: Dx.e,
-       VertexData: yx.b,
-       MirroredGeometry: Kx.d,
-       meshFromArrays: Kx.e,
-       plainMeshFromArrays: Kx.g
+       shown: null,
+       waiting: []
```

#### 42. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L797-L812` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L931) · [Before (L797-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L797-L812)

```diff
-     (0, Qx.i)(tx);
-     var Ox = gx(40926);
-     class Vx extends(dx(kx.j)) {
-       constructor(xx, px) {
-         if (super(xx, px), xx instanceof Zx.StandardMaterial && px.dirLightCount > 0) {
-           const px = xx,
-             gx = px._blockDirtyMechanism;
-           px._blockDirtyMechanism = !0, xx.disableLighting = !0, px._blockDirtyMechanism = gx;
-           const Zx = (0, Ix.db)(xx);
-           Zx && (Zx.disableLighting = !0, (0, Ix.$)(Zx))
-         }(0, Ox.k)(xx)
-       }
-       dispose(xx) {
-         (0, Ox.n)(this._material), super.dispose(xx)
-       }
-     }
+     let LJ = 1;
```

#### 43. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L814-L815` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L933-L934) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L814-L815)

```diff
-     function Mx(xx, px) {
-       if (!(px instanceof Zx.StandardMaterial) || px.specularTexture) return;
+     function HJ(PP) {
+       var JP, RP;
```

#### 44. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L817-L844` → after: `L936-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L936-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L936-L1012) · [Before (L817-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L817-L844)

```diff
-         r: gx,
-         g: Px,
-         b: Ux
-       } = px.specularColor;
-       0 === gx && 0 === Px && 0 === Ux && (xx.SPECULARTERM = !1)
-     }(0, kx.h)({
-       disableUnusedSpecularTerm: Mx
-     });
-     var Gx = gx(40844),
-       Sx = gx(41115);
-     const ux = new RegExp(`^#define ${zx.b}\\s*$`, "m");
-     class ix extends(dx(zx.g)) {
-       constructor(xx, px) {
-         super(xx, px), this.DN = !1, px.ditherOnlyWhileFading && (Sx.g.add(xx), this.prewarmDitherTwins(xx))
-       }
-       prewarmDitherTwins(xx) {
- ... (12 more removed lines; see GitHub link above)
+         t: fP
+       } = (0, HP.A)(), sP = (0, nP.o)(), SP = (0, nP.l)(), [GP, lP] = (0, AP.useState)(xJ), wP = (0, AP.useRef)(0), [, IP] = (0, AP.useReducer)((PP => PP + 1), 0), [gP, jP] = (0, AP.useState)(new Map), [vP, yP] = (0, AP.useState)(null), [pP, xP] = (0, AP.useState)(null), LP = (0, … [truncated]
+       LP.current ??= ZJ(PP.get("hud"));
+       const ZP = PP => {
+         const JP = performance.now();
+         lP((RP => function(PP, JP) {
+           return {
+             ...PP,
+             waiting: [...PP.waiting, JP].slice(-4)
+           }
+         }(RP, {
+           ...PP,
+           id: LJ++,
+           at: JP
+         })))
+       };
+ ... (61 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L846-L859` → after: `L1014-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1014-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1014-L1118) · [Before (L846-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L846-L859)

```diff
-       }
-       prewarmDither(xx) {
-         if (this.DN || xx.Iy()) return !1;
-         const px = new Dx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
-         this.featureState.prewarmingDither = !0;
-         try {
-           this._material.isReadyForSubMesh(xx, px)
-         } finally {
-           this.featureState.prewarmingDither = !1
-         }
-         return null !== px.effect
-       }
-       dispose(xx) {
-         this.DN = !0, super.dispose(xx)
+       })), (0, bP.h)(KP("teamEliminated"), (JP => {
+         var RP;
+         const AP = null === (RP = PP.get("hud").wire) || void 0 === RP ? void 0 : RP[3];
+         if (!JP || JP.wire[1] === AP) return;
+         const sP = JP.wire[1];
+         DP(sP), ZP({
+           accent: {
+             team: sP
+           },
+           iconItem: (0, aP.h)(sP),
+           title: fP(`${aP.d}teamEliminated`, {
+             team: (0, aP.l)(fP, sP)
+           }),
+           sub: ""
+         })
+       })), (0, bP.h)(KP("finalKills"), (PP => {
+ ... (89 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L865-L894` → after: `L1122-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1122-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1122-L1544) · [Before (L865-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L865-L894)

```diff
-     function Ex(xx, px) {
-       mx.set(xx, px)
-     }
-     Ex(Fx.d, Yx), Ex(fx.g, Cx), Ex(zx.g, ix), Ex(kx.j, Vx), Ex(sx.c, rx), (0, ax.d)({
-       create: (xx, px) => {
-         const gx = new Zx.StandardMaterial(xx.name, px);
-         return (0, Gx.p)(xx, gx), gx.detailMap._pluginDefineNames
-       },
-       write: (xx, px, gx) => {
-         (0, Gx.Q)(xx.mirror, px, gx)
-       },
-       addFeature: (xx, px, gx) => {
-         const Zx = mx.get(px.feature);
-         if (!Zx) throw new Error(`${px.feature.name} has no plugin class (registerPluginClass)`);
-         new Zx(xx.mirror, px.state, ...gx)
-       },
- ... (14 more removed lines; see GitHub link above)
+     function ZJ(PP) {
+       var JP, RP;
+       return new Map((null !== (JP = null === (RP = PP.wire) || void 0 === RP ? void 0 : RP[6]) && void 0 !== JP ? JP : []).map(((JP, RP) => {
+         let [AP] = JP;
+         return [AP, PP.scheduleAt[RP]]
+       })))
+     }
+ 
+     function nJ(PP) {
+       let {
+         store: JP
+       } = PP;
+       const RP = (0, hP.e)(JP, "hud"),
+         fP = (0, nP.m)(),
+         sP = HJ(JP),
+         {
+ ... (407 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L896-L899` → after: `L1546-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1546-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1546-L1591) · [Before (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L896-L899)

```diff
-         const kx = {},
-           sx = new Promise(((xx, px) => {
-             kx.onLoad = xx, kx.onError = (xx, gx) => {
-               px(new Error(`${fx.context}: ${(null===gx||void 0===gx?void 0:gx.message)||xx||"Failed to load texture"}`))
+       }), [fP]), (0, YP.jsx)(cJ, {
+         store: fP
+       })
+     }
+ 
+     function dJ(PP) {
+       return (0, YP.jsxs)(YP.Fragment, {
+         children: [(0, YP.jsx)(nJ, {
+           ...PP
+         }), (0, YP.jsx)(eJ, {
+           ...PP
+         }), (0, YP.jsx)(UP, {
+           ...PP
+         })]
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L916-L950` → after: `L1594-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1594-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1594-L1601) · [Before (L916-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L916-L950)

```diff
-           cx = new bx.b(null, px, Ix);
-         Gx.s.set(cx, sx), Object.assign(cx, zx), cx.updateURL(Zx, Nx);
-         const vx = cx.getInternalTexture();
-         vx && (vx.label = lx), xx.uvSet = cx.coordinatesIndex, xx.matrix.set((0, Gx.J)(cx)), (0, wx.L)(xx, cx)
-       },
-       cube: (xx, px, gx) => {
-         let {
-           rootUrl: Zx,
-           files: Ux,
-           noMipmap: Fx,
-           luminance: fx
-         } = gx;
-         const {
-           samplingMode: zx
-         } = xx.sampler, kx = zx === (0, wx.A)(Fx) ? null : () => {
-           (0, Gx.G)(sx, zx)
- ... (19 more removed lines; see GitHub link above)
+           onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
+             ((PP, JP) => {
+               if (!JP || "Mesh" !== lP.getEntityType(JP)) return;
+               const RP = lP.getEntityName(JP);
+               "Upgrades" === RP ? lP.openShop(PP, !1, "Upgrades") : "Items" === RP && lP.openShop(PP, !1, "Recommended")
+             })(PP, sP)
+           }
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L954` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1604) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L954)

```diff
-   45256: (xx, px, gx) => {
+   37173: (PP, JP, RP) => {
```

#### 50. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L957-L958` → after: `L1612-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1612-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1612-L1618) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L957-L958)

```diff
-       e: () => sx,
-       g: () => ax
+       h: () => GP,
+       k: () => gP,
+       l: () => wP,
+       o: () => SP,
+       s: () => yP,
+       w: () => zP,
+       x: () => LP
```

#### 51. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L960-L1055` → after: `L1620-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1620-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1620-L1627) · [Before (L960-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L960-L1055)

```diff
-     var Zx = gx(45242),
-       Px = gx(44181),
-       Ux = gx(44403),
-       bx = gx(44521),
-       Fx = gx(45247),
-       fx = gx(44517),
-       zx = gx(40989);
-     class kx extends bx.c {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (xx, px) => {
-           this.releaseUnlessInstanced(px)
-         }, this.onLinked = null
-       }
-       link(xx) {
-         var px;
-         (0, zx.n)(xx), this.model = xx, null === (px = this.onLinked) || void 0 === px || px.call(this, xx)
- ... (80 more removed lines; see GitHub link above)
+     var AP = RP(457);
+     const fP = "bedwarsHud:",
+       sP = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function SP(PP) {
+       if ("" !== PP) return {
+         "--team": (0, AP.db)(PP),
+         "--teamText": (0, AP.eb)(PP)
```

#### 52. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1057-L1058` → after: `L1629-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1629-L1669) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1057-L1058)

```diff
-       release() {
-         this.model && ((0, zx.s)(this.model), this.model = null)
+     }
+ 
+     function GP(PP) {
+       return `${(0,AP.$)(PP)} Bed`
+     }
+ 
+     function lP(PP) {
+       const JP = /^_?(\w+) Bed$/.exec(PP);
+       return JP ? (0, AP.T)(JP[1]) : null
+     }
+ 
+     function wP(PP, JP) {
+       return PP(`${fP}team_${JP}`)
+     }
+ 
+     function IP(PP, JP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1063-L1077` → after: `L1675-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1675-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1675-L1685) · [Before (L1063-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1063-L1077)

```diff
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Fx.d(xx, gx);
-       const Px = (0, zx.m)(px),
-         {
-           positions: Ux,
-           normals: sx,
-           uvs: ax,
-           indices: wx,
-           named: Nx = {}
-         } = px,
-         lx = new fx.b;
-       lx.positions = Ux, lx.normals = null !== sx && void 0 !== sx ? sx : null, lx.uvs = null !== ax && void 0 !== ax ? ax : null, lx.indices = wx;
-       const Ix = new kx(bx.c.RandomId(), gx, lx, !1, Zx);
-       for (const {
-           kind: bx,
-           components: Fx
+       return vP.has(JP) ? PP(`${fP}upgrade_${JP}`, {
+         level: (0, AP.W)(RP)
+       }) : PP("alarm" === JP && RP >= 2 ? `${fP}upgrade_recallAlarm` : `${fP}upgrade_${JP}`)
+     }
+ 
+     function zP(PP) {
+       return PP.chest ? null : sP.map((JP => {
+         let RP = 0;
+         for (const fP of PP.player) {
+           var AP;
+           if ((null === fP || void 0 === fP ? void 0 : fP.name) === JP) RP += null !== (AP = fP.amount) && void 0 !== AP ? AP : 1
```

#### 54. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1079-L1080` → after: `L1687-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1687-L1688) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1079-L1080)

```diff
-         of Px.vertexAttributes) bx in Nx && Zx.setVerticesData(bx, Nx[bx], !1, Fx);
-       return Ix.link(Px), Zx
+         return RP
+       })).join(",")
```

#### 55. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1083-L1097` → after: `L1691-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1691-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1691-L1711) · [Before (L1083-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1083-L1097)

```diff
-     function ax(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Px = new Fx.d(xx, gx),
-         {
-           positions: Ux,
-           normals: bx,
-           uvs: zx,
-           indices: kx
-         } = px;
-       return Object.assign(new fx.b, {
-         positions: Ux,
-         normals: bx,
-         uvs: zx,
-         indices: kx
-       }).applyToMesh(Px, Zx), Px
+     function pP(PP) {
+       return PP.split(",").map(Number)
+     }
+ 
+     function xP(PP, JP) {
+       const RP = null === JP ? void 0 : pP(JP);
+       return Object.fromEntries(sP.map(((JP, AP) => {
+         var fP;
+         const sP = PP[JP],
+           SP = null !== (fP = null === sP || void 0 === sP ? void 0 : sP.amount) && void 0 !== fP ? fP : 0,
+           GP = null === sP || void 0 === sP ? void 0 : sP.inventoryAmount;
+         return [JP, RP && void 0 !== GP ? Math.max(0, SP + RP[AP] - GP) : SP]
+       })))
+     }
+ 
+     function LP(PP, JP) {
+ ... (5 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1100-L1121` → after: `L1714-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1714-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1714-L1733) · [Before (L1100-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1100-L1121)

```diff
-   45235: (xx, px, gx) => {
-     function Zx(xx, px, gx) {
-       const Zx = px * px * 4,
-         Px = xx[0].layers,
-         Ux = Px * (xx.length - 1) + xx[xx.length - 1].layers,
-         bx = new Uint8Array(Ux * Zx);
-       xx.forEach(((px, gx) => {
-         const Ux = gx + 1 < xx.length ? Math.min(px.layers, Px) : px.layers;
-         bx.set(new Uint8Array(px.pixels.buffer, px.pixels.byteOffset, Ux * Zx), gx * Px * Zx)
-       }));
-       const Fx = Math.max(1, Math.min(Ux, gx || Ux));
-       if (Fx === Ux) return [{
-         pixels: bx,
-         layers: Ux
-       }];
-       const fx = [];
- ... (6 more removed lines; see GitHub link above)
+   41970: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP
+     });
+     var AP = RP(457),
+       fP = RP(40815),
+       sP = RP(6113);
+     const SP = ["Leaf Bed", "_Leaf Bed Head", ...AP.id.flatMap((PP => [`${PP} Bed`, `_${PP} Bed Head`, `${PP} Strongbed`, `_${PP} Strongbed Head`]))];
+ 
+     function GP() {
+       let PP;
+       return {
+         onCreate(JP) {
+           PP = JP
+         },
+         altVetoBlocks: SP,
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1126-L1127` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1739) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1126-L1127)

```diff
-       e: () => Zx,
-       f: () => Ux
+       d: () => GP
```

#### 58. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1129` → after: `L1741-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1741-L1744) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1129)

```diff
-     const Px = new WeakMap;
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(40473),
+       SP = RP(1536);
```

#### 59. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1131` → after: `L1746-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1746-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L1746-L2062) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1131)

```diff
-     function Ux(xx, px, gx) {
+     function GP(PP) {
+       let {
+         place: JP,
+         hidden: RP = !1,
+         children: AP
+       } = PP;
+       return "OverHotbar" !== JP ? (0, SP.jsx)("div", {
+         className: fP()("ClientGameCentreSlot", JP, {
+           Hidden: RP
+         }),
+         children: AP
+       }) : (0, SP.jsx)(sP.f, {
+         children: (0, SP.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, SP.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+ ... (301 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1133-L1145` → after: `L2064-L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2064-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/191.js#L2064-L3002) · [Before (L1133-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/191.js#L1133-L1145)

```diff
-       const bx = null !== (Zx = Px.get(xx)) && void 0 !== Zx ? Zx : new Map;
-       Px.set(xx, bx);
-       const Fx = null !== (Ux = bx.get(px[0])) && void 0 !== Ux ? Ux : [];
-       bx.set(px[0], Fx);
-       const fx = Fx.find((xx => xx.urls.length === px.length && xx.urls.every(((xx, gx) => xx === px[gx]))));
-       if (fx) return fx.built;
-       const zx = {
-         urls: [...px],
-         built: gx()
-       };
-       return Fx.push(zx), zx.built.catch((() => {
-         Fx.splice(Fx.indexOf(zx), 1)
-       })), zx.built
+       return null !== (PP = null === (JP = WP(SP.c)) || void 0 === JP ? void 0 : JP.price) && void 0 !== PP ? PP : null
+     }
+ 
+     function BP(PP, JP, RP, fP) {
+       const {
+         t: sP
+       } = (0, DP.A)(), [GP, lP] = (0, AP.useState)(!1), [wP, IP] = (0, AP.useState)(!1), gP = fP && "open" === (null === PP || void 0 === PP ? void 0 : PP[0]) ? PP[1] : null, jP = fP && "pending" === (null === PP || void 0 === PP ? void 0 : PP[0]);
+       (0, AP.useEffect)((() => {
+         if (!fP) return;
+         JP.showAddMap(!0);
+         const PP = setInterval((() => {
+           JP.showAddMap(!0)
+         }), qP);
+         return () => {
+           clearInterval(PP), JP.showAddMap(!1)
+         }
+ ... (923 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192, 253];
+ export const ids = [192];
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   39685: (xx, px, gx) => {
+   45632: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L6-L8)

```diff
-       d: () => Ix,
-       f: () => wx,
-       h: () => lx
+       c: () => pP,
+       g: () => jP,
+       j: () => yP,
+       n: () => vP,
+       q: () => zP
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L10-L39` → after: `L12-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L12-L29) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L10-L39)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(39709),
-       bx = gx(39707),
-       Fx = gx(39726),
-       fx = gx(1429),
-       zx = gx(39691),
-       kx = gx(39722),
-       sx = gx(1526);
- 
-     function ax(xx) {
-       let {
-         achievementKey: px,
-         unlockedAt: gx
-       } = xx;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     var AP = RP(433),
+       fP = RP(2951),
+       sP = RP(151),
+       SP = RP(40965),
+       GP = RP(41201),
+       lP = RP(41055),
+       wP = RP(41431);
+     class IP {
+       constructor(PP, JP) {
+         this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
+       }
+       get lengthSeconds() {
+         return this.pose.clip.lengthSeconds
+       }
+       write(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L43` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L33-L36) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L43)

```diff
-       var px;
+       PP.unfreezeWorldMatrix();
+       for (const JP of PP.getChildren()) gP(JP)
+     }
+     async function jP(PP, JP, RP, AP) {
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L45-L46` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L38-L39) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L45-L46)

```diff
-         unlock: gx,
-         onPick: Zx
+         keepTransforms: fP,
+         backFaceCulling: sP
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L48-L60` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L41-L48) · [Before (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L48-L60)

```diff
-       const {
-         t: Px
-       } = (0, fx.D)(), Ux = null === gx.achKey ? null : bx.f.getDefinition(gx.achKey);
-       if (null !== gx.achKey && !Ux) return null;
-       const Fx = null !== gx.achKey ? (0, sx.jsx)(ax, {
-         achievementKey: gx.achKey,
-         unlockedAt: gx.achUnlockedAt
-       }) : (0, sx.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Px("achievements:secretTitle"),
-         children: (0, sx.jsx)(Nx, {
-           scope: gx.achScope
-         })
+       const SP = await (0, lP.m)(JP, PP),
+         GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
+       (0, lP.q)(SP, GP, {
+         keepTransforms: fP,
+         backFaceCulling: sP,
+         onProcessedMesh: JP => {
+           PP.JGP(JP, !1), JP.isVisible = !1
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L62-L68` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L50-L51) · [Before (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L62-L68)

```diff
-       return Zx ? (0, sx.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.title) && void 0 !== px ? px : Px("achievements:secretTitle"),
-         onClick: Zx,
-         children: Fx
-       }) : Fx
+       for (const lP of SP.rootNodes) gP(lP);
+       return SP
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L71-L80` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L54-L55) · [Before (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L71-L80)

```diff
-     function Nx(xx) {
-       let {
-         scope: px
-       } = xx;
-       return (0, sx.jsx)(zx.e, {
-         scope: px,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+     function vP(PP, JP) {
+       for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L84` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L59-L61) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L84)

```diff
-       return bx.f.getKnownKeys(xx)
+       const JP = new Map;
+       for (const RP of PP.getNodes()) JP.set(RP.name, RP);
+       return JP
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L87-L128` → after: `L64-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L64-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L64-L160) · [Before (L87-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L87-L128)

```diff
-     function Ix(xx) {
-       let {
-         showcase: px,
-         compact: gx = !1,
-         showsEmptySlots: Zx = !1,
-         onPick: Ux
-       } = xx;
-       const fx = lx(px);
-       return (0, sx.jsx)("div", {
-         className: Px()("AchievementShowcaseBanner", {
-           Compact: gx
-         }),
-         children: Array.from({
-           length: Zx ? Fx.f : fx.length
-         }, ((xx, px) => {
-           const Zx = px < fx.length ? fx[px] : null,
- ... (26 more removed lines; see GitHub link above)
+     function zP(PP, JP, RP, AP) {
+       vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
+     }
+     class pP {
+       constructor(PP, JP, RP) {
+         this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
+       }
+       loadModel(PP) {
+         const {
+           modelGlb: JP,
+           texture: RP,
+           animation: AP
+         } = PP, fP = (0, lP.l)(JP, RP);
+         return fP in this.modelCache || (this.modelCache[fP] = (async () => {
+           try {
+             const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
+ ... (81 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L131` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L163) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L131)

```diff
-   54842: (xx, px, gx) => {
+   45590: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L133-L134` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L165-L167) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L133-L134)

```diff
-       PlayerProfileAchievements: () => ox,
-       default: () => nx
+       openMobLineupPreview: () => UP,
+       openMobPreview: () => MP,
+       openPetPreview: () => tP
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L136-L147` → after: `L169-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L169-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L169-L188) · [Before (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L136-L147)

```diff
-     gx(39682);
-     var Zx = gx(74),
-       Px = gx(39739),
-       Ux = gx(1429),
-       bx = gx(45094),
-       Fx = gx(45105),
-       fx = gx(45097),
-       zx = gx(1648),
-       kx = gx(45019),
-       sx = gx(45022),
-       ax = gx(39735),
-       wx = gx(1526);
+     var AP = RP(44379),
+       fP = RP(44638),
+       sP = RP(45597),
+       SP = RP(41084),
+       GP = RP(40965),
+       lP = RP(44799),
+       wP = RP(45623),
+       IP = RP(42399),
+       gP = RP(41050),
+       jP = RP(41029),
+       vP = RP(40959),
+       yP = RP(42313),
+       zP = RP(42305),
+       pP = RP(42042),
+       xP = RP(41201),
+       LP = RP(41055),
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L149-L157` → after: `L190-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L190-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L190-L232) · [Before (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L149-L157)

```diff
-     function Nx(xx) {
-       let {
-         player: px,
-         own: gx,
-         openOnKey: Zx
-       } = xx;
-       const Px = (0, ax.h)({
-         ...(0, ax.e)(px),
-         achAll: !0
+     function TP(PP, JP) {
+       const RP = function(PP) {
+         return PP.flatMap((PP => {
+           var JP;
+           let [RP, AP] = PP;
+           const fP = void 0 === AP || null === (JP = (0, nP.j)(RP, AP)) || void 0 === JP ? void 0 : JP.attachments;
+           return null !== fP && void 0 !== fP ? fP : []
+         }))
+       }(JP).map((JP => function(PP, JP) {
+         const {
+           modelGlb: RP,
+           texture: AP
+         } = JP, fP = (0, xP.e)(JP), sP = `${(0,LP.l)(RP,AP)}|${fP.keepTransforms}`;
+         let SP = DP.get(sP);
+         return SP || (SP = (0, ZP.g)(PP, RP, AP, fP).then(ZP.j, (PP => {
+           throw DP.delete(sP), PP
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L159-L164` → after: `L234-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L234-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L234-L244) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L159-L164)

```diff
-       return (0, wx.jsx)(lx, {
-         name: px.name,
-         state: Px,
-         own: gx,
-         openOnKey: Zx
-       })
+       JP.RGP = (0, HP.h)().og.engine.RGP;
+       const RP = new fP.b(JP);
+       RP.clearColor = new SP.c(0, 0, 0, 0), RP.ambientColor = new SP.Color3(1, 1, 1);
+       const wP = new sP.e("vx", Math.PI / 2, Math.PI / 2, WP, GP.Cy.Zero(), RP),
+         IP = new lP.c("light", new GP.Cy(-.1, 1, -.3), RP);
+       return IP.diffuse = new SP.Color3(1, 1, 1), IP.specular = new SP.Color3(1, 1, 1), IP.groundColor = new SP.Color3(.5, .5, .5), oP = {
+         engine: JP,
+         Rp: RP,
+         canvas: PP,
+         camera: wP
+       }, oP
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L169-L173` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L267-L276) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L169-L173)

```diff
-         name: px,
-         state: gx,
-         own: Zx = null,
-         openOnKey: Px = null
-       } = xx;
+         mobType: fP,
+         variation: sP,
+         animation: SP
+       } = PP, lP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, xP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const nP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.size) && void 0 !== JP ? JP : 1,
+         DP = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.cosmetics) && void 0 !== RP ? RP : [],
+         WP = null !== (AP = null === lP || void 0 === lP ? void 0 : lP.XT) && void 0 !== AP ? AP : null;
+       let rP = !1,
+         XP = null,
+         oP = null;
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L175-L206` → after: `L278-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L278-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L278-L343) · [Before (L175-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L175-L206)

```diff
-         t: Fx
-       } = (0, Ux.D)(), zx = (0, kx.c)(), ax = "loaded" === gx.status ? gx.response : null, Nx = (0, fx.i)(ax, Zx), {
-         snapshot: lx
-       } = Nx, Ix = {
-         claims: Nx.claims,
-         saveShowcase: Nx.saveShowcase,
-         rarities: zx,
-         friends: null
-       };
-       return (0, wx.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, wx.jsxs)("div", {
-           className: "PlayerAchievementsCabinetHeader",
-           children: [(0, wx.jsx)("span", {
-             className: "PlayerAchievementsCabinetTitle",
-             children: Fx("achievements:playerAchievements", {
- ... (16 more removed lines; see GitHub link above)
+         engine: NP,
+         Rp: cP
+       } = FP(), dP = cP.onBeforeRenderObservable.add((() => {
+         var PP;
+         null === (PP = oP) || void 0 === PP || PP.render(NP.getDeltaTime())
+       })), KP = null === WP ? null : qP(WP).catch((PP => (console.error(`Mob preview: could not load ${WP}`, PP), null)));
+       return Promise.all([kP(fP), KP, TP(FP().Rp, DP)]).then((PP => {
+         var JP, RP, AP, TP;
+         let [NP, cP, kP] = PP;
+         if (rP) return;
+         const qP = (0, HP.h)().og.aU,
+           {
+             hitBoxDimensions: dP
+           } = (0, IP.g)(fP),
+           KP = mP / Math.max(dP.height, dP.width);
+         if (XP = (0, pP.h)(fP, KP * nP, !0, !0), qP.setPosition(XP, xP, -dP.height * KP / 2 + (null !== (JP = null === lP || void 0 === lP ? void 0 : lP.lift) && void 0 !== JP ? JP : 0) * eP(), 0), qP.setRotationEulerY(XP, OP), NP.meshApi instanceof aP.e && DP.length > 0) {
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L217-L225` → after: `L348-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L348-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L348-L360) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L217-L225)

```diff
-         claim: px,
-         onClaim: gx
-       } = xx;
-       const {
-         t: Zx,
-         selectedLanguage: Px
-       } = (0, Ux.D)(), bx = Px.code, Fx = (0, qx.l)(px.keys.join()), fx = px.keys.length, zx = fx > 0, kx = (0, vx.M)(Zx, bx, px.xp);
-       let sx = null;
-       if (px.inGames > 0) {
+         mobType: JP,
+         variation: RP,
+         metaInfo: AP,
+         tamed: fP
+       } = PP, sP = !1, SP = null, GP = 0;
+       const lP = (0, HP.h)(),
+         wP = lP.og.aU,
+         IP = PP => {
+           GP += XP * (PP / 1e3) % (2 * Math.PI), wP.setRotationEulerY(SP, GP)
+         };
+       return kP(JP).then((PP => {
+         if (sP) return;
+         SP = (0, pP.h)(JP, rP, !0, !0), wP.setPosition(SP, 0, -rP, 0), PP.meshApi.updateVariation(SP, JP, RP);
```

#### 20. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L227` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L362-L365) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L227)

```diff
-           count: px.inGames.toLocaleString(bx)
+           wool: "Sheared" !== AP,
+           saddle: "Saddled" === AP,
+           antlers: "Antlers" === AP,
+           collar: fP
```

#### 21. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L229-L232` → after: `L367-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L367-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L367-L447) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L229-L232)

```diff
-         sx = null === px.inGameScope ? Zx(zx ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", xx) : Zx(zx ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...xx,
-           game: (0, vx.r)(Zx, px.inGameScope)
-         })
+         for (const [JP, RP] of Object.entries(GP)) wP.hasGroup(SP, JP) && PP.meshApi.setMeshGroupVisibility(SP, JP, RP);
+         wP.set(SP, "aOpacity", 1), lP.on("renderTickBegin", IP)
+       })).catch((PP => {
+         console.error(`Pet preview: could not load ${JP}`, PP)
+       })), () => {
+         sP = !0, lP.off("renderTickBegin", IP), null !== SP && wP.delete(SP)
+       }
+     }
+     class QP {
+       constructor(PP, JP) {
+         this.place = JP, this.remove = null;
+         const {
+           engine: RP,
+           Rp: AP,
+           canvas: fP
+         } = FP();
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L256-L278` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L452) · [Before (L256-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L256-L278)

```diff
-       let {
-         player: px,
-         isOwnProfile: gx
-       } = xx;
-       const Zx = (0, ax.h)((0, ax.e)(px));
-       return (0, wx.jsx)(ox, {
-         state: Zx,
-         isOwnProfile: gx,
-         onClaim: Fx.e,
-         onSeeAll: xx => {
-           ! function(xx, px) {
-             let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             zx.NotificationProvider.showCustomPopup({
-               body: (0, wx.jsx)(Nx, {
-                 player: xx,
-                 own: px,
- ... (7 more removed lines; see GitHub link above)
+       return new QP(PP, dP)
```

#### 23. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L282-L314` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L456) · [Before (L282-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L282-L314)

```diff
-       var px;
-       let {
-         state: gx,
-         isOwnProfile: Zx,
-         onClaim: Px,
-         onSeeAll: bx
-       } = xx;
-       const {
-         t: Fx
-       } = (0, Ux.D)(), fx = "loaded" === gx.status ? gx.response.achView : void 0;
-       if (null === fx || fx && !(0, dx.n)(fx, Zx)) return null;
-       const zx = "loaded" === gx.status && Zx ? gx.response.achOwnClaimable : null;
-       return (0, wx.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, wx.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
- ... (17 more removed lines; see GitHub link above)
+       return new CP(PP)
```

#### 24. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L318-L393` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L460) · [Before (L318-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L318-L393)

```diff
-       var px;
-       let {
-         view: gx,
-         isOwnProfile: Fx,
-         claim: fx,
-         onClaim: zx,
-         onSeeAll: kx
-       } = xx;
-       const {
-         t: sx,
-         selectedLanguage: ax
-       } = (0, Ux.D)(), [Nx, lx] = (0, Zx.useState)(!1), Yx = (0, cx.h)(gx.achShowcase), qx = (0, dx.j)(gx), nx = (0, dx.g)(qx.length), ox = (0, dx.c)(gx);
-       return (0, wx.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [Px.d && (0, wx.jsx)(bx.b, {
-           level: (0, Px.l)(null !== (px = gx.achXp) && void 0 !== px ? px : 0),
- ... (60 more removed lines; see GitHub link above)
+       return new QP(PP, BP)
```

#### 25. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L396` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L463) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L396)

```diff
-   39737: (xx, px, gx) => {
+   42845: (PP, JP, RP) => {
```

#### 26. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L398-L403` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L465) · [Before (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L398-L403)

```diff
-       c: () => ax,
-       d: () => fx,
-       g: () => sx,
-       j: () => zx,
-       l: () => bx,
-       n: () => Fx
+       b: () => jP
```

#### 27. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L405-L407` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L467-L471) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L405-L407)

```diff
-     var Zx = gx(39707),
-       Px = gx(39699),
-       Ux = gx(39709);
+     var AP = RP(41101),
+       fP = RP(41215),
+       sP = RP(41199),
+       SP = RP(41113),
+       GP = RP(41104);
```

#### 28. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L410` → after: `L474-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L474-L484) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L410)

```diff
-       return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
+       return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 29. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L414-L415` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L488-L491) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L414-L415)

```diff
-       var gx;
-       return px || (null !== (gx = xx.achXp) && void 0 !== gx ? gx : 0) > 0 || bx(xx)
+       let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
+       for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
+       const AP = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,GP.C)(PP,"int","boneIdx",(0,GP.Ib)(PP,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,GP.C)(PP,"vec3","bone",RP)}\n\t\t\t\t${(0,GP.C)(PP,"vec2","pivot",(0,GP.q)(PP,"vec2","0.0",`${(0,GP.Yb)(PP,"position")}.z`))}\n\t\t\t\t${(0,GP.db)(PP)?`posit … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L419-L434` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L495) · [Before (L419-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L419-L434)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.f;
-       const gx = [],
-         bx = [];
-       let Fx = 0;
-       for (const Zx of xx) {
-         const xx = px.getDefinition(Zx);
-         xx && (px.isClaimableIn(Zx, []) ? (gx.push(Zx), Fx += (0, Px.db)(xx)) : bx.push((0, Ux.j)(Zx).scope))
-       }
-       if (0 === gx.length && 0 === bx.length) return null;
-       const fx = new Set(bx);
-       return {
-         keys: gx,
-         xp: Fx,
-         inGames: bx.length,
-         inGameScope: 1 === fx.size ? [...fx][0] : null
-       }
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 31. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L437-L438` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L633-L634) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L437-L438)

```diff
-     function zx(xx) {
-       return xx.achSets.filter((xx => xx.achScope !== Px.hb && xx.achUnlocked > 0)).sort(((xx, px) => px.achUnlocked - xx.achUnlocked || px.achUnlocked / px.achTotal - xx.achUnlocked / xx.achTotal))
+     function SP() {
+       return sP
```

#### 32. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L443` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L638) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L443)

```diff
-       return xx > kx + 1 ? kx : xx
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
```

#### 33. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L446-L447` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L641-L642) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L446-L447)

```diff
-     function ax(xx) {
-       return xx.achRecent.filter((px => null === px.achKey || !xx.achShowcase.includes(px.achKey)))
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 34. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L450` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L645) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L450)

```diff
-   11229: (xx, px, gx) => {
+   45647: (PP, JP, RP) => {
```

#### 35. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L455-L457` → after: `L651-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L651-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L651-L782) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L455-L457)

```diff
-     var Zx = gx(24),
-       Px = gx(1626),
-       Ux = gx(110);
+     var AP = RP(44819),
+       fP = RP(45650),
+       sP = RP(45692),
+       SP = RP(45655),
+       GP = RP(41761),
+       lP = RP(41763),
+       wP = RP(41769),
+       IP = RP(41773),
+       gP = RP(41183),
+       jP = RP(41137),
+       vP = RP(41139),
+       yP = RP(45657),
+       zP = RP(41113),
+       pP = RP(41131),
+       xP = RP(41104);
+ 
+ ... (116 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L459-L477` → after: `L784-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L784-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L784-L871) · [Before (L459-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L459-L477)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
- ... (3 more removed lines; see GitHub link above)
+       Mesh: rP.d,
+       TransformNode: NP.c,
+       Ig: WP.e,
+       VertexBuffer: WP.f,
+       BoundingInfo: mP.c,
+       Cy: OP.Cy,
+       ArenaBuffer: kP,
+       SubMesh: oP.d,
+       VertexData: XP.b,
+       MirroredGeometry: FP.d,
+       meshFromArrays: FP.f,
+       plainMeshFromArrays: FP.j
+     };
+     (0, cP.g)(qP);
+     var eP = RP(41237);
+     class dP extends(HP(IP.g)) {
+ ... (72 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L479-L482` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L873-L874) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L479-L482)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       write: (PP, JP, RP) => {
+         (0, BP.Q)(PP.mirror, JP, RP)
```

#### 38. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L484-L487` → after: `L876-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L876-L879) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L484-L487)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       addFeature: (PP, JP, RP) => {
+         const AP = tP.get(JP.feature);
+         if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
+         new AP(PP.mirror, JP.state, ...RP)
```

#### 39. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L489-L492` → after: `L881-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L881-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L881-L919) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L489-L492)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       texture: (PP, JP, RP) => {
+         let {
+           url: AP,
+           noMipmap: fP,
+           invertY: sP,
+           samplingMode: GP,
+           data: lP,
+           sets: wP
+         } = RP;
+         if (!lP) {
+           const RP = new SP.d(AP, JP, fP, sP, GP, null, ((PP, JP) => {
+             (0, vP.M)(AP, (0, vP.W)(PP, JP))
+           }));
+           return Object.assign(RP, wP), void(0, vP.C)(PP, RP)
+         }
+         const IP = {},
+ ... (23 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L494-L497` → after: `L921-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L921-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L921-L933) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L494-L497)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       cube: (PP, JP, RP) => {
+         let {
+           rootUrl: AP,
+           files: sP,
+           noMipmap: GP,
+           luminance: lP
+         } = RP;
+         const {
+           samplingMode: wP
+         } = PP.sampler, IP = wP === (0, vP.r)(GP) ? null : () => {
+           (0, BP.H)(gP, wP)
+         }, gP = new fP.c(AP, JP, null, GP, sP, IP, null, (0, vP.q)(lP));
+         gP.coordinatesMode = SP.d.SKYBOX_MODE, (0, vP.C)(PP, gP)
```

#### 41. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L499-L502` → after: `L935-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L935-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L935-L950) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L499-L502)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       canvas: (PP, JP, RP) => {
+         let {
+           width: AP,
+           height: fP,
+           mipmaps: GP,
+           samplingMode: lP,
+           hasAlpha: wP = !1,
+           wrap: IP = SP.d.CLAMP_ADDRESSMODE
+         } = RP;
+         const gP = new sP.d(JP, {
+           width: AP,
+           height: fP
+         }, PP, GP, lP);
+         gP.hasAlpha = wP, gP.wrapU = IP, gP.wrapV = IP;
+         const jP = (0, BP.z)(gP);
+         return (0, BP.A)(jP, gP), jP
```

#### 42. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L504-L511` → after: `L952-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L952-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L952-L971) · [Before (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L504-L511)

```diff
-     };
- 
-     function Fx() {
-       return (0, Ux.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const fx = new class {
-       constructor(xx) {
-         this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+     })
+   },
+   45689: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => IP,
+       f: () => gP,
+       j: () => jP
+     });
+     var AP = RP(45675),
+       fP = RP(44616),
+       sP = RP(44857),
+       SP = RP(44972),
+       GP = RP(45680),
+       lP = RP(44969),
+       wP = RP(41282);
+     class IP extends SP.c {
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L513` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L973) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L513)

```diff
-       play(xx, px) {
+       link(PP) {
```

#### 44. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L515-L528` → after: `L975-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L975-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L975-L1098) · [Before (L515-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L515-L528)

```diff
-         if (!this.deps.enabled()) return;
-         const Zx = bx[xx],
-           Px = null !== px && void 0 !== px ? px : Zx.pattern;
-         if (null === Px) return void console.warn("No vibration pattern for", xx);
-         const Ux = this.deps.now();
-         Ux - this.lastAnyAt < 40 && Zx.priority < this.playingPriority || Ux - (null !== (gx = this.lastAt.get(xx)) && void 0 !== gx ? gx : -1 / 0) < Zx.minGapMs || Ux < this.playingUntil && Zx.priority < this.playingPriority || (this.lastAt.set(xx, Ux), this.lastAnyAt = Ux, this … [truncated]
-       }
-     }({
-       vibrate: xx => {
-         navigator.vibrate([...xx])
-       },
-       now: () => performance.now(),
-       enabled: () => Fx() && Zx.e.get("isTouchScreen") && Zx.e.get("clientEscMenuOptions").vibration && !(0, Px.d)()
-     })
+         (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
+       }
+       relink() {
+         this.release();
+         const PP = [];
+         for (const fP of Object.values(this._vertexBuffers))
+           if (!fP.getIsInstanced()) {
+             const {
+               byteOffset: JP,
+               byteStride: RP,
+               type: AP,
+               normalized: sP
+             } = fP;
+             PP.push({
+               kind: fP.getKind(),
+               data: fP.getData(),
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L530` → after: `L1100-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1100-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L1100-L1124) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L530)

```diff
-   37048: (xx, px, gx) => {
+   45669: (PP, JP, RP) => {
+     function AP(PP, JP, RP) {
+       const AP = JP * JP * 4,
+         fP = PP[0].layers,
+         sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
+         SP = new Uint8Array(sP * AP);
+       PP.forEach(((JP, RP) => {
+         const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
+         SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
+       }));
+       const GP = Math.max(1, Math.min(sP, RP || sP));
+       if (GP === sP) return [{
+         pixels: SP,
+         layers: sP
+       }];
+       const lP = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L532` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L1126-L1127) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L532)

```diff
-       b: () => Zx
+       e: () => AP,
+       g: () => sP
```

#### 47. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L534` → after: `L1129-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1129-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/192.js#L1129-L1146) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/192.js#L534)

```diff
-     const Zx = 10
+     const fP = new WeakMap;
+ 
+     function sP(PP, JP, RP) {
+       var AP, sP;
+       const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
+       fP.set(PP, SP);
+       const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
+       SP.set(JP[0], GP);
+       const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
+       if (lP) return lP.built;
+       const wP = {
+         urls: [...JP],
+         built: RP()
+       };
+       return GP.push(wP), wP.built.catch((() => {
+         GP.splice(GP.indexOf(wP), 1)
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [193, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   42813: (xx, px, gx) => {
+   39909: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L6-L7)

```diff
-       c: () => Ux,
-       f: () => bx
+       e: () => pP,
+       g: () => vP,
+       h: () => zP
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L9-L10` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L10-L18) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L9-L10)

```diff
-     var Zx = gx(32);
-     let Px = !1;
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(39937),
+       lP = RP(1442),
+       wP = RP(39917),
+       IP = RP(39930),
+       gP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L12-L13` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L20-L39) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L12-L13)

```diff
-     function Ux() {
-       return Px
+     function jP(PP) {
+       let {
+         achievementKey: JP,
+         unlockedAt: RP
+       } = PP;
+       const {
+         t: AP,
+         selectedLanguage: fP
+       } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
+       if (!GP || !jP) return null;
+       const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
+       return (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: vP,
+         children: (0, gP.jsx)(wP.b, {
+           scope: GP.scope,
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L17-L55` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L43-L68) · [Before (L17-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L17-L55)

```diff
-       Px !== xx && (Px = xx, Zx.m.Ak("replayViewer|videoExportChanged"))
-     }
-   },
-   39762: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => kx,
-       g: () => Fx,
-       h: () => zx,
-       i: () => fx,
-       j: () => dx
-     });
-     var Zx = gx(766),
-       Px = gx(2176),
-       Ux = gx(6830);
-     class bx {
-       constructor(xx, px) {
- ... (23 more removed lines; see GitHub link above)
+       var JP;
+       let {
+         unlock: RP,
+         onPick: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
+       if (null !== RP.achKey && !sP) return null;
+       const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
+         achievementKey: RP.achKey,
+         unlockedAt: RP.achUnlockedAt
+       }) : (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: fP("achievements:secretTitle"),
+         children: (0, gP.jsx)(yP, {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L93` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L72-L80) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L93)

```diff
-       return "js" === xx ? kx.jsClient : kx.wasmClient
+       let {
+         scope: JP
+       } = PP;
+       return (0, gP.jsx)(wP.b, {
+         scope: JP,
+         id: "",
+         locked: !1,
+         hidden: !0
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L95-L98` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L82-L84) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L95-L98)

```diff
-     class vx {
-       constructor() {
-         this.steps = new bx(Fx, sx), this.events = new bx(wx.length, sx), this.frames = new bx(Nx.length, sx), this.cameraSets = new bx(Ux.f, 256), this.changes = new bx(Ix.length, 256)
-       }
+ 
+     function zP(PP) {
+       return SP.g.getKnownKeys(PP)
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L100-L196` → after: `L86-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L86-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L86-L128) · [Before (L100-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L100-L196)

```diff
-     const dx = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(wx.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(xx, px) {
-         this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(cx(xx)) : px && this.allocate()
-       }
-       lockGained() {
-         this.allocate(), this.change(kx.lockGained)
-       }
-       allocate() {
-         null === this.rings && (this.rings = new vx, null !== this.startedClient && this.changeAt(this.startedAtMs, cx(this.startedClient), 1))
-       }
- ... (81 more removed lines; see GitHub link above)
+ 
+     function pP(PP) {
+       let {
+         showcase: JP,
+         compact: RP = !1,
+         showsEmptySlots: AP = !1,
+         onPick: sP
+       } = PP;
+       const lP = zP(JP);
+       return (0, gP.jsx)("div", {
+         className: fP()("AchievementShowcaseBanner", {
+           Compact: RP
+         }),
+         children: Array.from({
+           length: AP ? GP.d : lP.length
+         }, ((PP, JP) => {
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L199` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L131) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L199)

```diff
-   39758: (xx, px, gx) => {
+   55571: (PP, JP, RP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L201-L205` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L133-L134) · [Before (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L201-L205)

```diff
-       LOOK_DEBUG_HEADER: () => kx,
-       endLookDebugTake: () => cx,
-       noteLookDroppedCopy: () => vx,
-       saveLookCapture: () => dx,
-       startLookDebug: () => Ix
+       PlayerProfileAchievements: () => hP,
+       default: () => TP
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L207-L213` → after: `L136-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L136-L147) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L207-L213)

```diff
-     var Zx = gx(6830),
-       Px = gx(4468),
-       Ux = gx(2355);
-     const bx = new Map(Object.entries(Zx.l).map((xx => {
-       let [px, gx] = xx;
-       return [gx, px]
-     })));
+     RP(39906);
+     var AP = RP(71),
+       fP = RP(39953),
+       sP = RP(1442),
+       SP = RP(45547),
+       GP = RP(45555),
+       lP = RP(45553),
+       wP = RP(1658),
+       IP = RP(45476),
+       gP = RP(45480),
+       jP = RP(39941),
+       vP = RP(1536);
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L216-L220` → after: `L150-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L150-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L150-L164) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L216-L220)

```diff
-       return (0, Ux.E)(xx).toFixed(1)
-     }
- 
-     function fx(xx, px) {
-       return `camera set by ${bx.get(xx[px+1])}: heading ${`${Fx(xx[px+2])} -> ${Fx(xx[px+4])}`} deg, pitch ${`${Fx(xx[px+3])} -> ${Fx(xx[px+5])}`} deg, at ${xx[px].toFixed(1)} ms`
+       let {
+         player: JP,
+         own: RP,
+         openOnKey: AP
+       } = PP;
+       const fP = (0, jP.f)({
+         ...(0, jP.b)(JP),
+         achAll: !0
+       });
+       return (0, vP.jsx)(zP, {
+         name: JP.name,
+         state: fP,
+         own: RP,
+         openOnKey: AP
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L226` → after: `L168-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L168-L206) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L226)

```diff
-       return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
+       let {
+         name: JP,
+         state: RP,
+         own: AP = null,
+         openOnKey: fP = null
+       } = PP;
+       const {
+         t: GP
+       } = (0, sP.A)(), wP = (0, IP.c)(), jP = "loaded" === RP.status ? RP.response : null, yP = (0, lP.h)(jP, AP), {
+         snapshot: zP
+       } = yP, pP = {
+         claims: yP.claims,
+         saveShowcase: yP.saveShowcase,
+         rarities: wP,
+         friends: null
+       };
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L230-L369` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L216-L232) · [Before (L230-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L230-L369)

```diff
-       return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
-     }
-     class wx {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.rV = 0, this.pastLimit = 0, this.lockSkips = 0, this.CI = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rV > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
- ... (124 more removed lines; see GitHub link above)
+       let {
+         claim: JP,
+         onClaim: RP
+       } = PP;
+       const {
+         t: AP,
+         selectedLanguage: fP
+       } = (0, sP.A)(), SP = fP.code, GP = (0, nP.m)(JP.keys.join()), lP = JP.keys.length, wP = lP > 0, IP = (0, LP.P)(AP, SP, JP.xp);
+       let gP = null;
+       if (JP.inGames > 0) {
+         const PP = {
+           count: JP.inGames.toLocaleString(SP)
+         };
+         gP = null === JP.inGameScope ? AP(wP ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", PP) : AP(wP ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...PP,
+           game: (0, LP.A)(AP, JP.inGameScope)
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L375-L376` → after: `L256-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L256-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L256-L278) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L375-L376)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return lx ??= new Nx, lx.start(xx, px), lx.record
+       let {
+         player: JP,
+         isOwnProfile: RP
+       } = PP;
+       const AP = (0, jP.f)((0, jP.b)(JP));
+       return (0, vP.jsx)(hP, {
+         state: AP,
+         isOwnProfile: RP,
+         onClaim: GP.e,
+         onSeeAll: PP => {
+           ! function(PP, JP) {
+             let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             wP.NotificationProvider.showCustomPopup({
+               body: (0, vP.jsx)(yP, {
+                 player: PP,
+                 own: JP,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L379` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L281) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L379)

```diff
-     function cx() {
+     function hP(PP) {
```

#### 18. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L381` → after: `L283-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L283-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L283-L314) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L381)

```diff
-       null === (xx = lx) || void 0 === xx || xx.endTake()
+       let {
+         state: RP,
+         isOwnProfile: AP,
+         onClaim: fP,
+         onSeeAll: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, sP.A)(), lP = "loaded" === RP.status ? RP.response.achView : void 0;
+       if (null === lP || lP && !(0, HP.l)(lP, AP)) return null;
+       const wP = "loaded" === RP.status && AP ? RP.response.achOwnClaimable : null;
+       return (0, vP.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, vP.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+           children: GP("achievements:tab")
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L384-L388` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L317) · [Before (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L384-L388)

```diff
-     function vx() {
-       var xx;
-       null === (xx = lx) || void 0 === xx || xx.droppedCopy()
-     }
-     async function dx(xx) {
+     function aP(PP) {
```

#### 20. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L390` → after: `L319-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L319-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L319-L325) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L390)

```diff
-       null === (px = lx) || void 0 === px || px.takeRecords();
+       let {
+         view: RP,
+         isOwnProfile: GP,
+         claim: lP,
+         onClaim: wP,
+         onSeeAll: IP
+       } = PP;
```

#### 21. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L392-L418` → after: `L327-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L327-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L327-L366) · [Before (L392-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L392-L418)

```diff
-         clientHintsRead: Zx,
-         debugDeviceLines: Px
-       } = await gx.e(38).then((() => gx(36694)));
-       await Zx, zx.j.save({
-         ...xx,
-         device: Px()
-       })
-     }
-   },
-   42780: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx
-     });
-     var Zx = gx(32),
-       Px = gx(1540),
-       Ux = gx(3085);
- ... (11 more removed lines; see GitHub link above)
+         t: gP,
+         selectedLanguage: jP
+       } = (0, sP.A)(), [yP, zP] = (0, AP.useState)(!1), ZP = (0, xP.h)(RP.achShowcase), nP = (0, HP.h)(RP), TP = (0, HP.f)(nP.length), hP = (0, HP.c)(RP);
+       return (0, vP.jsxs)("div", {
+         className: "PlayerProfileAchievementsBody",
+         children: [fP.d && (0, vP.jsx)(SP.d, {
+           level: (0, fP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0),
+           totalXp: GP ? RP.achXp : void 0
+         }), lP && (0, vP.jsx)(DP, {
+           claim: lP,
+           onClaim: wP
+         }), (ZP.length > 0 || GP) && (0, vP.jsxs)("div", {
+           className: "PlayerProfileAchievementsPennant",
+           children: [(0, vP.jsx)(xP.e, {
+             showcase: ZP,
+             showsEmptySlots: GP,
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L420-L421` → after: `L368-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L368-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L368-L389) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L420-L421)

```diff
-           onReconnected: px => {
-             xx.onReconnected(px)
+           children: yP ? gP("achievements:showLess") : gP("achievements:moreGames", {
+             count: (nP.length - TP).toLocaleString(jP.code)
+           })
+         }), hP.length > 0 && (0, vP.jsxs)("div", {
+           className: "PlayerProfileAchievementsRecent",
+           children: [(0, vP.jsx)("span", {
+             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
+             children: gP("achievements:latest")
+           }), hP.map(((PP, JP) => {
+             var RP;
+             return (0, vP.jsx)(xP.g, {
+               unlock: PP,
+               onPick: () => {
+                 IP(PP.achKey)
+               }
+             }, null !== (RP = PP.achKey) && void 0 !== RP ? RP : `secret${JP}`)
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L423-L546` → after: `L391-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L391-L393) · [Before (L423-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L423-L546)

```diff
-           onGaveUp: px => {
-             !this.ended && xx.isLive() && xx.onGaveUp(this.sessionBased, px)
-           }
-         })
-       }
-       onInitialInfo(xx, px) {
-         this.graceMs = xx, this.sessionBased = px
-       }
-       canHoldSeat() {
-         return this.graceMs > 0 && !this.ended
-       }
-       isResuming() {
-         return "connected" !== this.controller.phase
-       }
-       onConnectionLost(xx) {
-         this.ended || this.controller.onConnectionLost(xx, this.graceMs)
- ... (108 more removed lines; see GitHub link above)
+           children: gP("achievements:seeAll")
+         })]
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L549` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L396) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L549)

```diff
-   42793: (xx, px, gx) => {
+   39945: (PP, JP, RP) => {
```

#### 25. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L552` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L399-L403) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L552)

```diff
-       g: () => kx
+       e: () => lP,
+       f: () => gP,
+       h: () => wP,
+       k: () => SP,
+       l: () => GP
```

#### 26. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L554-L559` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L405-L407) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L554-L559)

```diff
-     var Zx = gx(909),
-       Px = gx(2280),
-       Ux = gx(1455),
-       bx = gx(11321);
-     const Fx = [250, 500, 1e3, 2e3, 1250],
-       fx = 406;
+     var AP = RP(39921),
+       fP = RP(4067),
+       sP = RP(4063);
```

#### 27. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L562-L580` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L410) · [Before (L562-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L562-L580)

```diff
-       if ("object" !== typeof xx || null === xx) return !1;
-       const {
-         code: px,
-         message: gx
-       } = xx, Px = Zx.d.duplicateLobbyNameError;
-       return (px === Px.code || px === fx) && (gx === Px.text || gx === Px.text + Zx.l)
-     }
-     async function kx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.d;
-       for (let Px = 0;; Px++) {
-         let bx;
-         (0, Ux.o)(px);
-         try {
-           return await xx()
-         } catch (Zx) {
-           if (bx = Fx[Px], void 0 === bx || !zx(Zx)) throw Zx
- ... (3 more removed lines; see GitHub link above)
+       return PP.achRecent.length > 0 || PP.achSets.some((PP => PP.achUnlocked > 0))
```

#### 28. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L584-L587` → after: `L413-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L413-L415) · [Before (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L584-L587)

```diff
-     function ax(xx) {
-       if (zx(xx)) return !0;
-       const px = (0, bx.h)(xx);
-       return "number" === typeof px && sx.has(px)
+     function GP(PP, JP) {
+       var RP;
+       return JP || (null !== (RP = PP.achXp) && void 0 !== RP ? RP : 0) > 0 || SP(PP)
```

#### 29. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L598-L603` → after: `L419-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L419-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L419-L433) · [Before (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L598-L603)

```diff
-       if (!xx.startsWith("{")) return xx;
-       let px;
-       try {
-         px = JSON.parse(xx)
-       } catch {
-         return xx
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.g;
+       const RP = [],
+         SP = [];
+       let GP = 0;
+       for (const AP of PP) {
+         const PP = JP.getDefinition(AP);
+         PP && (JP.isClaimableIn(AP, []) ? (RP.push(AP), GP += (0, fP.hb)(PP)) : SP.push((0, sP.i)(AP).scope))
+       }
+       if (0 === RP.length && 0 === SP.length) return null;
+       const lP = new Set(SP);
+       return {
+         keys: RP,
+         xp: GP,
+         inGames: SP.length,
+         inGameScope: 1 === lP.size ? [...lP][0] : null
```

#### 30. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L617` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L438) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L617)

```diff
-       return (0, Ux.z)(bx.g.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
+       return PP.achSets.filter((PP => PP.achScope !== fP.nb && PP.achUnlocked > 0)).sort(((PP, JP) => JP.achUnlocked - PP.achUnlocked || JP.achUnlocked / JP.achTotal - PP.achUnlocked / PP.achTotal))
```

#### 31. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L621-L622` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L443) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L621-L622)

```diff
-       const px = Px(xx);
-       return "string" === typeof px ? px : Fx(px)
+       return PP > IP + 1 ? IP : PP
```

#### 32. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L626-L632` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L447) · [Before (L626-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L626-L632)

```diff
-       const px = Px(xx);
-       return "string" === typeof px ? px : Fx({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Fx(px)
-         }
-       })
+       return PP.achRecent.filter((JP => null === JP.achKey || !PP.achShowcase.includes(JP.achKey)))
```

#### 33. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L635` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L450) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L635)

```diff
-   39935: (xx, px, gx) => {
+   11235: (PP, JP, RP) => {
```

#### 34. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L637-L640` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L452-L453) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L637-L640)

```diff
-       d: () => ax,
-       f: () => kx,
-       i: () => wx,
-       j: () => sx
+       e: () => GP,
+       h: () => lP
```

#### 35. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L642-L645` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L455-L457) · [Before (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L642-L645)

```diff
-     var Zx = gx(488),
-       Px = gx(1056),
-       Ux = gx(1064),
-       bx = gx(47);
+     var AP = RP(16),
+       fP = RP(1637),
+       sP = RP(115);
```

#### 36. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L647-L649` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L459-L462) · [Before (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L647-L649)

```diff
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
```

#### 37. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L651-L715` → after: `L464-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L464-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L464-L504) · [Before (L651-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L651-L715)

```diff
-       fx = "playSessionGameNameWithVariation",
-       zx = "wasMatchmakePlayer";
- 
-     function kx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
-       (0, Ux.h)(xx, Fx)
-     }
- 
-     function sx() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).setItem(zx, !0)
-     }
- 
-     function ax() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
-       return (0, Ux.c)(xx, Fx)
-     }
- ... (49 more removed lines; see GitHub link above)
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+         pattern: null,
+         priority: 3,
+         minGapMs: 0
+       },
+       death: {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L718-L719` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L507) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L718-L719)

```diff
-       var xx, px;
-       return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (px = navigator.language) && void 0 !== px ? px : "none"], "En-GB"]
+       return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
```

#### 39. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L721-L773` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L509-L511) · [Before (L721-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L721-L773)

```diff
- 
-     function ox(xx, px, gx, ox, Lx) {
-       const Tx = (0, Zx.l)(px) ? (0, Zx.r)(px) : null,
-         Cx = xx.isLoggedIn() && void 0 !== (0, Px.d)(Ux.o, Nx.siteUsed) ? (0, Yx.f)() : null,
-         {
-           review: Hx
-         } = (0, hx.c)(),
-         Bx = {
-           cookies: (0, lx.getAllCookiesForGameNameWithVariation)(px),
-           isMobile: (0, wx.isMobile)(),
-           isUsingCustomGameTexturePack: null !== Tx && Lx(Tx),
-           generalCookies: {
-             joinDiscord: !!vx.e.getItem("DiscordPressed"),
-             newGo: ax.b,
-             ...xx.getMetricsCookies(),
-             trafficCode: ox,
- ... (37 more removed lines; see GitHub link above)
+     const lP = new class {
+       constructor(PP) {
+         this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 40. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L775` → after: `L513-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L513-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L513-L528) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L775)

```diff
-     }
+       play(PP, JP) {
+         var RP;
+         if (!this.deps.enabled()) return;
+         const AP = SP[PP],
+           fP = null !== JP && void 0 !== JP ? JP : AP.pattern;
+         if (null === fP) return void console.warn("No vibration pattern for", PP);
+         const sP = this.deps.now();
+         sP - this.lastAnyAt < 40 && AP.priority < this.playingPriority || sP - (null !== (RP = this.lastAt.get(PP)) && void 0 !== RP ? RP : -1 / 0) < AP.minGapMs || sP < this.playingUntil && AP.priority < this.playingPriority || (this.lastAt.set(PP, sP), this.lastAnyAt = sP, this … [truncated]
+       }
+     }({
+       vibrate: PP => {
+         navigator.vibrate([...PP])
+       },
+       now: () => performance.now(),
+       enabled: () => GP() && AP.e.get("isTouchScreen") && AP.e.get("clientEscMenuOptions").vibration && !(0, fP.d)()
+     })
```

#### 41. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L777` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L530) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L777)

```diff
-   42809: (xx, px, gx) => {
+   37218: (PP, JP, RP) => {
```

#### 42. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L779-L780` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L532) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L779-L780)

```diff
-       c: () => wx,
-       g: () => ax
+       e: () => AP
```

#### 43. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L782-L818` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/193.js#L534) · [Before (L782-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/193.js#L782-L818)

```diff
-     const Zx = "ue:",
-       Px = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       Ux = "[A-Za-z0-9]{1,24}",
-       bx = 15,
-       Fx = new RegExp(`^${Ux}$`);
-     new RegExp(`^${Zx}(${[...Px,"other"].join("|")}):(?:n|k(${Ux})|b(0|[1-9][0-9]?)):([01])([01])$`);
- 
-     function fx(xx, px, gx, Ux, fx) {
-       const zx = "string" === typeof xx && Px.includes(xx) ? xx : "other";
-       let kx = "n";
-       return "string" === typeof px ? kx = Fx.test(px) ? `k${px}` : "n" : "number" === typeof gx && Number.isInteger(gx) && gx >= 0 && gx <= bx && (kx = `b${gx}`), `${Zx}${zx}:${kx}:${Ux?1:0}${fx?1:0}`
-     }
-     var zx = gx(2064),
-       kx = gx(2166);
-     let sx = null;
- 
- ... (21 more removed lines; see GitHub link above)
+     const AP = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4-L7)

```diff
-   42828: (xx, px, gx) => {
-     function Zx(xx) {
-       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
-     }
+   43148: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L16-L17` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L9-L14) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L16-L17)

```diff
-     var Zx = gx(32),
-       Px = gx(2431);
+     var AP = RP(23);
+     let fP = !1;
+ 
+     function sP() {
+       return fP
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L20-L33` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L17) · [Before (L20-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L20-L33)

```diff
-       let {
-         taskId: px,
-         progress: gx
-       } = xx;
-       const Zx = Px.d.get("_tasks");
-       null !== Zx && void 0 !== Zx && Zx[px] && Px.d.apply({
-         _tasks: {
-           ...Zx,
-           [px]: {
-             ...Zx[px],
-             progress: gx
-           }
-         }
-       })
+       fP !== PP && (fP = PP, AP.m.lg("replayViewer|videoExportChanged"))
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L39` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L20) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L39)

```diff
-   42710: (xx, px, gx) => {
+   39974: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L41-L43` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L22-L26) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L41-L43)

```diff
-       b: () => Ug,
-       c: () => Zg,
-       g: () => Pg
+       e: () => IP,
+       f: () => GP,
+       g: () => wP,
+       h: () => lP,
+       i: () => HP
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L45-L461` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L28-L30) · [Before (L45-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L45-L461)

```diff
-     var Zx = gx(2994),
-       Px = gx(739),
-       Ux = gx(909),
-       bx = gx(766),
-       Fx = gx(47),
-       fx = gx(3009),
-       zx = gx(3107),
-       kx = gx(3073),
-       sx = gx(462);
-     const ax = new WeakMap;
-     class wx {
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
-           Wax: !0
-         };
-         this.callbacks = px, this.options = gx, this.qUx = void 0, this.sessionId = void 0, this.lT = [], this.tax = !1, this.DN = !1, this.Oax = void 0, this.aT = 0, this.tV = 0, this.Vax = (xx, px) => {
- ... (401 more removed lines; see GitHub link above)
+     var AP = RP(770),
+       fP = RP(2179),
+       sP = RP(6854);
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L464-L542` → after: `L33-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L33-L49) · [Before (L464-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L464-L542)

```diff
-         this.Va = xx, this.setUpQueuedEntity = px
-       }
-       register(xx) {
-         const px = this.Va,
-           gx = (0, fx.c)();
-         xx.RI(zx.td, (xx => {
-           let {
-             eId: gx,
-             settings: Zx
-           } = xx;
-           (0, Sx.e)(gx);
-           for (const px in Zx)(0, Sx.b)(gx, px, Zx[px]);
-           if ("canSee" in Zx && px.ZH.KZx(gx, "hidingMeshManager")) {
-             const xx = px.ZH.getState(gx, "hidingMeshManager");
-             xx.canSee = (0, ux.d)("canSee", Zx.canSee), xx._forceUpdate = !0
-           }
- ... (63 more removed lines; see GitHub link above)
+         this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
+       }
+       push(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = this.data,
+           AP = this.next * this.width;
+         for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
+         const RP = [],
+           AP = (this.next - this.size + this.capacity) % this.capacity;
+         for (let fP = 0; fP < this.size; fP++) {
+           const sP = (AP + fP) % this.capacity * this.width;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L544-L667` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L51) · [Before (L544-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L544-L667)

```diff
-         xx.RI(zx.Nc, (xx => {
-           let {
-             xg: gx,
-             pg: Zx,
-             gg: Px,
-             Zg: Ux,
-             Pg: bx,
-             Ug: Fx,
-             bg: fx,
-             Fg: zx,
-             fg: kx
-           } = xx;
-           if (!px.ZH.KZx(gx, "itemState")) return void(0, mx.i)(px, gx, [bx, Fx, fx], Zx, {
-             amount: Px,
-             attributes: JSON.parse(Ux),
-             Fg: zx,
- ... (108 more removed lines; see GitHub link above)
+         return RP
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L669-L786` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L53-L54) · [Before (L669-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L669-L786)

```diff
-       register(xx) {
-         const px = this.Va,
-           gx = (0, fx.c)();
-         xx.RI(zx.qf, (xx => {
-           let {
-             Ep: gx,
-             jp: Px,
-             Rp: Ux,
-             Ap: bx
-           } = xx;
-           const Fx = [Px, Ux, bx];
-           px.ZH.setPosition(px.rM, Fx), (0, Zx.sendColyMessage)(zx.Sg, {
-             jk: gx,
-             Rk: gp.e
-           }), cx.m.Ak("localPlayerTeleported", {
-             pos: Fx,
- ... (102 more removed lines; see GitHub link above)
+       lines() {
+         return this.rows().map((PP => PP.join(",")))
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L789-L799` → after: `L57-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L57-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L57-L90) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L789-L799)

```diff
- 
-     function Fp(xx, px, gx, Zx, Px) {
-       let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!xx.ZH.qPx(xx.rM)) return console.log("Got resync inven but don't have inven component"), void px.acknowledge(Zx);
-       Ux && console.error("Had to sync inven"), px.mgx(Zx, Px) && gx.Ak("chestToggleFromServer", !1, !0), gx.Ak("syncedInvenFromServer")
-     }
-     var fp = gx(42750),
-       zp = gx(11312),
-       kp = gx(42753),
-       sp = gx(2439);
-     var ap = gx(6071);
+     const GP = 16,
+       lP = {
+         idle: 0,
+         jg: 1,
+         rC: 2,
+         eC: 3,
+         Wp: 4
+       },
+       wP = {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       IP = {
+         lockGained: 1,
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L802-L1191` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L93) · [Before (L802-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L802-L1191)

```diff
-       const px = xx.ys;
-       let gx = 0,
-         Px = -1,
-         bx = -1 / 0,
-         Fx = null,
-         fx = !0;
-       const kx = () => {
-         if (++gx % 10 !== 0) return;
-         const kx = (0, Zx.getLastReceivedPacketId)();
-         if (kx <= Px) return;
-         const [sx, ax, wx] = xx.ZH.Qq(xx.rM), Nx = ! function(xx) {
-           var px;
-           let gx = null === (px = xx.ZH.ZUx(xx.rM)) || void 0 === px ? void 0 : px.CN;
-           if (void 0 === gx) return !1;
-           const Zx = new Set;
-           for (; void 0 !== gx && !Zx.has(gx);) {
- ... (374 more removed lines; see GitHub link above)
+       return "js" === PP ? IP.jsClient : IP.wasmClient
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1194-L1210` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L96-L97) · [Before (L1194-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1194-L1210)

```diff
-       constructor(xx, px, gx, Zx) {
-         this.gameNameWithVariation = xx, this.Va = gx, this.connectionResume = Zx, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new qx.b(px, this.Va)
-       }
-       setupStateReplicationHandlers() {
-         this.stateReplicationHandler.setup(), (0, Zx.onGameResetOnce)((() => {
-           this.stateReplicationHandler.dispose()
-         }))
-       }
-       uax(xx) {
-         this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new qx.b(xx, this.Va), this.stateReplicationHandler.setup()
-       }
-       setupOnMessageListeners(xx, px) {
-         const gx = this.Va,
-           Zx = xx => {
-             this.stateReplicationHandler.setUpIfQueued(xx)
-           };
- ... (1 more removed lines; see GitHub link above)
+       constructor() {
+         this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1213-L1256` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L100-L102) · [Before (L1213-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1213-L1256)

```diff
-     window.addEventListener("beforeunload", (() => {}));
-     var Bp = gx(42780),
-       ep = gx(42787),
-       Xp = gx(1061),
-       yp = gx(2215);
-     class Dp {
-       constructor(xx, px, gx, Zx) {
-         this.msgHandler = gx, this.listener = Zx, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Bp.c({
-           reconnect: xx,
-           isLive: () => Zx.isLive(),
-           onReconnected: xx => {
-             this.resumeOnRoom(xx)
-           },
-           onGaveUp: (xx, px) => {
-             Zx.onGaveUp(xx, px)
-           },
- ... (28 more removed lines; see GitHub link above)
+     const HP = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
```

#### 14. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1258-L1266` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L104-L105) · [Before (L1258-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1258-L1266)

```diff
-       onResumed(xx) {
-         this.setSuspended(!1), (0, Zx.resendBeacons)();
-         try {
-           xx()
-         } catch (px) {
-           console.error("Error completing the resume", px)
-         } finally {
-           this.session.onResumed()
-         }
+       get client() {
+         return this.startedClient
```

#### 15. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1268-L1284` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L107-L108) · [Before (L1268-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1268-L1284)

```diff
-       attachRoom(xx) {
-         const px = (0, Xp.onVisitSessionGameServerConnected)((() => xx.connection.isOpen));
-         xx.Aq(px);
-         const gx = new ep.d((() => {
-           this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(xx, "silent"), xx.leave(!1))
-         }));
-         xx.onStateChange((() => {
-           gx.heard()
-         }));
-         const Zx = px => {
-           px.persisted || xx.leave(!0)
-         };
-         window.addEventListener("pagehide", Zx), xx.Aq(((px, gx) => {
-           if (xx === this.attachedRoom && this.listener.isLive()) return (0, Ux.i)(px) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${px}, reconnecting`), this.listener.onDropped(px, gx), void this.onConnectionDropped(xx, String(p … [truncated]
-         })), this.attachedRoom = xx, this.detachRoomListeners = () => {
-           px(), gx.dispose(), window.removeEventListener("pagehide", Zx)
- ... (1 more removed lines; see GitHub link above)
+       start(PP, JP) {
+         this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
```

#### 16. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1286-L1287` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L110-L111) · [Before (L1286-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1286-L1287)

```diff
-       dispose() {
-         this.detachRoom(), this.session.leave(), this.setSuspended(!1)
+       lockGained() {
+         this.allocate(), this.change(IP.lockGained)
```

#### 17. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1289-L1290` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L113-L114) · [Before (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1289-L1290)

```diff
-       setSuspended(xx) {
-         xx !== this.suspended && (this.suspended = xx, (0, Zx.setConnectionSuspended)(xx), (0, fx.c)().client.itemDropPrediction.setSuspended(xx))
+       allocate() {
+         null === this.rings && (this.rings = new LP, null !== this.startedClient && this.changeAt(this.startedAtMs, xP(this.startedClient), 1))
```

#### 18. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1292` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L116) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1292)

```diff
-       detachRoom() {
+       step(PP, JP) {
```

#### 19. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1294-L1462` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L118) · [Before (L1294-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1294-L1462)

```diff
-         null === (xx = this.detachRoomListeners) || void 0 === xx || xx.call(this), this.detachRoomListeners = null, this.attachedRoom = null
-       }
-       onConnectionDropped(xx, px) {
-         (0, yp.reportClientError)("disconnect", "Left room", px), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Zx.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(xx.reconnectionToken)
-       }
-       resumeOnRoom(xx) {
-         if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), xx.leave(!0), void this.dispose();
-         console.log("Reconnected to the game server, waiting for the game to resume"), (0, ix.n)(), Zx.offlineInputReplay.onConnectionReplaced(), this.msgHandler.uax(xx), this.listener.onReconnected(xx), this.attachRoom(xx)
-       }
-     }
-     var Jp = gx(3085),
-       Qp = gx(3093),
-       Kp = gx(1626),
-       Wp = gx(1547),
-       tp = gx(6360),
-       Op = gx(5206),
- ... (153 more removed lines; see GitHub link above)
+         PP[JP + 6] !== lP.Wp && (null === (RP = this.rings) || void 0 === RP || RP.steps.push(PP, JP))
```

#### 20. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1464-L1465` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L120-L122) · [Before (L1464-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1464-L1465)

```diff
-       dispose() {
-         this.connectionResume.dispose()
+       cameraSet(PP, JP) {
+         var RP;
+         null === (RP = this.rings) || void 0 === RP || RP.cameraSets.push(PP, JP)
```

#### 21. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1467-L1479` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L124-L128) · [Before (L1467-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1467-L1479)

```diff
-       onResumeGaveUp(xx, px) {
-         (0, Vp.Jl)(new Error("Reconnect failed"), {
-           ...(0, Jp.t)(px),
-           game: this.gameNameWithVariation
-         }), (0, yp.reportClientError)("disconnect", "Reconnect failed", px.reason), (0, fx.c)().client.leaveGameUnwanted({
-           reason: {
-             translationKey: "general:lostConnection"
-           },
-           canReconnect: !xx,
-           canPlayAgain: xx,
-           requiresRefresh: !1,
-           automaticallyReconnect: !1
-         }), (0, lp.navigatePreserveSearch)("/")
+       mouseMove(PP, JP) {
+         const RP = this.rings;
+         if (null === RP) return;
+         const AP = this.sample;
+         AP[0] = PP.timeStamp, AP[1] = performance.now(), AP[2] = PP.movementX, AP[3] = PP.movementY, AP[4] = JP ? 1 : 0, RP.events.push(AP)
```

#### 22. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1481-L1482` → after: `L130-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L130-L134) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1481-L1482)

```diff
-       sinceJoined() {
-         return null === this.joinedAt ? "" : (0, Qp.e)(performance.now() - this.joinedAt)
+       frame(PP, JP, RP, AP) {
+         const fP = this.rings;
+         if (null === fP || AP === wP.none) return;
+         const sP = this.sample;
+         sP[0] = performance.now(), sP[1] = PP, sP[2] = JP, sP[3] = RP, sP[4] = AP, fP.frames.push(sP)
```

#### 23. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1484-L1502` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L136-L138) · [Before (L1484-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1484-L1502)

```diff
-       onRoomLeft(xx, px) {
-         var gx;
-         if (xx === Ux.d.gameOrPluginKick.code) return;
-         if (console.log(`Left room with code ${xx}`), xx === Ux.d.serverUpdating.code && !(0, Kp.h)()) return (0, yp.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, fx.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
-         this.Va.Dl(`Kicked from server with code ${xx}`, new Error);
-         const Zx = Object.keys(Ux.d).find((px => Ux.d[px].code === xx));
-         (0, yp.reportClientError)("disconnect", "Left room", null !== Zx && void 0 !== Zx ? Zx : String(xx)), xg.e.leftGame(this.gameNameWithVariation, xx);
-         const Px = this.onConnectionToServerLost(xx, void 0, {
-           site: "leave",
-           closeReason: null !== px && void 0 !== px ? px : "",
-           sinceJoined: this.sinceJoined()
-         });
-         (0, fx.c)().client.leaveGameUnwanted({
-           reason: `You have disconnected from the server.\n${Px.reason}`,
-           canReconnect: Px.canReconnect,
-           requiresRefresh: Px.requiresRefresh,
- ... (3 more removed lines; see GitHub link above)
+       change(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), PP, JP)
```

#### 24. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1504-L1505` → after: `L140-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L140-L144) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1504-L1505)

```diff
-       getUpdateWaitingUrl() {
-         return (0, tp.B)(this.gameNameWithVariation, this.lobbyName)
+       changeAt(PP, JP, RP) {
+         const AP = this.rings;
+         if (null === AP) return;
+         const fP = this.sample;
+         fP[0] = PP, fP[1] = JP, fP[2] = RP, AP.changes.push(fP)
```

#### 25. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1507-L1508` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L146-L149) · [Before (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1507-L1508)

```diff
-       goToUpdateWaiting() {
-         (0, lp.navigatePreserveSearch)(this.getUpdateWaitingUrl())
+       dumpText() {
+         var PP, JP;
+         const RP = this.rings;
+         return [`look records (${this.startedClient}): ${jP.join(",")}`, ...null !== (PP = null === RP || void 0 === RP ? void 0 : RP.steps.lines()) && void 0 !== PP ? PP : [], `mousemove events: ${vP.join(",")}`, ...null !== (JP = null === RP || void 0 === RP ? void 0 : RP.event … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1510` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L151) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1510)

```diff
-       onConnectionToServerLost(xx, px, gx) {
+       toJson(PP, JP) {
```

#### 27. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1512-L1530` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L153-L158) · [Before (L1512-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1512-L1530)

```diff
-         let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (null !== (Zx = px) && void 0 !== Zx && Zx.endsWith(Ux.l) && (this.userContext.invalidateTrafficCode(), px = px.replace(Ux.l, "")), xx === Ux.d.outdatedVersion.code) return console.error("Outdated client with version ", bx.e, ", refreshing page"), (0, dx.reloadBloxd)() … [truncated]
-           reason: "Outdated client",
-           requiresRefresh: !0,
-           canReconnect: !1
-         };
-         if (xx === Ux.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, dx.reloadBloxd)(), {
-           reason: "Failed to load recaptcha",
-           requiresRefresh: !0,
-           canReconnect: !1
-         };
-         for (const bx in Ux.d) {
-           const {
-             code: gx,
-             text: Zx,
-             canReconnect: Px
- ... (3 more removed lines; see GitHub link above)
+         const fP = PP - 6e4,
+           sP = this.rings,
+           SP = function(PP, JP) {
+             var RP;
+             let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const sP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.rows(AP, fP)) && void 0 !== RP ? RP : [];
```

#### 28. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1532-L1535` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L160-L162) · [Before (L1532-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1532-L1535)

```diff
-               reason: "" !== Zx ? Zx : px || `Code: ${xx}`,
-               requiresRefresh: !1,
-               canReconnect: Px,
-               automaticallyReconnect: (0, Jp.p)(gx)
+               columns: JP,
+               fromMs: 0 === sP.length ? null : sP[0][AP],
+               rows: sP
```

#### 29. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1537-L1543` → after: `L164-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L164-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L164-L188) · [Before (L1537-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1537-L1543)

```diff
-           }
-         }
-         return console.log("Didn't match known error, leaving game"), (0, Qp.h)(xx) || Px ? console.warn("Connection lost", xx, px) : this.logUnrecognisedConnectionLoss(xx, px, gx), {
-           reason: `Either your internet isn't working or this is a bug.\nCode: ${xx}`,
-           requiresRefresh: !1,
-           canReconnect: !1,
-           gameServerUnreachable: Px ? "failed" : void 0
+           };
+         return {
+           version: AP.c,
+           client: null !== (RP = this.startedClient) && void 0 !== RP ? RP : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: PP,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           yx: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1546-L1553` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L191-L195) · [Before (L1546-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1546-L1553)

```diff
-       logUnrecognisedConnectionLoss(xx, px, gx) {
-         (0, Vp.Jl)(new Error("Unrecognised connection loss"), {
-           code: String(xx),
-           cause: null !== px && void 0 !== px ? px : "",
-           ...gx,
-           game: this.gameNameWithVariation,
-           ...(0, Qp.l)()
-         })
+       save(PP) {
+         const JP = JSON.stringify(this.toJson(performance.now(), PP));
+         (0, fP.e)(new Blob([JP], {
+           type: "application/json"
+         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
```

#### 31. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1557-L1867` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L199-L205) · [Before (L1557-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1557-L1867)

```diff
-   42713: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => rg,
-       e: () => xZ
-     });
-     var Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp,  … [truncated]
-       xg = gx(40730),
-       pg = gx(42719),
-       gg = gx(42723),
-       Zg = gx(11549),
-       Pg = gx(748),
-       Ug = gx(742),
-       bg = gx(39840);
-     let Fg = (Zx = (0, Zg.type)("number"), Px = (0, Zg.type)("number"), Ux = (0, Zg.type)("number"), bx = (0, Zg.type)("number"), Fx = (0, Zg.type)("number"), fx = (0, Zg.type)("number"), zx = (0, Zg.type)("string"), kx = class extends Zg.Schema {
-         constructor() {
-           super(...arguments), (0, pg.b)(this, "id", sx, this), (0, pg.b)(this, "amount", ax, this), (0, pg.b)(this, "x", wx, this), (0, pg.b)(this, "y", Nx, this), (0, pg.b)(this, "z", lx, this), (0, pg.b)(this, "size", Ix, this), (0, pg.b)(this, "attributes", cx, this)
- ... (295 more removed lines; see GitHub link above)
+   39966: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       LOOK_DEBUG_HEADER: () => IP,
+       endLookDebugTake: () => xP,
+       noteLookDroppedCopy: () => LP,
+       saveLookCapture: () => HP,
+       startLookDebug: () => pP
```

#### 32. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L1871` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L216) · [Before (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L1871)

```diff
-       return Object.keys(Zg.Metadata.getFields(xx))
+       return (0, sP.I)(PP).toFixed(1)
```

#### 33. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2520-L3557` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L219-L220) · [Before (L2520-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L2520-L3557)

```diff
-     function Eg(xx) {
-       if ("string" !== typeof xx) return;
-       const px = xx.indexOf("|"),
-         gx = -1 === px ? xx : xx.slice(0, px),
-         Zx = xZ();
-       return Object.hasOwn(Zx, gx) ? Zx[gx] : void 0
-     }
-     const jg = new Set;
-     const Rg = {
-       x: 0,
-       y: 1,
-       z: 2
-     };
-     let Ag = null;
- 
-     function xZ() {
- ... (1022 more removed lines; see GitHub link above)
+     function lP(PP, JP) {
+       return `camera set by ${SP.get(PP[JP+1])}: heading ${`${GP(PP[JP+2])} -> ${GP(PP[JP+4])}`} deg, pitch ${`${GP(PP[JP+3])} -> ${GP(PP[JP+5])}`} deg, at ${PP[JP].toFixed(1)} ms`
```

#### 34. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3560-L3577` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L225-L226) · [Before (L3560-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3560-L3577)

```diff
-     function Ux(xx, px, gx, Px, Ux) {
-       const bx = function(xx) {
-           if ("object" !== typeof xx || null === xx) return null;
-           const {
-             replayedClipName: px,
-             replayedClipAgeSeconds: gx
-           } = xx;
-           return "string" === typeof px && "number" === typeof gx ? {
-             sP: px,
-             aP: gx
-           } : null
-         }(gx),
-         Fx = null === bx ? gx : null,
-         {
-           sP: fx = null,
-           aP: zx = 0
- ... (2 more removed lines; see GitHub link above)
+     function gP(PP) {
+       return Number.isFinite(PP) ? String(Math.round(10 * PP) / 10) : String(PP)
```

#### 35. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3588-L3594` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L229-L230) · [Before (L3588-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3588-L3594)

```diff
-     function bx() {
-       var xx, px, gx, Zx;
-       const bx = (0, Ux.g)(),
-         Fx = null !== (xx = null === (px = bx.ZH.qPx(bx.rM)) || void 0 === px ? void 0 : px.selectedItem) && void 0 !== xx ? xx : null,
-         fx = Fx ? (0, Ux.c)().getItemStat(bx.rM, Fx.name, "attackCooldownMs") : null,
-         zx = (0, Px.zd)(fx, null === Fx || void 0 === Fx || null === (gx = Fx.attributes.customAttributes) || void 0 === gx || null === (Zx = gx.enchantments) || void 0 === Zx ? void 0 : Zx["Attack Speed"]);
-       return Math.max(56, Math.ceil((zx + 30) / 3))
+     function jP(PP) {
+       return Number.isFinite(PP) ? PP.toFixed(1) : String(PP)
```

#### 36. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3597-L3598` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L233-L234) · [Before (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3597-L3598)

```diff
-       constructor(xx, px) {
-         this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [xx], this.dueMs = xx, this.intervalMs = px
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.rC = 0, this.pastLimit = 0, this.lockSkips = 0, this.Wp = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3600-L3604` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L236-L237) · [Before (L3600-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3600-L3604)

```diff
-       spacedBy(xx, px) {
-         if (xx === this.intervalMs) return this;
-         const gx = this.tries[this.tries.length - 1],
-           Zx = new Fx(gx, xx);
-         return Zx.dueMs = Math.max(gx, px - xx), Zx
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rC > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 38. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3606-L3608` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L239-L240) · [Before (L3606-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3606-L3608)

```diff
-       nextDueMs() {
-         const xx = this.tries[this.tries.length - 1];
-         return Math.max(xx + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 39. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3610-L3611` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L242-L246) · [Before (L3610-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3610-L3611)

```diff
-       noteTry(xx, px) {
-         this.tries.push(xx), this.tries.length > 3 && this.tries.shift(), this.dueMs = px
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+         return this.rC > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 40. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3618-L3631` → after: `L251-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L251-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L251-L335) · [Before (L3618-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3618-L3631)

```diff
-         this.timer = null, this.tries = new Fx(0, 0), this.check = () => {
-           const xx = Date.now(),
-             px = this.tries.spacedBy(bx(), xx),
-             gx = px.nextDueMs();
-           if (xx < gx) this.schedule();
-           else {
-             if (px.noteTry(xx, gx), this.tries = px, (0, zx.w)() && !(0, fx.b)()) {
-               var Px, Fx;
-               (0, Zx.e)();
-               const xx = (0, Ux.g)();
-               null === (Px = xx.ZH.MPx(xx.rM)) || void 0 === Px || null === (Fx = Px.WC) || void 0 === Fx || Fx.repeatAttack()
-             }
-             this.schedule()
-           }
+         var PP = this;
+         this.topicOn = (0, fP.h)("look"), this.remote = (0, fP.k)(), this.tally = new vP, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JP) {
+           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (wP.i.step(JP, RP), !PP.topicOn) return;
+           const AP = JP[RP],
+             fP = JP[RP + 1],
+             sP = JP[RP + 2],
+             SP = JP[RP + 3],
+             GP = JP[RP + 4],
+             lP = JP[RP + 5],
+             IP = JP[RP + 6],
+             vP = JP[RP + 7],
+             yP = JP[RP + 8],
+             zP = JP[RP + 9],
+             pP = PP.tally;
+           switch (pP.frames++, pP.menuFrames += JP[RP + 10], pP.frozenFrames += JP[RP + 11], pP.locklessFrames += JP[RP + 12], pP.unpointedDrops += JP[RP + 13], pP.menuDrops += JP[RP + 14], pP.frozenDrops += JP[RP + 15], IP) {
+ ... (69 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3634-L3636` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L338-L340) · [Before (L3634-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3634-L3636)

```diff
-       start() {
-         var xx;
-         null === (xx = kx.running) || void 0 === xx || xx.stop(), kx.running = this, this.tries = new Fx(Date.now(), bx()), this.schedule()
+       outlier(PP) {
+         const JP = this.tally;
+         JP.outliers >= 20 ? JP.suppressed++ : (JP.outliers++, (0, fP.e)("look", PP))
```

#### 42. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3638-L3640` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L342-L344) · [Before (L3638-L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3638-L3640)

```diff
-       static stopRunning() {
-         var xx;
-         null === (xx = kx.running) || void 0 === xx || xx.stop()
+       eventOutlier(PP) {
+         const JP = this.tally;
+         JP.eventLines >= 10 ? JP.suppressed++ : (JP.eventLines++, (0, fP.e)("look", PP))
```

#### 43. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3642-L3643` → after: `L346-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L346-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L346-L366) · [Before (L3642-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3642-L3643)

```diff
-       stop() {
-         clearTimeout(this.timer), this.timer = null, kx.running === this && (kx.running = null)
+       takeRecords() {
+         if (null === this.takes) return;
+         const PP = this.takes.look();
+         if (PP.length >= IP) {
+           this.counted(wP.e.stepsLost, PP[0]), this.counted(wP.e.droppedCopies, PP[1]);
+           for (let JP = IP; JP + wP.f <= PP.length; JP += wP.f) this.record(PP, JP)
+         }
+         const JP = this.takes.cameraSets();
+         if (JP.length >= AP.d) {
+           this.counted(wP.e.cameraSetsLost, JP[0]);
+           for (let PP = AP.d; PP + AP.g <= JP.length; PP += AP.g) wP.i.cameraSet(JP, PP), this.topicOn && (this.tally.cameraSets++, this.outlier(lP(JP, PP)))
+         }
+       }
+       droppedCopy() {
+         this.counted(wP.e.droppedCopies, 1)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3645-L3648` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L368-L369) · [Before (L3645-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3645-L3648)

```diff
-       schedule() {
-         const xx = Date.now(),
-           px = this.tries.spacedBy(bx(), xx).nextDueMs() - xx;
-         this.timer = setTimeout(this.check, Math.min(px, 100))
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 45. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3651-L3668` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L372) · [Before (L3651-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3651-L3668)

```diff
-     kx.running = null
-   },
-   42733: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Nx,
-       f: () => kx,
-       g: () => wx,
-       i: () => ax,
-       l: () => lx,
-       n: () => sx
-     });
-     var Zx = gx(42741),
-       Px = gx(40755),
-       Ux = gx(2994),
-       bx = gx(2411),
-       Fx = gx(32),
- ... (2 more removed lines; see GitHub link above)
+     let zP = null;
```

#### 46. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3670-L3671` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L374-L376) · [Before (L3670-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3670-L3671)

```diff
-     function kx() {
-       return zx
+     function pP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return zP ??= new yP, zP.start(PP, JP), zP.record
```

#### 47. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3675` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L380-L381) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3675)

```diff
-       zx.clear()
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.endTake()
```

#### 48. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3679-L3690` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L385-L386) · [Before (L3679-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3679-L3690)

```diff
-       for (const xx of zx.ids()) {
-         const px = zx.getName(xx);
-         void 0 !== px && bx.b.delete(px)
-       }
-       sx(), Fx.m.Ak("playerRosterChanged", zx.ids())
-     }
- 
-     function wx(xx, px) {
-       var gx, Zx;
-       if (zx.has(xx)) return zx.getSetting(xx, px);
-       const Px = (0, fx.g)();
-       return null === (gx = Px.gc[Px.rM]) || void 0 === gx || null === (Zx = gx[xx]) || void 0 === Zx ? void 0 : Zx[px]
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.droppedCopy()
```

#### 49. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3692-L3693` → after: `L388-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L388-L390) · [Before (L3692-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3692-L3693)

```diff
- 
-     function Nx(xx) {
+     async function HP(PP) {
+       var JP;
+       null === (JP = zP) || void 0 === JP || JP.takeRecords();
```

#### 50. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3695-L3720` → after: `L392-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L392-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L392-L398) · [Before (L3695-L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3695-L3720)

```diff
-         added: px,
-         removed: gx,
-         settingChanges: Zx
-       } = zx.apply(xx);
-       for (const {
-           playerId: Px,
-           name: Ux
-         }
-         of gx) void 0 === Ux || Ix(Px) || bx.b.delete(Ux);
-       for (const {
-           playerId: Ux,
-           settings: bx
-         }
-         of Zx)
-         if (Ix(Ux)) lx(Ux, bx);
-         else
- ... (10 more removed lines; see GitHub link above)
+         clientHintsRead: AP,
+         debugDeviceLines: fP
+       } = await RP.e(38).then((() => RP(36846)));
+       await AP, wP.i.save({
+         ...PP,
+         device: fP()
+       })
```

#### 51. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3727` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L401) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3727)

```diff
-   41717: (xx, px, gx) => {
+   43109: (PP, JP, RP) => {
```

#### 52. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3729-L3733` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L403) · [Before (L3729-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3729-L3733)

```diff
-       b: () => Tx,
-       e: () => hx,
-       f: () => ox,
-       g: () => Lx,
-       i: () => Cx
+       c: () => GP
```

#### 53. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3735-L3769` → after: `L405-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L405-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L405-L426) · [Before (L3735-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3735-L3769)

```diff
-     var Zx = gx(40660),
-       Px = gx(41721),
-       Ux = gx(505),
-       bx = gx.n(Ux),
-       Fx = gx(5448);
-     const fx = new Zx.rN,
-       zx = new Zx.rN,
-       kx = new Zx.rN,
-       sx = new Zx.rN,
-       ax = new Zx.rN,
-       wx = [0, 0, 0],
-       Nx = {
-         x: 0,
-         y: 0
-       },
-       lx = new Zx.rN(1, 0, 0),
- ... (19 more removed lines; see GitHub link above)
+     var AP = RP(23),
+       fP = RP(1548),
+       sP = RP(3107);
+     const SP = "Reconnecting";
+     class GP {
+       constructor(PP) {
+         this.hooks = PP, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
+           "visible" === document.visibilityState && this.controller.retryNow()
+         }, this.onPageHide = PP => {
+           PP.persisted || this.leave()
+         }, this.controller = new sP.g((JP => PP.reconnect(JP)), {
+           isSessionLive: () => !this.ended && PP.isLive(),
+           onPhaseChanged: PP => {
+             this.onPhaseChanged(PP)
+           },
+           onReconnected: JP => {
+ ... (6 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3771-L3805` → after: `L428-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L428-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L428-L463) · [Before (L3771-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3771-L3805)

```diff
-       kx.Egx(px[0], px[1], px[2]),
-         function(xx) {
-           const px = xx.Ts.XUx(),
-             gx = px ? Zx.Matrix.FromArrayToRef(px.worldMatrix, 0, dx) : xx.Ts.pG().activeCamera.getWorldMatrix();
-           Zx.rN.TransformNormalToRef(lx, gx, sx), sx.normalize(), Zx.rN.TransformNormalToRef(Ix, gx, ax), ax.normalize()
-         }(xx);
-       const bx = Zx.rN.Dot(kx, sx);
-       let fx = -Zx.rN.Dot(kx, ax);
-       Math.abs(bx) < .001 && Math.abs(fx) < .001 && (fx = -1);
-       const zx = null !== (gx = null === (Px = xx.Ts.XUx()) || void 0 === Px ? void 0 : Px.projectionMatrix) && void 0 !== gx ? gx : xx.Ts.pG().activeCamera.getProjectionMatrix().m;
-       return Bx(bx * zx[0], fx * zx[5])
-     }
- 
-     function nx(xx, px) {
-       const gx = xx.Ts.pG(),
-         Px = gx.uN(),
- ... (19 more removed lines; see GitHub link above)
+       onInitialInfo(PP, JP) {
+         this.graceMs = PP, this.sessionBased = JP
+       }
+       canHoldSeat() {
+         return this.graceMs > 0 && !this.ended
+       }
+       isResuming() {
+         return "connected" !== this.controller.phase
+       }
+       onConnectionLost(PP) {
+         this.ended || this.controller.onConnectionLost(PP, this.graceMs)
+       }
+       onResuming() {
+         this.ended || this.controller.onResuming()
+       }
+       onResumed() {
+ ... (20 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3833` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L467) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3833)

```diff
-   42715: (xx, px, gx) => {
+   43114: (PP, JP, RP) => {
```

#### 56. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3835` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L469) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3835)

```diff
-       e: () => ax
+       b: () => fP
```

#### 57. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3837-L3895` → after: `L471-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L471-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L471-L482) · [Before (L3837-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3837-L3895)

```diff
-     var Zx = gx(909),
-       Px = gx(505),
-       Ux = gx.n(Px),
-       bx = gx(39780),
-       Fx = gx(39782),
-       fx = gx(3009);
-     const zx = Zx.f.hc * Zx.f.playerEyeToHeightRatio,
-       kx = 250,
-       sx = 1.1,
-       ax = new class {
-         constructor() {
-           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
-         }
-         add(xx, px) {
-           this.entities.set(xx, px)
-         }
- ... (43 more removed lines; see GitHub link above)
+     var AP = RP(41605);
+     class fP {
+       constructor(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.onSilent = PP, this.now = JP, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
+           var PP;
+           const JP = this.now(),
+             RP = JP - this.lastCheckAt <= 2e3;
+           this.lastCheckAt = JP;
+           const fP = "visible" === document.visibilityState;
+           !fP || RP && this.wasVisible || (this.resumedAt = JP), this.wasVisible = fP, fP && null !== (PP = AP.b.serverSilenceExcused) && void 0 !== PP && PP.call(AP.b) ? this.lastHeardAt = JP : fP && JP - this.lastHeardAt > 12e3 && JP - this.resumedAt > 2e3 && this.onSilent()
+         }, this.lastHeardAt = JP(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
```

#### 58. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3898` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L492) · [Before (L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3898)

```diff
-   39569: (xx, px, gx) => {
+   43128: (PP, JP, RP) => {
```

#### 59. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3900` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L494-L495) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3900)

```diff
-       e: () => fx
+       c: () => jP,
+       d: () => vP
```

#### 60. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3902-L3928` → after: `L497-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L497-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L497-L544) · [Before (L3902-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3902-L3928)

```diff
-     var Zx = gx(11321),
-       Px = gx(8568),
-       Ux = gx(39577);
-     const bx = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       Fx = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
-         socket: "socket_closed"
-       };
- 
-     function fx(xx, px) {
-       if (xx instanceof Px.f) return {
- ... (11 more removed lines; see GitHub link above)
+     var AP = RP(2129),
+       fP = RP(898),
+       sP = RP(2084),
+       SP = RP(2261),
+       GP = RP(1453),
+       lP = RP(832),
+       wP = RP(1364);
+     async function IP(PP, JP) {
+       const {
+         "3PSIDMCPP": RP
+       } = await (0, wP.postJsonWithMetricsCookiesAndJsonResponse)(`${GP.clientSideServerUrls.indexUrl}/index/app-attestation`, JP, {
+         retries: 0
+       }, PP.getMetricsCookies());
+       PP.setAppAttestedAuthJwt(RP)
+     }
+     async function gP(PP) {
+ ... (32 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3932` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L549) · [Before (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3932)

```diff
-   11321: (xx, px, gx) => {
+   43120: (PP, JP, RP) => {
```

#### 62. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3934-L3940` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L551-L552) · [Before (L3934-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3934-L3940)

```diff
-       e: () => Ux,
-       f: () => fx,
-       h: () => bx,
-       i: () => kx,
-       l: () => sx,
-       o: () => wx,
-       p: () => ax
+       b: () => jP,
+       d: () => IP
```

#### 63. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3942-L3943` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L554-L559) · [Before (L3942-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3942-L3943)

```diff
-     var Zx = gx(909),
-       Px = gx(6198);
+     var AP = RP(898),
+       fP = RP(2279),
+       sP = RP(1471),
+       SP = RP(11304);
+     const GP = [250, 500, 1e3, 2e3, 1250],
+       lP = 406;
```

#### 64. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3946` → after: `L562-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L562-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L562-L567) · [Before (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3946)

```diff
-       return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
+       if ("object" !== typeof PP || null === PP) return !1;
+       const {
+         code: JP,
+         message: RP
+       } = PP, fP = AP.b.duplicateLobbyNameError;
+       return (JP === fP.code || JP === lP) && (RP === fP.text || RP === fP.text + AP.j)
```

#### 65. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3948-L3950` → after: `L569-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L569-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L569-L580) · [Before (L3948-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3948-L3950)

```diff
- 
-     function bx(xx) {
-       return "object" === typeof xx && null !== xx ? xx.code : void 0
+     async function IP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.b;
+       for (let fP = 0;; fP++) {
+         let SP;
+         (0, sP.u)(JP);
+         try {
+           return await PP()
+         } catch (AP) {
+           if (SP = GP[fP], void 0 === SP || !wP(AP)) throw AP
+         }
+         await RP(SP, JP)
+       }
```

#### 66. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3952` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L582) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3952)

```diff
-     const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);
+     const gP = new Set([AP.b.duplicateLobbyNameError.code, AP.b.lobbyCantBeCreated.code, AP.b.roomDisposedEarlyError.code, AP.b.roomDisposedLateError.code, AP.b.serverRoomLimitReached.code]);
```

#### 67. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3955` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L585-L587) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3955)

```diff
-       return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
+       if (wP(PP)) return !0;
+       const JP = (0, SP.g)(PP);
+       return "number" === typeof JP && gP.has(JP)
```

#### 68. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3957` → after: `L589-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L589-L595) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3957)

```diff
-     let zx = 0;
+   },
+   11301: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP,
+       f: () => lP
+     });
+     var AP = RP(457);
```

#### 69. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3959-L3960` → after: `L597-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L597-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L597-L611) · [Before (L3959-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3959-L3960)

```diff
-     function kx() {
-       return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function fP(PP) {
+       if (!PP.startsWith("{")) return PP;
+       let JP;
+       try {
+         JP = JSON.parse(PP)
+       } catch {
+         return PP
+       }
+       return function(PP) {
+         if (null === (0, AP.cf)(PP)) return !1;
+         const {
+           params: JP
+         } = PP;
+         return void 0 === JP || "object" === typeof JP && null !== JP && Object.values(JP).every((PP => "string" === typeof PP))
+       }(JP) ? JP : PP
```

#### 70. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3964-L3965` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L617) · [Before (L3964-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3964-L3965)

```diff
-       var px;
-       return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
+       return (0, sP.x)(SP.g.get().getCurrentLanguageCode(), PP.translationKey, PP.params)
```

#### 71. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3969-L3975` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L621-L622) · [Before (L3969-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3969-L3975)

```diff
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const wx = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       const JP = fP(PP);
+       return "string" === typeof JP ? JP : GP(JP)
```

#### 72. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L3991-L3998` → after: `L626-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L626-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L626-L632) · [Before (L3991-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L3991-L3998)

```diff
-       let {
-         WU: px,
-         tU: gx
-       } = xx;
-       const kx = null !== px && void 0 !== px ? px : (0, Fx.c)().gameNameWithVariation;
-       (0, Zx.H)(kx) && ((0, zx.j)(), (0, bx.T)((() => {
-         console.log("Received matchmaking order from game server to game", px), (0, Ux.l)("inGameReplay"), (0, fx.navigatePreserveSearch)((0, Px.b)(kx, null !== gx && void 0 !== gx ? gx : void 0))
-       }), "video_start"))
+       const JP = fP(PP);
+       return "string" === typeof JP ? JP : GP({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: GP(JP)
+         }
+       })
```

#### 73. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4001` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L635) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4001)

```diff
-   42750: (xx, px, gx) => {
+   40175: (PP, JP, RP) => {
```

#### 74. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4003-L4004` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L637) · [Before (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4003-L4004)

```diff
-       c: () => kx,
-       g: () => fx,
+       e: () => jP,
```

#### 75. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4006` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L639-L640) · [Before (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4006)

```diff
-       j: () => sx
+       m: () => vP,
+       o: () => gP
```

#### 76. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4008-L4012` → after: `L642-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L642-L652) · [Before (L4008-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4008-L4012)

```diff
-     var Zx = gx(2406),
-       Px = gx(32),
-       Ux = gx(1648),
-       bx = gx(1495);
-     const Fx = new Map;
+     var AP = RP(457),
+       fP = RP(1066),
+       sP = RP(1075),
+       SP = RP(36);
+     const GP = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       lP = "playSessionGameNameWithVariation",
+       wP = "wasMatchmakePlayer";
```

#### 77. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4014-L4018` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L654-L656) · [Before (L4014-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4014-L4018)

```diff
-     function fx(xx, px) {
-       Px.m.Ak("newUiRequest", {
-         id: xx,
-         clientParameters: px
-       }, !0)
+     function IP() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
+       (0, sP.h)(PP, GP)
```

#### 78. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4021-L4024` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L659-L660) · [Before (L4021-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4021-L4024)

```diff
-     function zx(xx) {
-       Px.m.Ak("removeUiRequest", xx, !0);
-       const px = Fx.get(xx);
-       px && (px.tearDownNotification(), Fx.delete(xx))
+     function gP() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).setItem(wP, !0)
```

#### 79. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4028-L4030` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L664-L665) · [Before (L4028-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4028-L4030)

```diff
-       Px.m.Ak("clearUiRequests");
-       for (const xx of Fx.values()) xx.tearDownNotification();
-       Fx.clear()
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
+       return (0, sP.e)(PP, GP)
```

#### 80. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4033-L4049` → after: `L668-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L668-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L668-L688) · [Before (L4033-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4033-L4049)

```diff
-     function sx(xx, px, gx, Px) {
-       const fx = "string" === typeof px ? {
-           translationKey: px
-         } : px,
-         zx = Ux.NotificationProvider.showPromptPopup({
-           title: fx.translationKey,
-           textOpts: {
-             title: (0, bx.h)(fx.params, Zx.gameBridge.latest("hiddenPlayerNames"))
-           },
-           confirmText: "general:yes",
-           cancelText: "general:no",
-           destructive: gx,
-           unlockPointerKey: "uiRequestPopup"
-         });
-       Fx.set(xx, zx), zx.getResult().then((px => {
-         Fx.delete(xx), "notificationTornDown" !== px && Px(px)
- ... (1 more removed lines; see GitHub link above)
+     function vP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
+       const RP = (0, sP.e)(JP, GP),
+         IP = function(PP) {
+           const JP = PP.getItem(lP);
+           return "string" !== typeof JP ? null : JP
+         }(JP),
+         gP = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
+         }(JP);
+       let jP;
+       return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
+           const fP = (0, AP.ec)(PP),
+             sP = (0, AP.ec)(JP),
+             SP = (0, AP.ac)(PP),
+             GP = (0, AP.ac)(JP);
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4052` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L691) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4052)

```diff
-   39577: (xx, px, gx) => {
+   40169: (PP, JP, RP) => {
```

#### 82. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4054-L4057` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L693-L694) · [Before (L4054-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4054-L4057)

```diff
-       c: () => bx,
-       f: () => zx,
-       j: () => Fx,
-       n: () => Ux
+       e: () => TP,
+       g: () => hP
```

#### 83. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4059-L4069` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L696-L715) · [Before (L4059-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4059-L4069)

```diff
-     var Zx = gx(909),
-       Px = gx(3085);
- 
-     function Ux(xx) {
-       const px = xx.endsWith(Zx.l);
-       return {
-         text: (px ? xx.slice(0, -Zx.l.length) : xx) || null,
-         dropsCache: px
-       }
-     }
-     const bx = "Either your internet isn't working or this is a bug.";
+     var AP = RP(779),
+       fP = RP(151),
+       sP = RP(1035),
+       SP = RP(770),
+       GP = RP(3565),
+       lP = RP(457),
+       wP = RP(784),
+       IP = RP(1054),
+       gP = RP(1102),
+       jP = RP(6157),
+       vP = RP(115),
+       yP = RP(832),
+       zP = RP(2160),
+       pP = RP(805),
+       xP = RP(40175),
+       LP = RP(36),
+ ... (4 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4071-L4073` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L717-L719) · [Before (L4071-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4071-L4073)

```diff
-     function Fx(xx, px) {
-       const gx = zx(xx);
-       return null !== gx.name && "" === Zx.d[gx.name].text && null !== px ? px : gx.reason
+     function TP() {
+       var PP, JP;
+       return [...null !== (PP = navigator.languages) && void 0 !== PP ? PP : [null !== (JP = navigator.language) && void 0 !== JP ? JP : "none"], "en-Gb"]
```

#### 85. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4077-L4129` → after: `L722-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L722-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L722-L765) · [Before (L4077-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4077-L4129)

```diff
-     function zx(xx) {
-       var px;
-       let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Ux = null !== (px = Object.keys(Zx.d).find((px => Zx.d[px].code === xx))) && void 0 !== px ? px : null;
-       if (null === Ux) return {
-         code: xx,
-         name: Ux,
-         reason: null !== gx && void 0 !== gx ? gx : `${bx}\nCode: ${xx}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: Fx,
-         canReconnect: zx = !1
-       } = Zx.d[Ux], kx = xx === Zx.d.outdatedVersion.code || xx === Zx.d.loadRecaptchaError.code;
- ... (37 more removed lines; see GitHub link above)
+     function hP(PP, JP, RP, hP, aP) {
+       const YP = (0, AP.o)(JP) ? (0, AP.u)(JP) : null,
+         iP = PP.isLoggedIn() && void 0 !== (0, fP.b)(sP.q, yP.siteUsed) ? (0, ZP.i)() : null,
+         {
+           review: WP
+         } = (0, DP.c)(),
+         mP = {
+           cookies: (0, zP.getAllCookiesForGameNameWithVariation)(JP),
+           isMobile: (0, vP.isMobile)(),
+           isUsingCustomGameTexturePack: null !== YP && aP(YP),
+           generalCookies: {
+             joinDiscord: !!LP.h.getItem("DiscordPressed"),
+             newGo: jP.d,
+             ...PP.getMetricsCookies(),
+             trafficCode: hP,
+             compliance: vP.compliance
+ ... (28 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4131-L4161` → after: `L767-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L767-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L767-L773) · [Before (L4131-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4131-L4161)

```diff
-         }
-         for (const Zx of xx.KU) {
-           const xx = this.members.get(Zx);
-           var gx;
-           if (xx) this.members.delete(Zx), px.removed.push({
-             playerId: Zx,
-             name: null !== (gx = xx.name) && void 0 !== gx ? gx : void 0
-           })
-         }
-         return px
-       }
-       has(xx) {
-         return this.members.has(xx)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (15 more removed lines; see GitHub link above)
+         };
+       return null !== YP && (0, lP.ed)(YP) ? (mP.lobbyName = (0, AP.l)(YP, (0, AP.s)(JP), RP), {
+         roomName: `classic_${wP.d}`,
+         joinOptions: mP
+       }) : {
+         roomName: JP,
+         joinOptions: mP
```

#### 87. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4165` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L777) · [Before (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4165)

```diff
-   42776: (xx, px, gx) => {
+   43143: (PP, JP, RP) => {
```

#### 88. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4167-L4168` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L779-L780) · [Before (L4167-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4167-L4168)

```diff
-       b: () => Zx,
-       d: () => Px
+       c: () => vP,
+       f: () => jP
```

#### 89. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4170` → after: `L782-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L782-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L782-L796) · [Before (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4170)

```diff
-     const Zx = ["description", "label"];
+     const AP = "ue:",
+       fP = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
+       sP = "[A-Za-z0-9]{1,24}",
+       SP = 15,
+       GP = new RegExp(`^${sP}$`);
+     new RegExp(`^${AP}(${[...fP,"other"].join("|")}):(?:n|k(${sP})|b(0|[1-9][0-9]?)):([01])([01])$`);
+ 
+     function lP(PP, JP, RP, sP, lP) {
+       const wP = "string" === typeof PP && fP.includes(PP) ? PP : "other";
+       let IP = "n";
+       return "string" === typeof JP ? IP = GP.test(JP) ? `k${JP}` : "n" : "number" === typeof RP && Number.isInteger(RP) && RP >= 0 && RP <= SP && (IP = `b${RP}`), `${AP}${wP}:${IP}:${sP?1:0}${lP?1:0}`
+     }
+     var wP = RP(2064),
+       IP = RP(2169);
+     let gP = null;
```

#### 90. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4173` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L799) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4173)

```diff
-       const px = xx.type;
+       const JP = PP instanceof Element && PP !== document.body && PP !== document.documentElement && !(0, wP.p)(PP) && !PP.closest("#root");
```

#### 91. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4175-L4176` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/194.js#L801-L802) · [Before (L4175-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/194.js#L4175-L4176)

```diff
-         type: px,
-         params: xx[px]
+         editable: (0, IP.d)(PP),
+         outsideView: JP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/195.js#L4-L7) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   37068: (xx, px, gx) => {
+   43161: (PP, JP, RP) => {
+     function AP(PP) {
+       return !(!PP.lobbyLeaderboardInfo && !PP.lobbyManage)
+     }
```
