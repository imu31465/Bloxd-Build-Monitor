# Changed — Bundle Modifications Report (Part 011 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `11 / 82` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1252-L1257` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L258-L259) · [Before (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1252-L1257)

```diff
-         if (bx === Yx) break;
-         const Fx = [...xx.keys()].every((xx => dx.has(xx)));
-         Yx = Fx ? Px : bx;
-         const fx = Fx ? Ux : null === (hx = ax(Yx)) || void 0 === hx ? void 0 : hx.boxes;
-         if (!fx) return px;
-         Ix = fx
+         const AP = JP.length - 1;
+         RP(JP[AP], JP[AP], 1)
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1261-L1482` → after: `L262-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L262-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L262-L316) · [Before (L1261-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1261-L1482)

```diff
- 
-     function Sp(xx, px, gx, Zx, Px) {
-       let [Ux, bx, Fx] = px;
-       const fx = Lx.x[xx],
-         zx = {};
-       fx.scale && Vp(Zx) > 0 && Math.abs(Vp(gx) - Vp(Zx)) > Op && (zx.scale = Math.max(Lx.n, Math.min(Lx.l, Fx * Vp(gx) / Vp(Zx))));
-       const kx = (0, mx.b)(gx).x - (0, mx.b)(Zx).x,
-         sx = (0, mx.b)(gx).y - (0, mx.b)(Zx).y;
-       return fx.move && (Math.abs(kx) > Op || Math.abs(sx) > Op) && (zx.dx = Ux + kx / Px.width, zx.dy = bx + sx / Px.height), void 0 === zx.scale && void 0 === zx.dx ? null : zx
-     }
-     let ip = 0;
- 
-     function rp() {
-       return ip > 0
-     }
-     const mp = xx => 0 === xx.dx && 0 === xx.dy,
- ... (206 more removed lines; see GitHub link above)
+   },
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
+     class AP {
+       static _CheckLimit(PP, JP) {
+         let RP = AP._LogLimitOutputs[PP];
+         return RP ? RP.current++ : (RP = {
+           limit: JP,
+           current: 1
+         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
+       }
+       static _GenerateLimitMessage(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const RP = AP._LogLimitOutputs[PP];
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1487-L1514` → after: `L320-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L320-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L320-L343) · [Before (L1487-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1487-L1514)

```diff
-     var Ap = gx(11255),
-       xg = gx(11280);
- 
-     function pg(xx, px) {
-       return Object.keys(xx).filter((xx => xx !== px)).map((px => xx[px]))
-     }
- 
-     function gg(xx) {
-       return xx.map((xx => {
-         let {
-           id: px,
-           box: gx
-         } = xx;
-         return `${px}:${gx.left},${gx.top},${gx.right},${gx.bottom}`
-       })).join(";")
-     }
- ... (12 more removed lines; see GitHub link above)
+     AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
+   },
+   42752: (PP, JP, RP) => {
+     RP.d(JP, {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1516-L1531` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L345-L350) · [Before (L1516-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1516-L1531)

```diff
-       const Zx = xx => (0, mx.C)(px.filter((px => {
-           let {
-             id: gx
-           } = px;
-           return xx(gx)
-         })).map((xx => {
-           let {
-             box: px
-           } = xx;
-           return px
-         }))),
-         Px = {};
-       for (const Fx of new Set(px.map((xx => xx.id)))) Px[Fx] = Zx((xx => xx === Fx));
-       for (const [Fx, fx] of yx.r) {
-         const xx = Zx((xx => fx.has(xx)));
-         xx && (Px[Fx] = xx)
+       startDirectionFunction(PP, JP, RP, sP) {
+         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
+           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
+           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
+         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
+         AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1533-L1538` → after: `L352-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L352-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L352-L357) · [Before (L1533-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1533-L1538)

```diff
-       const Ux = xx.querySelector(".TouchInventoryKeys"),
-         bx = Ux ? (0, mx.e)(Ux.getBoundingClientRect()) : null;
-       return {
-         boxes: Px,
-         pieces: px,
-         pairHome: bx
+       startPositionFunction(PP, JP, RP, sP) {
+         const SP = (0, fP.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+           GP = (0, fP.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
+           lP = (0, fP.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
+         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
+         AP.s.TransformCoordinatesFromFloatsToRef(SP, GP, lP, PP, JP)
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1540-L1649` → after: `L359-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L359-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L359-L380) · [Before (L1540-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1540-L1649)

```diff
-     }
- 
-     function Pg(xx, px, gx) {
-       const Zx = px.right - px.left,
-         Px = px.bottom - px.top;
-       return Kp(xx, "cluster", (px => {
-         const Ux = gx => {
-             px(gx);
-             const Zx = [...xx.querySelectorAll(`[${yx.f}]:not(.HudPreviewGhost)`)].filter((xx => yx.c.has(xx.getAttribute(yx.f)))).map((xx => (0, mx.e)(xx.getBoundingClientRect()))),
-               Px = (0, mx.C)(Zx);
-             return Px ? {
-               w: Px.right - Px.left,
-               h: Px.bottom - Px.top
-             } : null
-           },
-           bx = xx => !xx || xx.w <= Zx && xx.h <= Px,
- ... (94 more removed lines; see GitHub link above)
+       clone() {
+         const PP = new SP;
+         return sP.b.DeepCopy(this, PP), PP
+       }
+       applyToShader(PP) {
+         PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2), PP.setVector3("minEmitBox", this.minEmitBox), PP.setVector3("maxEmitBox", this.maxEmitBox)
+       }
+       buildUniformLayout(PP) {
+         PP.addUniform("direction1", 3), PP.addUniform("direction2", 3), PP.addUniform("minEmitBox", 3), PP.addUniform("maxEmitBox", 3)
+       }
+       getEffectDefines() {
+         return "#define BOXEMITTER"
+       }
+       getClassName() {
+         return "BoxParticleEmitter"
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1652-L1695` → after: `L383-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L383-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L383-L437) · [Before (L1652-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1652-L1695)

```diff
-     const fg = ["Above", "Below", "Left", "Right"];
- 
-     function zg(xx, px, gx, Zx, Px) {
-       const Ux = gx[xx],
-         bx = (Ux.left + Ux.right) / 2,
-         Fx = (Ux.top + Ux.bottom) / 2,
-         fx = (7.5 * px.length + 14) / Zx,
-         zx = 18 / Zx,
-         kx = {
-           Above: {
-             left: bx - fx / 2,
-             top: Ux.top - zx,
-             right: bx + fx / 2,
-             bottom: Ux.top
-           },
-           Below: {
- ... (28 more removed lines; see GitHub link above)
+   },
+   42688: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP,
+       e: () => SP
+     });
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(42694);
+     class SP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1697-L1703` → after: `L439-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L439-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L439-L476) · [Before (L1697-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1697-L1703)

```diff
- 
-     function kg() {
-       const [xx, px] = (0, ix.c)();
-       return (0, Px.useMemo)((() => ({
-         width: xx,
-         height: px
-       })), [xx, px])
+     class GP extends SP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AP.s(0, 1, 0),
+           sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AP.s(0, 1, 0);
+         super(PP, JP, RP), this.direction1 = fP, this.direction2 = sP
+       }
+       startDirectionFunction(PP, JP, RP, sP) {
+         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
+           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
+           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
+         sP ? JP.nAP(SP, GP, lP) : AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1705-L1765` → after: `L478-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L478-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L478-L506) · [Before (L1705-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1705-L1765)

```diff
- 
-     function sg(xx) {
-       var px;
-       const {
-         layout: gx,
-         orientation: Ux,
-         selected: bx,
-         onSelect: Fx,
-         onMove: zx,
-         canMove: kx,
-         actionButtons: sx,
-         joystickFixed: ax,
-         presence: wx,
-         keyNames: lx,
-         maxHeight: Ix,
-         fill: cx = !1,
- ... (45 more removed lines; see GitHub link above)
+   },
+   42842: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => gP
+     });
+     const AP = .5 * (Math.sqrt(3) - 1),
+       fP = (3 - Math.sqrt(3)) / 6,
+       sP = 1 / 3,
+       SP = 1 / 6,
+       GP = (Math.sqrt(5) - 1) / 4,
+       lP = (5 - Math.sqrt(5)) / 20,
+       wP = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       IP = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const gP = class {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1768-L1825` → after: `L510-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L510-L516) · [Before (L1768-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1768-L1825)

```diff
-           }(Zg(tx), (px => (0, Lx.B)(xx, Ux, px)[2]));
-         return {
-           boxes: gx,
-           keysAbove: px,
-           shopAlone: bg(tx)
-         }
-       }), [tx, ix, Ax, Ux]), pp = (0, Px.useRef)(null), gp = (0, Px.useRef)(null), Zp = (0, Px.useRef)(gx);
-       Zp.current = gx;
-       const Pp = (0, Px.useCallback)((() => {
-         null !== pp.current && (cancelAnimationFrame(pp.current), pp.current = null)
-       }), []);
-       (0, Px.useEffect)((() => Pp), [gx, Pp]);
-       const Up = (0, Px.useRef)(-1 / 0),
-         {
-           lockable: bp
-         } = xx,
- ... (42 more removed lines; see GitHub link above)
+           }();
+           JP = sP(" "), RP = sP(" "), AP = sP(" "), JP -= sP(PP), JP < 0 && (JP += 1);
+           RP -= sP(PP), RP < 0 && (RP += 1);
+           AP -= sP(PP), AP < 0 && (AP += 1);
+           return function() {
+             const PP = 2091639 * JP + 2.3283064365386963e-10 * fP;
+             return JP = RP, RP = AP, AP = PP - (fP = 0 | PP)
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1827-L1849` → after: `L518-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L518-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L518-L525) · [Before (L1827-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1827-L1849)

```diff
-         });
-       (0, Px.useLayoutEffect)((() => {
-         Qx.current = fp.busy
-       }), [fp.busy]);
-       const zp = (0, Px.useRef)([]),
-         kp = (0, Px.useRef)(nx.hudElements);
-       (0, Px.useEffect)((() => {
-         for (const Px of Object.keys(nx.hudElements)) {
-           var xx, px, gx, Zx;
-           (null !== (xx = null === (px = nx.hudElements[Px]) || void 0 === px ? void 0 : px[2]) && void 0 !== xx ? xx : 1) > (null !== (gx = null === (Zx = kp.current[Px]) || void 0 === Zx ? void 0 : Zx[2]) && void 0 !== gx ? gx : 1) && kx(Px) && !(0, jx.A)(Px, nx.hudElements[Px] … [truncated]
-         }
-         kp.current = nx.hudElements
-       }), [nx.hudElements, kx, Gx]), (0, Px.useEffect)((() => {
-         if (!ux) return;
-         const xx = (0, mx.y)(Yx.width, Yx.height, Mx);
-         for (const gx of (0, yx.F)(zp.current.splice(0), Ox, xx, kx)) {
- ... (7 more removed lines; see GitHub link above)
+         }(PP);
+         this.p = function(PP) {
+           const JP = new Uint8Array(256);
+           for (let RP = 0; RP < 256; RP++) JP[RP] = RP;
+           for (let RP = 0; RP < 255; RP++) {
+             const AP = RP + ~~(PP() * (256 - RP)),
+               fP = JP[RP];
+             JP[RP] = JP[AP], JP[AP] = fP
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1852-L1869` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L556-L559) · [Before (L1852-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1852-L1869)

```diff
-       }), [Ox, ux]), (0, Px.useImperativeHandle)(vx, (() => ({
-         setScale: (xx, px) => {
-           Fp((0, Lx.kb)(gx, Ux, xx, {
-             scale: px
-           }))
-         },
-         setKeyStyle: xx => {
-           Ax({
-             ...gx,
-             ...xx
-           })
-         },
-         keepLocks: (xx, px) => (Pp(), Gp(xx, px, Ux, Yx, xp, {
-           canKeep: bp
-         })),
-         setSafe: xx => {
- ... (2 more removed lines; see GitHub link above)
+         let aP = .5 - LP * LP - HP * HP;
+         if (aP >= 0) {
+           const PP = 3 * RP[DP + pP + sP[TP + xP]];
+           aP *= aP, GP = aP * aP * (wP[PP] * LP + wP[PP + 1] * HP)
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1871-L1918` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L561-L564) · [Before (L1871-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1871-L1918)

```diff
-       })), [Ax, Fp, xp, Pp, bp, tx, gx, Ux, Yx, Jx]);
-       const sp = (0, Lx.s)(nx.hudElements),
-         ap = bx ? Ox[bx] : void 0,
-         wp = bx ? (0, yx.A)(bx, sx, dx, lx) : "",
-         Np = (0, hp.l)(Yx.width, Yx.height),
-         lp = bx ? (0, Ex.e)(bx, Vx, nx, Np) : [],
-         Ip = new Set((0, jx.w)(nx.hudElements)),
-         cp = (0, jx.N)(nx, (0, jx.J)(wx.rowIcons)).state,
-         dp = lp.join(),
-         qp = (0, Px.useRef)(xx.onReady);
-       qp.current = xx.onReady, (0, Px.useEffect)((() => {
-         var xx;
-         null === (xx = qp.current) || void 0 === xx || xx.call(qp, ix)
-       }), [ix]);
-       const np = (0, Px.useRef)(xx.onMeasured);
-       (0, Px.useLayoutEffect)((() => {
- ... (32 more removed lines; see GitHub link above)
+         let YP = .5 - ZP * ZP - nP * nP;
+         if (YP >= 0) {
+           const PP = 3 * RP[DP + 1 + sP[TP + 1]];
+           YP *= YP, lP = YP * YP * (wP[PP] * ZP + wP[PP + 1] * nP)
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1920-L2054` → after: `L566-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L566-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L566-L598) · [Before (L1920-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L1920-L2054)

```diff
-       }), [Ox, dp, tx, Yx, Mx, Lp, Kx]);
-       const Tp = xx => ({
-         left: xx.left * Jx,
-         top: xx.top * Jx,
-         width: (xx.right - xx.left) * Jx,
-         height: (xx.bottom - xx.top) * Jx
-       });
-       return (0, qx.jsx)("div", {
-         ref: ox,
-         className: fx()("HudPreviewBox", {
-           Fill: cx
-         }),
-         style: {
-           height: Yx.height * Jx
-         },
-         children: (0, qx.jsxs)("div", {
- ... (119 more removed lines; see GitHub link above)
+         return 70 * (SP + GP + lP)
+       }
+       noise3D(PP, JP, RP) {
+         const AP = this.permMod12,
+           fP = this.perm;
+         let GP, lP, IP, gP;
+         const jP = (PP + JP + RP) * sP,
+           vP = Math.floor(PP + jP),
+           yP = Math.floor(JP + jP),
+           zP = Math.floor(RP + jP),
+           pP = (vP + yP + zP) * SP,
+           xP = PP - (vP - pP),
+           LP = JP - (yP - pP),
+           HP = RP - (zP - pP);
+         let ZP, nP, DP, TP, hP, aP;
+         xP >= LP ? LP >= HP ? (ZP = 1, nP = 0, DP = 0, TP = 1, hP = 1, aP = 0) : xP >= HP ? (ZP = 1, nP = 0, DP = 0, TP = 1, hP = 0, aP = 1) : (ZP = 0, nP = 0, DP = 1, TP = 1, hP = 0, aP = 1) : LP < HP ? (ZP = 0, nP = 0, DP = 1, TP = 0, hP = 1, aP = 1) : xP < HP ? (ZP = 0, nP = 1 … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2056-L2057` → after: `L600-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L600-L604) · [Before (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2056-L2057)

```diff
-         return window.addEventListener("keydown", xx, !0), () => {
-           window.removeEventListener("keydown", xx, !0)
+         let eP = .6 - YP * YP - iP * iP - WP * WP;
+         if (eP < 0) lP = 0;
+         else {
+           const PP = 3 * AP[cP + ZP + fP[FP + nP + fP[kP + DP]]];
+           eP *= eP, lP = eP * eP * (wP[PP] * YP + wP[PP + 1] * iP + wP[PP + 2] * WP)
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2059-L2194` → after: `L606-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L606-L610) · [Before (L2059-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2059-L2194)

```diff
-       }), [kx]);
-       const {
-         selected: Nx
-       } = sx, lx = (0, Px.useRef)(null), Ix = (0, Px.useRef)(null), [cx, vx] = (0, Px.useState)(!1);
-       (0, ag.c)(Ix, !cx);
-       const [dx, Yx] = (0, Px.useState)(null), [hx, nx] = (0, Px.useState)([]), [ox, Lx] = dp(), Tx = (0, Px.useRef)(sx.selected);
-       Tx.current = sx.selected;
-       const Cx = (0, Px.useRef)({}),
-         Hx = (0, Px.useCallback)((() => {
-           const xx = lx.current;
-           xx && Yx(function(xx, px, gx) {
-             var Zx;
-             const {
-               innerWidth: Px,
-               innerHeight: Ux
-             } = window, bx = xx.offsetWidth, Fx = xx.offsetHeight, fx = Math.max(Jp()[0], 6), zx = [];
- ... (120 more removed lines; see GitHub link above)
+         let dP = .6 - mP * mP - OP * OP - rP * rP;
+         if (dP < 0) IP = 0;
+         else {
+           const PP = 3 * AP[cP + TP + fP[FP + hP + fP[kP + aP]]];
+           dP *= dP, IP = dP * dP * (wP[PP] * mP + wP[PP + 1] * OP + wP[PP + 2] * rP)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2196-L2223` → after: `L612-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L612-L616) · [Before (L2196-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2196-L2223)

```diff
-       })
-     }
-     const vg = xx => `${Math.round(100*xx)}%`;
- 
-     function dg(xx) {
-       let {
-         info: px,
-         tuple: gx,
-         props: Px
-       } = xx;
-       const {
-         t: Ux
-       } = (0, Zx.D)();
-       return (0, qx.jsx)(wx.h, {
-         name: Ux("hudLayout:size"),
-         min: Lx.n,
- ... (12 more removed lines; see GitHub link above)
+         let KP = .6 - XP * XP - oP * oP - NP * NP;
+         if (KP < 0) gP = 0;
+         else {
+           const PP = 3 * AP[cP + 1 + fP[FP + 1 + fP[kP + 1]]];
+           KP *= KP, gP = KP * KP * (wP[PP] * XP + wP[PP + 1] * oP + wP[PP + 2] * NP)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2225-L2526` → after: `L618-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L618-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L618-L674) · [Before (L2225-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2225-L2526)

```diff
-       })
-     }
- 
-     function Yg(xx) {
-       const {
-         t: px
-       } = (0, Zx.D)(), {
-         present: gx,
-         elements: Ux,
-         selected: bx,
-         onSelect: Fx,
-         onHidden: zx,
-         onReset: kx,
-         note: sx,
-         actionButtons: ax,
-         keyNames: wx,
- ... (286 more removed lines; see GitHub link above)
+         return 32 * (GP + lP + IP + gP)
+       }
+       noise4D(PP, JP, RP, AP) {
+         const fP = this.perm;
+         let sP, SP, wP, gP, jP;
+         const vP = (PP + JP + RP + AP) * GP,
+           yP = Math.floor(PP + vP),
+           zP = Math.floor(JP + vP),
+           pP = Math.floor(RP + vP),
+           xP = Math.floor(AP + vP),
+           LP = (yP + zP + pP + xP) * lP,
+           HP = PP - (yP - LP),
+           ZP = JP - (zP - LP),
+           nP = RP - (pP - LP),
+           DP = AP - (xP - LP);
+         let TP = 0,
+ ... (41 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2528-L2651` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L676-L680) · [Before (L2528-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2528-L2651)

```diff
-       }(bx, fx), [lx, Ix] = (0, Px.useState)([]), [cx, vx] = (0, Px.useState)(null), [dx, Yx] = dp(), hx = (0, Px.useCallback)(((xx, px, gx) => {
-         Ix(px), Yx(gx);
-         const Zx = Object.keys(xx);
-         vx((xx => (null === xx || void 0 === xx ? void 0 : xx.size) === Zx.length && Zx.every((px => xx.has(px))) ? xx : new Set(Zx)))
-       }), [Yx]), {
-         gameState: ox
-       } = (0, kx.p)(["gameState"]), Cx = (0, ng.h)(), Bx = (0, og.n)(), [ex] = (0, Px.useState)((() => {
-         var xx, px, gx, Zx;
-         return "inGame" === ox ? (0, pp.w)(document, Cx, {
-           rightOfCamera: null !== (xx = null === (px = Bx.rightOfCamera) || void 0 === px ? void 0 : px.icon) && void 0 !== xx ? xx : null,
-           leftEnd: null !== (gx = null === (Zx = Bx.leftEnd) || void 0 === Zx ? void 0 : Zx.icon) && void 0 !== gx ? gx : null
-         }) : pp.d
-       })), Xx = (0, Px.useRef)(null), Dx = (0, Px.useRef)(null), Jx = function(xx) {
-         const [px, gx] = (0, Px.useState)((() => .4 * window.innerHeight));
-         return (0, Px.useLayoutEffect)((() => {
-           var px;
- ... (108 more removed lines; see GitHub link above)
+         let lJ = .6 - eP * eP - dP * dP - KP * KP - BP * BP;
+         if (lJ < 0) SP = 0;
+         else {
+           const PP = fP[AJ + iP + fP[fJ + WP + fP[sJ + mP + fP[SJ + OP]]]] % 32 * 4;
+           lJ *= lJ, SP = lJ * lJ * (IP[PP] * eP + IP[PP + 1] * dP + IP[PP + 2] * KP + IP[PP + 3] * BP)
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2653-L2964` → after: `L682-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L682-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L682-L686) · [Before (L2653-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2653-L2964)

```diff
-       };
-       return (0, qx.jsxs)("div", {
-         ref: Dx,
-         className: "HudLayoutSettings",
-         children: [(0, qx.jsxs)("div", {
-           ref: ix,
-           className: "HudLayoutBody",
-           children: [(0, qx.jsx)("div", {
-             className: "HudLayoutOrientation",
-             children: xx("landscape" === Ux ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
-           }), (0, qx.jsx)(qg, {
-             preview: {
-               layout: px,
-               orientation: Ux,
-               selected: Fx,
-               onSelect: Nx,
- ... (296 more removed lines; see GitHub link above)
+         let wJ = .6 - QP * QP - CP * CP - MP * MP - UP * UP;
+         if (wJ < 0) wP = 0;
+         else {
+           const PP = fP[AJ + rP + fP[fJ + XP + fP[sJ + oP + fP[SJ + NP]]]] % 32 * 4;
+           wJ *= wJ, wP = wJ * wJ * (IP[PP] * QP + IP[PP + 1] * CP + IP[PP + 2] * MP + IP[PP + 3] * UP)
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2966-L3408` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L688-L692) · [Before (L2966-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L2966-L3408)

```diff
-       }), [px, Fx, fx]), (0, qx.jsxs)("div", {
-         className: "ControlRow QuickChatPhraseRow",
-         children: [(0, qx.jsx)(Wg.d, {
-           domRef: kx,
-           className: "QuickChatPhraseInput",
-           defaultValue: fx,
-           maxLength: xp.xd,
-           ariaLabel: bx("quickChat:phraseNumber", {
-             number: gx
-           }),
-           onEnter: () => {
-             var xx;
-             null === (xx = kx.current) || void 0 === xx || xx.blur()
-           },
-           onBlur: () => {
-             var xx;
- ... (427 more removed lines; see GitHub link above)
+         let IJ = .6 - tP * tP - bP * bP - VP * VP - EP * EP;
+         if (IJ < 0) gP = 0;
+         else {
+           const PP = fP[AJ + cP + fP[fJ + FP + fP[sJ + kP + fP[SJ + qP]]]] % 32 * 4;
+           IJ *= IJ, gP = IJ * IJ * (IP[PP] * tP + IP[PP + 1] * bP + IP[PP + 2] * VP + IP[PP + 3] * EP)
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L3410-L3422` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L694-L698) · [Before (L3410-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L3410-L3422)

```diff
-       },
-       zx = ["text", "search", "url", "email", "tel", "password", "number"],
-       kx = xx => !(!(0, Px.c)(xx) || xx.isContentEditable || xx.hasAttribute("data-pad-no-osk")) && (xx instanceof HTMLTextAreaElement || xx instanceof HTMLInputElement && zx.includes(xx.type)),
-       sx = xx => null !== xx.selectionStart,
-       ax = xx => {
-         var px, gx;
-         const {
-           value: Zx
-         } = xx;
-         return {
-           value: Zx,
-           start: null !== (px = xx.selectionStart) && void 0 !== px ? px : Zx.length,
-           end: null !== (gx = xx.selectionEnd) && void 0 !== gx ? gx : Zx.length
+         let gJ = .6 - uP * uP - PJ * PJ - JJ * JJ - RJ * RJ;
+         if (gJ < 0) jP = 0;
+         else {
+           const PP = fP[AJ + 1 + fP[fJ + 1 + fP[sJ + 1 + fP[SJ + 1]]]] % 32 * 4;
+           gJ *= gJ, jP = gJ * gJ * (IP[PP] * uP + IP[PP + 1] * PJ + IP[PP + 2] * JJ + IP[PP + 3] * RJ)
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L3424-L3486` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/183.js#L700) · [Before (L3424-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/183.js#L3424-L3486)

```diff
-       },
-       wx = (xx, px, gx) => {
-         if (xx.readOnly) return;
-         const Px = xx instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
-         Object.getOwnPropertyDescriptor(Px, "value").set.call(xx, px.value), sx(xx) && xx.setSelectionRange(px.start, px.end), (0, Zx.f)(xx, new InputEvent("input", {
-           bubbles: !0,
-           inputType: gx
-         }))
-       };
-     let Nx = !1;
-     const lx = (xx, px) => !!document.execCommand(xx, !1, px) || (Nx || (Nx = !0, console.warn(`execCommand("${xx}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       Ix = (xx, px) => {
-         lx("insertText", px) || wx(xx, function(xx, px) {
-           let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const Zx = xx.value.slice(0, xx.start),
-             Px = xx.value.slice(xx.end);
- ... (47 more removed lines; see GitHub link above)
+         return 27 * (sP + SP + wP + gP + jP)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L4)

```diff
-   11270: (xx, px, gx) => {
+   11222: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L6-L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L6) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L6-L21)

```diff
-       A: () => Nx,
-       B: () => ax,
-       D: () => fx,
-       G: () => wx,
-       H: () => hx,
-       K: () => nx,
-       L: () => zx,
-       c: () => Px,
-       g: () => Ux,
-       k: () => lx,
-       l: () => bx,
-       p: () => dx,
-       s: () => kx,
-       u: () => qx,
-       v: () => Fx,
-       z: () => vx
+       b: () => GP
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L23-L26` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L8-L11) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L23-L26)

```diff
-     var Zx = gx(11264);
-     const Px = 6,
-       Ux = 4,
-       bx = ["HudMove-inventory", "HudLocked-inventory"];
+     var AP = RP(16),
+       fP = RP(1442),
+       sP = RP(7075),
+       SP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L29` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L14-L32) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L29)

```diff
-       return xx.contains("TouchHotbar") && !xx.contains("TouchHotbarKeysAbove") && !bx.some((px => xx.contains(px)))
+       let {
+         note: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, fP.A)(), {
+         clientEscMenuOptions: GP
+       } = (0, AP.q)(["clientEscMenuOptions"]);
+       return (0, SP.jsx)(sP.c, {
+         label: RP("touchSettings:actionButtons"),
+         checked: GP.touchActionButtons,
+         onClick: PP => {
+           AP.e.setClientEscMenuOptions({
+             touchActionButtons: PP
+           })
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L34-L39` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L77-L78) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L34-L39)

```diff
-         left: px,
-         right: gx,
-         height: Zx,
-         rowTop: bx,
-         besideBottom: Fx,
-         obstacles: fx
+         className: JP,
+         keepPlace: RP
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L41-L48` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L80-L82) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L41-L48)

```diff
-       const zx = fx.filter((xx => xx.left < gx + Px && xx.right > px - Px));
-       let kx = Fx;
-       for (let Px = 0; Px <= zx.length; Px++) {
-         const xx = zx.filter((xx => xx.top < kx + Ux && xx.bottom > kx - Zx - Ux));
-         if (0 === xx.length) break;
-         kx = Math.min(...xx.map((xx => xx.top))) - Ux
-       }
-       return kx === Fx ? null : Math.ceil(bx - kx)
+       return RP ? (0, nP.jsx)("div", {
+         className: lP()(JP, "Placeholder")
+       }) : null
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L53-L56` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L87-L93) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L53-L56)

```diff
-         start: px,
-         end: gx,
-         width: Zx,
-         zoneRight: Ux
+         id: JP,
+         elements: RP,
+         actionButtons: fP,
+         keyNames: sP,
+         className: SP,
+         keepPlace: GP,
+         onHidden: lP
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L58-L59` → after: `L95-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L95-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L95-L115) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L58-L59)

```diff
-       const bx = Math.max(0, Math.floor(gx - px - Zx));
-       return null === Ux ? 0 : Math.min(bx, Math.max(0, Math.ceil(Ux + Px - px)))
+       const {
+         t: IP
+       } = (0, AP.A)();
+       if (!XP.g[JP].hide) return (0, nP.jsx)(oP, {
+         className: SP,
+         keepPlace: GP
+       });
+       const gP = (0, aP.u)(RP, JP);
+       return (0, nP.jsx)(wP.O, {
+         className: SP,
+         ariaLabel: IP(gP ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, XP.r)(JP, fP, IP, sP)
+         }),
+         pressed: !gP,
+         onClick: () => {
+           lP(JP, !gP)
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L63-L68` → after: `L119-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L119-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L119-L152) · [Before (L63-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L63-L68)

```diff
-       var px;
-       const gx = xx.querySelector(".JoystickZone"),
-         Zx = null === gx || void 0 === gx ? void 0 : gx.getBoundingClientRect();
-       if (!gx || !Zx || 0 === Zx.width) return null;
-       const Px = null === (px = gx.parentElement) || void 0 === px ? void 0 : px.getBoundingClientRect();
-       return Px && Px.width > 0 ? Math.min(Zx.right, Px.left + Px.width * sx) : Zx.right
+       let {
+         id: JP,
+         elements: RP,
+         actionButtons: fP,
+         keyNames: sP,
+         className: SP,
+         keepPlace: GP,
+         onlyWhenMoved: lP,
+         locked: IP,
+         onReset: gP
+       } = PP;
+       const {
+         t: jP
+       } = (0, AP.A)(), vP = XP.g[JP], yP = (0, aP.O)(RP[JP]);
+       return !vP.move && !vP.scale || lP && yP ? (0, nP.jsx)(oP, {
+         className: SP,
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L73-L84` → after: `L156-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L156-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L156-L189) · [Before (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L73-L84)

```diff
-       return Array.from(xx.children).filter((xx => !xx.classList.contains("HotBarRow")))
-     }
- 
-     function wx(xx, px, gx, Zx) {
-       let Px = xx;
-       for (let Ux = 0; Ux < px.length; Ux++) {
-         const xx = gx(Px),
-           Ux = px.filter((px => px.left < xx.right && px.right > xx.left && px.top < xx.bottom && px.bottom > xx.top));
-         if (0 === Ux.length) break;
-         Px = Zx(Math.min(...Ux.map((xx => xx.top))))
-       }
-       return Px
+       let {
+         id: JP,
+         actionButtons: RP,
+         keyNames: fP,
+         className: sP,
+         keepPlace: SP,
+         locked: GP,
+         lockable: lP,
+         onLocked: IP
+       } = PP;
+       const {
+         t: gP
+       } = (0, AP.A)();
+       return lP || GP ? (0, nP.jsx)(wP.O, {
+         className: sP,
+         ariaLabel: gP(GP ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L88-L98` → after: `L193-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L193-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L193-L218) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L88-L98)

```diff
-       return function(xx) {
-         const px = [],
-           gx = (xx, Zx) => {
-             const Px = xx.getBoundingClientRect();
-             if (Px.width > 0 && Px.height > 0) px.push(xx);
-             else if (Zx < 2)
-               for (const px of Array.from(xx.children)) gx(px, Zx + 1)
-           };
-         for (const Zx of xx) gx(Zx, 0);
-         return px
-       }(ax(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(lx)))
+       let {
+         className: JP,
+         open: RP,
+         name: fP,
+         onToggle: sP
+       } = PP;
+       const {
+         t: SP
+       } = (0, AP.A)();
+       return (0, nP.jsx)(wP.O, {
+         className: JP,
+         ariaLabel: SP(RP ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: fP
+         }),
+         pressed: RP,
+         analyticsClick: {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L103-L115` → after: `L221-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L221-L225) · [Before (L103-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L103-L115)

```diff
-     function cx(xx, px, gx) {
-       const Zx = (xx.top + xx.bottom) / 2;
-       let Px = xx.bottom;
-       for (let bx = 0; bx <= px.length; bx++) {
-         const gx = Px - (xx.bottom - xx.top),
-           Ux = px.filter((px => px.left < xx.right && px.right > xx.left && px.top < Px + Ix && px.bottom > gx));
-         if (0 === Ux.length) break;
-         const bx = Ux.reduce(((xx, px) => px.top < xx.top ? px : xx));
-         if (bx.top < Zx && bx.bottom < xx.bottom) return 0;
-         Px = bx.top - Ix
-       }
-       const Ux = Math.ceil(xx.bottom - Px);
-       return xx.top - Ux < gx ? 0 : Ux
+     function qP(PP, JP) {
+       var RP;
+       PP.contains(document.activeElement) && JP.focus({
+         preventScroll: !0
+       }), null === (RP = (0, OP.f)()) || void 0 === RP || RP.handOverPadFocus(PP, JP)
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L119-L133` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L229-L231) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L119-L133)

```diff
-       const px = xx.querySelector(".BottomMiddleElements"),
-         gx = px ? Array.from(px.querySelectorAll(lx)) : [];
-       if (0 === gx.length || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Px = Array.from(xx.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Zx.e).filter((xx => null !== xx));
-       for (const Zx of gx) {
-         const xx = Zx.getBoundingClientRect(),
-           px = parseFloat(Zx.style.getPropertyValue("--over-keys-lift")) || 0,
-           gx = xx.width > 0 ? cx({
-             left: xx.left,
-             top: xx.top + px,
-             right: xx.right,
-             bottom: xx.bottom + px
-           }, Px, 0) : 0;
-         gx !== px && (0 === gx ? Zx.style.removeProperty("--over-keys-lift") : Zx.style.setProperty("--over-keys-lift", `${gx}px`))
-       }
+       const JP = PP.closest("[data-hud-row]"),
+         RP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".HudElementRowName");
+       return !(!JP || !RP) && (qP(JP, RP), !0)
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L137-L139` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L236) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L137-L139)

```diff
-       var gx;
-       const Zx = null === (gx = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === gx ? void 0 : gx.getBoundingClientRect();
-       return (Zx && Zx.height > 0 ? Zx.top : px) - Ux
+       return "joystick" === PP && !JP
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L143-L147` → after: `L239-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L239-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L239-L295) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L143-L147)

```diff
-     function qx(xx, px, gx, Zx, Px) {
-       const Ux = xx => xx.map((xx => xx.getBoundingClientRect())),
-         bx = fx({
-           ...gx,
-           obstacles: Ux(gx.obstacles.filter((xx => !xx.matches(Yx))))
+     function BP() {
+       const {
+         t: PP
+       } = (0, AP.A)();
+       return (0, nP.jsx)(wP.O, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: PP => {
+           const JP = PP.currentTarget;
+           if (!eP(JP)) {
+             const PP = function(PP) {
+               var JP, RP;
+               const AP = [PP.previousElementSibling, PP.nextElementSibling].find((PP => PP instanceof HTMLElement && PP.matches(dP)));
+               return null !== (JP = null !== AP && void 0 !== AP ? AP : null === (RP = PP.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === RP ? void 0 : RP.querySelector(`:is(${dP}):not(.HudFixJoystickButton)`)) && void 0 !== JP ? JP : null
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L149-L162` → after: `L297-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L297-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L297-L314) · [Before (L149-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L149-L162)

```diff
-         Fx = px.ownerDocument.defaultView,
-         zx = `${null===Fx||void 0===Fx?void 0:Fx.innerWidth}x${null===Fx||void 0===Fx?void 0:Fx.innerHeight}:${Zx}:${Math.round(gx.rowTop)}`,
-         kx = xx.get(px),
-         sx = (null === kx || void 0 === kx ? void 0 : kx.at) === zx ? (ax = kx.rise, wx = bx, null === ax ? wx : null === wx ? ax : Math.max(ax, wx)) : bx;
-       var ax, wx;
-       const Nx = fx({
-         ...gx,
-         besideBottom: null === sx ? gx.besideBottom : gx.rowTop - sx,
-         obstacles: Ux(gx.obstacles)
-       });
-       return Px && xx.set(px, {
-         at: zx,
-         rise: sx
-       }), null !== Nx && void 0 !== Nx ? Nx : sx
+         ...RJ(JP),
+         children: [wP && (0, nP.jsx)("div", {
+           ref: IP,
+           className: lP()("TouchKey", {
+             Labelled: wP.classList.contains("Labelled")
+           })
+         }), !wP && (0, nP.jsxs)("div", {
+           className: lP()("TouchKey", {
+             Labelled: void 0 !== sP
+           }),
+           children: [AP && (0, nP.jsx)(rP.b, {
+             name: AP
+           }), void 0 !== sP && (0, nP.jsx)("span", {
+             className: "TouchKeyLabel",
+             children: sP
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L165-L167` → after: `L317-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L317-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L317-L330) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L165-L167)

```diff
-     function hx(xx, px, gx, Zx) {
-       var Px;
-       return (null === px || void 0 === px ? void 0 : px.shift) !== gx.shift && xx.style.setProperty(Zx.shift, `${gx.shift}px`), (null === px || void 0 === px ? void 0 : px.rise) !== gx.rise && nx(xx, Zx.riseClass, Zx.rise, gx.rise), (null !== (Px = null === px || void 0 === px ? … [truncated]
+     function fJ(PP) {
+       let {
+         item: JP,
+         selected: RP
+       } = PP;
+       const AP = (0, fP.useRef)(null);
+       return (0, fP.useLayoutEffect)((() => {
+         AP.current && (0, JJ.p)(AP.current, JP)
+       }), [JP]), (0, nP.jsx)("div", {
+         ref: AP,
+         className: lP()("InvenItem", {
+           Selected: RP
+         })
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L170-L171` → after: `L347-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L347-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L347-L371) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L170-L171)

```diff
-     function nx(xx, px, gx, Zx) {
-       xx.classList.toggle(px, null !== Zx), null === Zx ? xx.style.removeProperty(gx) : xx.style.setProperty(gx, `${Zx}px`)
+     function GJ(PP) {
+       let {
+         id: JP,
+         hidden: RP,
+         parked: AP,
+         unslotted: fP = !1
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: lP()("TopRightIcon", EP.o[JP], {
+           HudPreviewGhost: RP.has(JP),
+           [VP.d]: void 0 !== AP,
+           [VP.g]: fP
+         }),
+         ...SJ(AP),
+         children: (0, nP.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L186-L195` → after: `L374-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L374-L428) · [Before (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L186-L195)

```diff
-     function zx(xx, px) {
-       const gx = xx.getBoundingClientRect();
-       if (0 === gx.width) return null;
-       const Zx = [gx, ...Array.from(xx.children).filter((xx => !(xx => px.contains(xx.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(xx))).map((xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0))];
-       return {
-         left: Math.min(...Zx.map((xx => xx.left))),
-         top: Math.min(...Zx.map((xx => xx.top))),
-         right: Math.max(...Zx.map((xx => xx.right))),
-         bottom: Math.max(...Zx.map((xx => xx.bottom)))
-       }
+     function lJ(PP) {
+       let {
+         portraitPhone: JP,
+         icons: RP,
+         pinnedIcons: AP,
+         hidden: sP,
+         moved: SP,
+         trayState: GP
+       } = PP;
+       const wP = JP ? (0, VP.G)(RP) : [],
+         IP = RP.filter((PP => "settings" === PP)),
+         gP = RP.filter((PP => "settings" !== PP && !wP.includes(PP))).reverse(),
+         jP = wP.length > 0 && "gone" === GP,
+         vP = [...IP, ...jP ? ["tray"] : [], ...gP].filter((PP => "tray" === PP || sP.has(PP) && !SP.has(PP))),
+         yP = PP => {
+           const JP = vP.indexOf(PP);
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L199` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L432-L446) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L199)

```diff
-       sx(xx) && sx(xx)
+       let {
+         icon: JP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: "TopRightIcon",
+         children: (0, nP.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, nP.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, nP.jsx)(rP.b, {
+               name: JP
+             })
+           })
+         })
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L203-L252` → after: `L450-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L450-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L450-L467) · [Before (L203-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L203-L252)

```diff
-       var px, gx, kx;
-       const sx = xx.documentElement.classList;
-       if (!sx.contains("TouchHotbar") || !sx.contains("TouchHotbarKeysAbove") || Zx.l.some((xx => sx.contains(xx))) || !1 !== (null === (px = xx.defaultView) || void 0 === px || null === (gx = px.matchMedia) || void 0 === gx ? void 0 : gx.call(px, fx).matches)) return !1;
-       const ax = xx.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-         wx = null === ax || void 0 === ax ? void 0 : ax.closest(".BottomMiddleElements"),
-         Nx = null === ax || void 0 === ax ? void 0 : ax.parentElement,
-         lx = null === Nx || void 0 === Nx ? void 0 : Nx.querySelector(".HotBarGameItemsContainer");
-       if (!ax || !wx || !Nx || !lx || wx.classList.contains("TouchInventoryOpen") || ax.querySelector("[data-pressing]")) return !1;
-       const Ix = zx(ax, sx),
-         cx = bx.get(wx),
-         vx = {
-           shift: 0,
-           rise: null
-         };
-       let dx = 0;
-       if (Ix) {
- ... (34 more removed lines; see GitHub link above)
+       let {
+         next: JP,
+         hidden: RP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: lP()("HotBarArrow", JP ? "Next" : "Previous", {
+           HudPreviewGhost: RP
+         }),
+         ...RJ("arrows"),
+         children: (0, nP.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           children: (0, nP.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, nP.jsx)(rP.b, {
+               name: JP ? "caret-right" : "caret-left"
+             })
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L255-L272` → after: `L470-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L470-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L470-L534) · [Before (L255-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L255-L272)

```diff
-   },
-   11255: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Lx,
-       g: () => ex
-     });
-     var Zx = gx(74),
-       Px = gx(32),
-       Ux = gx(11245),
-       bx = gx(3995),
-       Fx = gx(11264),
-       fx = gx(5451),
-       zx = gx(1363),
-       kx = gx(11270),
-       sx = gx(11273);
-     const ax = 8,
- ... (2 more removed lines; see GitHub link above)
+ 
+     function gJ() {
+       return (0, nP.jsx)("div", {
+         className: "SocialBarContainer",
+         children: (0, nP.jsx)("div", {
+           className: "SocialBarOuter",
+           children: (0, nP.jsx)("div", {
+             className: "SocialBar",
+             children: (0, nP.jsx)("div", {
+               className: "CondensedSocialBarInner",
+               children: (0, nP.jsx)("div", {
+                 className: "CondensedSectionsContainer",
+                 children: (0, nP.jsxs)("div", {
+                   className: "CondensedSections",
+                   children: [(0, nP.jsxs)("div", {
+                     className: "CondensedSection CondensedSectionFriendRequests",
+ ... (49 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L275-L300` → after: `L537-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L537-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L537-L545) · [Before (L275-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L275-L300)

```diff
-       var px, gx, Zx, Px;
-       const Ux = xx.querySelector(".BottomMiddleElements"),
-         bx = null === Ux || void 0 === Ux || null === (px = Ux.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === px ? void 0 : px.getBoundingClientRect();
-       if (!Ux || !bx || 0 === bx.width || Ux.classList.contains("TouchInventoryOpen")) return;
-       const fx = null === (gx = Ux.querySelector(":scope > .AuraBarWrapper")) || void 0 === gx ? void 0 : gx.getBoundingClientRect(),
-         zx = parseFloat(null !== (Zx = null === (Px = xx.defaultView) || void 0 === Px ? void 0 : Px.getComputedStyle(xx.documentElement).fontSize) && void 0 !== Zx ? Zx : "") || 16,
-         sx = [...(0, kx.A)(Ux), ...Array.from(Ux.querySelectorAll(kx.k)), ...Array.from(Ux.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((xx => xx.classList.contains("TouchInventoryKey") ? (0, Fx.e)(xx) : xx.getBoundingClientRect())).filter((xx => null !== x … [truncated]
-         lx = fx && fx.height > 0 ? null : function(xx) {
-           let {
-             slotsLeft: px,
-             slotsRight: gx,
-             slotsTop: Zx,
-             reach: Px,
-             minRoom: Ux,
-             boxes: bx
-           } = xx, Fx = gx + ax;
- ... (10 more removed lines; see GitHub link above)
+       let {
+         ghost: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, AP.A)();
+       return (0, nP.jsx)("div", {
+         className: lP()("EffectInfosWrapper", {
+           HudPreviewGhost: JP
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L302-L303` → after: `L547-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L547-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L547-L582) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L302-L303)

```diff
-         Ix = null === lx ? "" : `${lx}px`;
-       Ux.style.getPropertyValue("--selected-name-room") !== Ix && (0, kx.K)(Ux, "NameOverSlots", "--selected-name-room", lx)
+         ...RJ("effects"),
+         children: jJ.map((PP => {
+           let {
+             icon: JP,
+             labelKey: AP,
+             level: fP,
+             leftMs: sP
+           } = PP;
+           return (0, nP.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, nP.jsx)("span", {
+               className: "EffectInfoIcon HudPreviewEffectIcon",
+               children: (0, nP.jsx)(rP.b, {
+                 name: JP
+               })
+             }), (0, nP.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L305` → after: `L584-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L584-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L584-L605) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L305)

```diff
-     var Ix = gx(11280);
+     const yJ = {
+         J: "JumpKey",
+         C: "CrouchKey"
+       },
+       zJ = {
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
+         },
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
+         }
+       },
+       pJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       xJ = {
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L308-L311` → after: `L608-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L608-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L608-L625) · [Before (L308-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L308-L311)

```diff
-       var px, gx, Zx, Px;
-       let Ux = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : px => (0, kx.D)({
-         ...xx,
-         ...px
+       let {
+         presence: JP,
+         portraitPhone: RP,
+         hidden: fP,
+         actionButtons: sP,
+         joystickFixed: SP,
+         keysAbove: GP,
+         auraBar: wP,
+         trayState: IP,
+         moved: jP
+       } = PP;
+       const {
+         t: vP
+       } = (0, AP.A)(), {
+         faces: yP,
+         items: zP
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L313-L329` → after: `L627-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L627-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L627-L641) · [Before (L313-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L313-L329)

```diff
-       if (xx.shopMoved) {
-         const px = (0, kx.L)({
-             start: xx.slotsLeft,
-             end: xx.slotsRight,
-             width: xx.width,
-             zoneRight: xx.zoneRight
-           }),
-           gx = xx.slotsLeft + px;
-         return {
-           overSlots: !0,
-           shift: px,
-           rise: Ux({
-             overSlots: !0,
-             left: gx,
-             right: gx + xx.width,
-             height: xx.height,
- ... (1 more removed lines; see GitHub link above)
+       return (0, nP.jsxs)("div", {
+         className: "InGameUi HudPreviewInGameUi",
+         children: [(0, nP.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: (0, nP.jsxs)("div", {
+             className: "InGameHeader",
+             children: [(0, nP.jsx)("div", {
+               className: "InGameHeaderLogo",
+               children: "bloxd.io"
+             }), (0, nP.jsx)("div", {
+               className: "InGameHeaderSpacer"
+             }), (0, nP.jsx)("div", {
+               className: "InGameHeaderGameName",
+               children: vP("hudLayout:previewGameName")
+             })]
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L331-L373` → after: `L643-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L643-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L643-L960) · [Before (L331-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L331-L373)

```diff
-         }
-       }
-       const bx = null !== (px = xx.endLift) && void 0 !== px ? px : 0,
-         Fx = Math.min(null !== (gx = xx.roomWidth) && void 0 !== gx ? gx : xx.width, xx.width),
-         fx = Math.min(null !== (Zx = xx.roomHeight) && void 0 !== Zx ? Zx : xx.height, xx.height),
-         zx = bx > 0 || Fx !== xx.width || fx !== xx.height,
-         sx = {
-           overSlots: !1,
-           left: xx.endRight - Fx,
-           right: xx.endRight,
-           height: fx,
-           besideBottom: xx.endBottom,
-           judge: zx
-         },
-         ax = function(xx, px, gx, Zx) {
-           const Px = kx.c;
- ... (27 more removed lines; see GitHub link above)
+         }), (0, nP.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, nP.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, nP.jsxs)("div", {
+               className: "Chat",
+               children: [(0, nP.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [vP("hudLayout:previewChatLine"), vP("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), vP("hudLayout:previewChatJoined", {
+                   name: "Alex"
+                 })].map((PP => (0, nP.jsx)("div", {
+                   className: "MessageWrapper",
+                   children: (0, nP.jsx)("div", {
+                     className: "TextFromServer",
+ ... (302 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L376-L377` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L963-L967) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L376-L377)

```diff
-     function vx(xx, px) {
-       return null === px ? null : Math.min(px, Math.max(0, Math.floor(xx.rowTop - xx.height)))
+     function HJ() {
+       const [PP, JP] = (0, fP.useState)({}), RP = (0, fP.useCallback)((PP => {
+         JP((JP => [...new Set([...Object.keys(JP), ...Object.keys(PP)])].every((RP => JP[RP] === PP[RP])) ? JP : PP))
+       }), []);
+       return [PP, RP]
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L380` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L971) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L380)

```diff
-     function dx(xx, px, gx, Zx) {
+     function nJ(PP) {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L382-L388` → after: `L973-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L973-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L973-L1057) · [Before (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L382-L388)

```diff
-       const Ux = px.right - Math.max(xx.width, qx);
-       return Yx(xx, px, gx, Zx, null !== (Px = xx.keyFaces) && void 0 !== Px ? Px : [], kx.g, (gx => ({
-         left: Ux,
-         top: gx - Math.max(xx.height, qx),
-         right: px.right,
-         bottom: gx
-       })))
+       let {
+         selected: RP,
+         layout: fP,
+         actionButtons: sP,
+         keyNames: SP,
+         overlaps: GP,
+         scaleCaps: IP,
+         joystickFixed: gP,
+         onScale: jP,
+         onHidden: vP,
+         onReset: yP,
+         locked: zP,
+         lockable: pP,
+         onLocked: xP,
+         extra: LP
+       } = PP;
+ ... (69 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L391-L400` → after: `L1073-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1073-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1073-L1128) · [Before (L391-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L391-L400)

```diff
-     function Yx(xx, px, gx, Zx, Px, Ux, bx) {
-       return (0, kx.G)(gx, Px, (gx => bx(null === gx ? px.besideBottom : xx.rowTop - gx)), (gx => {
-         var Px;
-         const bx = gx - Ux;
-         return null !== (Px = Zx({
-           ...px,
-           besideBottom: bx,
-           judge: !0
-         })) && void 0 !== Px ? Px : Math.ceil(xx.rowTop - bx)
-       }))
+     function OJ(PP, JP, RP, AP) {
+       const fP = new Map,
+         sP = new Set,
+         SP = new URL(PP.baseURI).origin,
+         GP = JP => {
+           var RP;
+           if ("LINK" !== JP.nodeName) return !0;
+           const AP = null === (RP = JP.getAttribute("href")) || void 0 === RP ? void 0 : RP.trim();
+           if (!AP) return !1;
+           try {
+             return new URL(AP, PP.baseURI).origin === SP
+           } catch {
+             return !1
+           }
+         };
+       let lP = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L407-L408` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1131-L1138) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L407-L408)

```diff
-     function Lx(xx) {
-       Tx(xx) && Tx(xx), (0, sx.f)(xx), (0, Ix.d)(xx), (0, kx.z)(xx), lx(xx)
+     function rJ(PP, JP, RP) {
+       let {
+         keysAbove: AP
+       } = RP;
+       const fP = [...PP.documentElement.classList].filter((PP => !YJ.has(PP) && !WJ.has(PP))),
+         sP = [...JP.documentElement.classList].filter((PP => WJ.has(PP))),
+         SP = [hJ, aJ.hotbar, aJ.hasShop, aJ.hasBag];
+       AP && SP.push(aJ.keysAbove), JP.documentElement.className = [...fP, ...SP, ...sP].join(" ")
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L411-L481` → after: `L1142-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1142-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1142-L1157) · [Before (L411-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L411-L481)

```diff
-     function Tx(xx) {
-       var px, gx, Zx;
-       const Px = xx.documentElement.classList;
-       if (!(0, kx.v)(Px) || Px.contains("HudMove-shop") && (null === (px = xx.defaultView) || void 0 === px || null === (gx = px.matchMedia) || void 0 === gx || !gx.call(px, zx.e).matches)) return !1;
-       const Ux = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         bx = null === Ux || void 0 === Ux ? void 0 : Ux.parentElement,
-         Fx = null === Ux || void 0 === Ux ? void 0 : Ux.closest(".BottomMiddleElements"),
-         fx = null === Fx || void 0 === Fx ? void 0 : Fx.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!Ux || !bx || !Fx || !fx || Fx.classList.contains("TouchInventoryOpen")) return !1;
-       const sx = Ux.getBoundingClientRect(),
-         ax = function(xx, px) {
-           var gx;
-           const Zx = px.querySelector(".BagKey");
-           if (xx.documentElement.classList.contains("TouchHotbarHasBag") && Zx) {
-             const xx = px.getBoundingClientRect(),
-               gx = Zx.offsetHeight,
- ... (55 more removed lines; see GitHub link above)
+     function oJ(PP, JP, RP, AP, fP) {
+       const sP = (0, aP.C)(RP, AP, "joystick"),
+         SP = (0, EP.J)((0, EP.T)(RP, AP, fP), AP),
+         GP = SP.classes.filter((PP => !iJ.has(PP))),
+         lP = JP.documentElement,
+         wP = RP.hudLayouts[AP].hudSafe,
+         IP = (0, EP.M)(wP, window.innerWidth, window.innerHeight, NJ(), wP ? (0, EP.U)(JP) : 0);
+       (0, EP.X)({
+         ...SP,
+         classes: GP
+       }, {
+         vars: lP,
+         safe: lP,
+         classes: lP
+       }), lP.style.setProperty("--preview-joystick-shift-left", `${IP[3]}px`), lP.style.setProperty("--preview-joystick-shift-bottom", `${IP[2]}px`), lP.style.setProperty("--preview-joystick-scale", String(sP[2])), (0, TJ.g)(lP, JP, RP, AP);
+       for (const gP of XJ) lP.style.setProperty(gP, PP.documentElement.style.getPropertyValue(gP) || "0px")
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L484-L488` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1160-L1161) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L484-L488)

```diff
-     function Cx(xx) {
-       return Array.from(xx.querySelectorAll(Hx)).flatMap((xx => {
-         const px = xx.firstElementChild ? (0, Fx.d)(xx) : null;
-         return px && px.right > px.left && px.bottom > px.top ? [px] : []
-       }))
+     function NJ() {
+       return (0, EP.P)(IP.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L493-L496` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1165) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L493-L496)

```diff
-       return Array.from(xx.querySelectorAll(Hx)).flatMap((xx => {
-         const px = xx.getBoundingClientRect();
-         return px.width > 0 && px.height > 0 ? [(0, Ux.e)(px)] : []
-       }))
+       return (0, EP.x)(NJ(), (0, EP.U)(PP))
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L500-L555` → after: `L1169-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1169-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1169-L1178) · [Before (L500-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L500-L555)

```diff
-       (0, Zx.useLayoutEffect)((() => {
-         var px;
-         const Zx = null === (px = xx.current) || void 0 === px ? void 0 : px.closest(".BottomMiddleElements");
-         if (!Zx || gx) return;
-         const Ux = new ResizeObserver((() => {
-           Nx(!1)
-         }));
-         let Fx = "";
-         const zx = new MutationObserver((xx => {
-             const px = (0, Ix.e)(xx[0].target);
-             px !== Fx && (Fx = px, Nx(!1))
-           })),
-           sx = () => {
-             Ux.disconnect(), zx.disconnect();
-             const xx = document.querySelector(".JoystickZone"),
-               px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".Joystick");
- ... (40 more removed lines; see GitHub link above)
+       const AP = PP.documentElement.style,
+         fP = (0, EP.N)(JP),
+         sP = AP.getPropertyValue(fP);
+       try {
+         return RP((PP => {
+           AP.setProperty(fP, String(PP))
+         }))
+       } finally {
+         "" === sP ? AP.removeProperty(fP) : AP.setProperty(fP, sP)
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L569-L604` → after: `L1181-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1181-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1181-L1204) · [Before (L569-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L569-L604)

```diff
-     function fx(xx, px, gx, Ux) {
-       var bx, Fx;
-       let fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.c;
-       if (!px) return {
-         x: 0,
-         y: 0
-       };
-       const zx = {
-         left: px.left - fx,
-         top: px.top - fx,
-         right: px.right + fx,
-         bottom: px.bottom + fx
-       };
-       if (!(0, Zx.j)(xx, zx, 0)) return {
-         x: 0,
-         y: 0
- ... (20 more removed lines; see GitHub link above)
+     function kJ(PP, JP) {
+       const [RP, AP] = FJ(PP, "hotbar", (JP => {
+         const RP = RP => {
+           var AP, fP;
+           return JP(RP), null !== (AP = null === (fP = PP.querySelector(".HotBarGameItemsContainer")) || void 0 === fP ? void 0 : fP.getBoundingClientRect().width) && void 0 !== AP ? AP : 0
+         };
+         return [RP(1), RP(aP.k)]
+       }));
+       return RP <= 0 ? aP.k : Math.min(aP.k, Math.max(1, Math.floor(AP / RP / JP + 1e-6) * JP))
+     }
+     const qJ = 3,
+       eJ = .5,
+       dJ = PP => PP.right - PP.left;
+     const KJ = (PP, JP) => Math.abs((0, tP.e)(PP).x - (0, tP.e)(JP).x) + Math.abs((0, tP.e)(PP).y - (0, tP.e)(JP).y) + Math.abs(dJ(PP) - dJ(JP));
+ 
+     function BJ(PP, JP, RP, AP, fP) {
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L607` → after: `L1216-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1216-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1216-L1219) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L607)

```diff
-           return px.left >= gx.left && px.top >= gx.top && px.right <= gx.right && px.bottom <= gx.bottom
+           return JP && {
+             ...JP,
+             boxes: IP(JP.boxes)
+           }
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L609-L638` → after: `L1221-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1221-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1221-L1257) · [Before (L609-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L609-L638)

```diff
-         wx = null !== (bx = null !== (Fx = kx.find((xx => ax(xx) && (xx => !Ux.some((px => (0, Zx.j)(sx(xx), px, 0))))(xx)))) && void 0 !== Fx ? Fx : kx.find(ax)) && void 0 !== bx ? bx : kx[0];
-       return {
-         x: Math.round(wx.x),
-         y: Math.round(wx.y)
-       }
-     }
- 
-     function zx(xx, px, gx, Ux) {
-       let bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.c;
-       if (!px || !(0, Zx.j)(xx, {
-           left: px.left - bx,
-           top: px.top - bx,
-           right: px.right + bx,
-           bottom: px.bottom + bx
-         }, 0)) return {
-         x: 0,
- ... (14 more removed lines; see GitHub link above)
+         vP = GP ? {
+           ...GP,
+           boxes: IP(GP.boxes)
+         } : jP(PP),
+         yP = vP && jP(JP);
+       if (!vP || !yP) return JP;
+       const zP = vP.boxes;
+       let pP = yP.boxes;
+       const xP = vP.keysAbove !== yP.keysAbove,
+         LP = xP || Boolean(vP.shopAlone) !== Boolean(yP.shopAlone),
+         HP = new Set(lP.filter((PP => !(0, XP.s)(PP) || !("bag" === PP ? xP : LP))));
+       let ZP = JP;
+       for (let TP = 0; TP < SP && HP.size > 0; TP++) {
+         var nP, DP;
+         const PP = new Map;
+         for (const JP of HP) {
+ ... (21 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L644-L654` → after: `L1262-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1262-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1262-L1269) · [Before (L644-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L644-L654)

```diff
-     function ax(xx, px) {
-       var gx;
-       const Zx = `${px.x},${px.y}`;
-       if ((null !== (gx = kx.get(xx)) && void 0 !== gx ? gx : "0,0") !== Zx) {
-         kx.set(xx, Zx);
-         for (const [gx, Px] of [
-             [sx[0], 0 === px.x ? "" : `${px.x}px`],
-             [sx[1], 0 === px.y ? "" : `${px.y}px`],
-             [sx[2], "0,0" === Zx ? "" : "1"]
-           ]) "" === Px ? xx.style.removeProperty(gx) : xx.style.setProperty(gx, Px)
-       }
+     function QJ(PP, JP, RP, AP, fP) {
+       let [sP, SP, GP] = JP;
+       const lP = aP.v[PP],
+         wP = {};
+       lP.scale && dJ(AP) > 0 && Math.abs(dJ(RP) - dJ(AP)) > eJ && (wP.scale = Math.max(aP.m, Math.min(aP.k, GP * dJ(RP) / dJ(AP))));
+       const IP = (0, tP.e)(RP).x - (0, tP.e)(AP).x,
+         gP = (0, tP.e)(RP).y - (0, tP.e)(AP).y;
+       return lP.move && (Math.abs(IP) > eJ || Math.abs(gP) > eJ) && (wP.dx = sP + IP / fP.width, wP.dy = SP + gP / fP.height), void 0 === wP.scale && void 0 === wP.dx ? null : wP
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L656` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1271) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L656)

```diff
-     const wx = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+     let CJ = 0;
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L658-L663` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1273-L1274) · [Before (L658-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L658-L663)

```diff
-     function Nx(xx) {
-       const {
-         classList: px,
-         style: gx
-       } = xx, Zx = px.contains("Resting") || px.contains("AutorunHome");
-       return [px.contains("Resting"), Zx, gx.display, gx.width, Zx ? gx.transform : "" !== gx.transform].join("|")
+     function MJ() {
+       return CJ > 0
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L667-L705` → after: `L1284-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1284-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1284-L1312) · [Before (L667-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L667-L705)

```diff
-       var px;
-       const gx = xx.documentElement.classList,
-         Zx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         kx = null === Zx || void 0 === Zx ? void 0 : Zx.closest(".BottomMiddleElements"),
-         sx = null !== kx && void 0 !== kx ? kx : xx.querySelector(".BottomMiddleElements"),
-         Nx = xx.defaultView,
-         lx = (0, Px.v)(gx) && !gx.contains("HudMove-shop");
-       if (!Zx || !kx || !Nx || !gx.contains("TouchHotbar") || !lx && (!gx.contains("TouchHotbarKeysAbove") || !0 !== (null === (px = Nx.matchMedia) || void 0 === px ? void 0 : px.call(Nx, Ux.e).matches)) || "hidden" === getComputedStyle(Zx).visibility) return void(sx && ax(sx, {
-         x: 0,
-         y: 0
-       }));
-       if (Zx.closest(".InventoryOpen") || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Ix = function(xx, px) {
-         const gx = xx.querySelector(".JoystickZone .Joystick"),
-           Zx = null === gx || void 0 === gx ? void 0 : gx.closest(".JoystickZone");
-         if (!gx || !Zx) return null;
- ... (23 more removed lines; see GitHub link above)
+       let {
+         preview: JP,
+         stageRef: RP,
+         ringRef: AP,
+         centreLineRef: sP,
+         snapCentre: SP,
+         ready: GP,
+         measure: lP,
+         k: wP,
+         viewport: IP,
+         boxes: gP,
+         pieces: jP,
+         selected: vP,
+         insets: yP,
+         layout: zP,
+         canMove: pP,
+ ... (13 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L707-L710` → after: `L1314-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1314-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1314-L1323) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L707-L710)

```diff
-             left: Px,
-             top: Ux,
-             right: Px + Zx,
-             bottom: Ux + Zx
+             skew: {
+               x: AP.x - RP.x - fP,
+               y: AP.y - RP.y - sP
+             },
+             box: {
+               left: RP.x - SP / 2,
+               top: RP.y - GP / 2,
+               right: RP.x + SP / 2,
+               bottom: RP.y + GP / 2
+             }
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L712-L714` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1325-L1326) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L712-L714)

```diff
-         }(gx, fx) : null;
-         if (zx) return zx;
-         if ("drawn" === Fx) {
+         },
+         DP = (PP, RP) => {
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L716-L732` → after: `L1328-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1328-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1328-L1483) · [Before (L716-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L716-L732)

```diff
-           const xx = (null !== (kx = gx.querySelector(".JoystickBase")) && void 0 !== kx ? kx : gx).getBoundingClientRect();
-           return xx.width > 0 ? {
-             left: xx.left,
-             top: xx.top,
-             right: xx.right,
-             bottom: xx.bottom
-           } : null
-         }
-         const sx = parseFloat(gx.style.width);
-         if (!(sx > 0)) return null;
-         const ax = fx.left + .15 * px.innerWidth,
-           wx = fx.top + .5 * px.innerHeight;
-         return {
-           left: ax,
-           top: wx,
-           right: ax + sx,
- ... (1 more removed lines; see GitHub link above)
+           const SP = HP.current;
+           if (!SP || SP.pointerId !== PP.pointerId) return;
+           HP.current = null, null === (fP = sP.current) || void 0 === fP || fP.classList.remove("Shown", "Snapped");
+           const GP = AP.current;
+           if (GP && null !== SP.ringStyle && GP.setAttribute("style", SP.ringStyle), RP && SP.moved) {
+             const PP = UJ(SP.to) ? null : lP(SP.id),
+               JP = PP ? (0, tP.G)(PP, (0, tP.C)(IP.width, IP.height, yP)) : {
+                 x: 0,
+                 y: 0
+               },
+               RP = {
+                 dx: SP.to.dx + JP.x / IP.width,
+                 dy: SP.to.dy + JP.y / IP.height
+               },
+               AP = UJ(SP.to) ? RP : bJ(RP);
+             LP(SP.id, AP.dx, AP.dy)
+ ... (140 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L734-L771` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1485) · [Before (L734-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L734-L771)

```diff
-       }(xx, Nx);
-       if ("hold" === Ix) return;
-       ax(kx, {
-         x: 0,
-         y: 0
-       });
-       const cx = Zx.getBoundingClientRect();
-       if (0 === cx.width) return;
-       const vx = {
-           left: Math.min(cx.left, cx.right - Fx),
-           top: Math.min(cx.top, cx.bottom - Fx),
-           right: cx.right,
-           bottom: cx.bottom
-         },
-         dx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
-         Yx = dx && "hidden" !== getComputedStyle(dx).visibility ? dx.getBoundingClientRect() : null,
- ... (22 more removed lines; see GitHub link above)
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L773-L786` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1487-L1488) · [Before (L773-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L773-L786)

```diff
-   },
-   11264: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => ax,
-       e: () => sx,
-       g: () => lx
-     });
-     var Zx = gx(74),
-       Px = gx(32),
-       Ux = gx(11245),
-       bx = gx(3995),
-       Fx = gx(11252),
-       fx = gx(11248),
-       zx = gx(5451);
+     var EJ = RP(11269),
+       uJ = RP(11284);
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L788-L790` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1490-L1491) · [Before (L788-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L788-L790)

```diff
-     function kx(xx) {
-       const px = xx.getBoundingClientRect();
-       return px.width > 0 && px.height > 0 ? (0, Ux.e)(px) : null
+     function PR(PP, JP) {
+       return Object.keys(PP).filter((PP => PP !== JP)).map((JP => PP[JP]))
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L794-L797` → after: `L1495-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1495-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1495-L1501) · [Before (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L794-L797)

```diff
-       if (xx.classList.contains("TouchInventoryKey") && xx.classList.contains("Hidden")) return null;
-       const px = xx.ownerDocument.documentElement.classList,
-         gx = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== gx && (px.contains(gx) || px.contains("HudHide-inventory")) ? null : kx(xx)
+       return PP.map((PP => {
+         let {
+           id: JP,
+           box: RP
+         } = PP;
+         return `${JP}:${RP.left},${RP.top},${RP.right},${RP.bottom}`
+       })).join(";")
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L801-L812` → after: `L1505-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1505-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1505-L1514) · [Before (L801-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L801-L812)

```diff
-       const px = kx(xx),
-         gx = xx.firstElementChild;
-       if (null === px) return null;
-       const {
-         x: Zx,
-         y: Px
-       } = (0, Ux.b)(px), bx = gx.offsetWidth / 2, Fx = gx.offsetHeight / 2;
-       return {
-         left: Zx - bx,
-         top: Px - Fx,
-         right: Zx + bx,
-         bottom: Px + Fx
+       const JP = [],
+         RP = JP => (0, aP.R)(JP) && !PP.documentElement.classList.contains((0, EP.K)(JP));
+       for (const GP of PP.querySelectorAll(`[${XP.d}]`)) {
+         if (GP.matches(".TouchInventoryKey.Hidden")) continue;
+         const PP = RP(GP.getAttribute(XP.d)) ? GP.querySelector(".ScaleOnHover") : null,
+           AP = (null !== PP && void 0 !== PP ? PP : GP).getBoundingClientRect();
+         (AP.width > 0 || AP.height > 0) && JP.push({
+           id: GP.getAttribute(XP.d),
+           box: (0, tP.j)(AP)
+         })
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L814-L832` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1516) · [Before (L814-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L814-L832)

```diff
-     }
-     const wx = `.TouchInventoryKey, .TouchSprintKey, ${bx.e}`;
- 
-     function Nx(xx, px) {
-       const gx = px.map((px => {
-         const gx = xx.ownerDocument.createElement("div");
-         return gx.className = `TouchSlotProbe TouchSlot${px}`, {
-           slot: px,
-           probe: gx
-         }
-       }));
-       xx.append(...gx.map((xx => {
-         let {
-           probe: px
-         } = xx;
-         return px
- ... (3 more removed lines; see GitHub link above)
+       const AP = PP => (0, tP.K)(JP.filter((JP => {
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L834-L835` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1518) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L834-L835)

```diff
-             slot: px,
-             probe: gx
+             id: RP
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L837-L872` → after: `L1520-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1520-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1520-L1538) · [Before (L837-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L837-L872)

```diff
-           return {
-             slot: px,
-             face: kx(gx)
-           }
-         }));
-         if (Zx.every((xx => {
-             let {
-               face: px
-             } = xx;
-             return null === px
-           }))) return null;
-         const Px = [...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !px.some((px => xx.classList.contains(`TouchSlot${px}`))))).map(ax),
-           bx = [...xx.ownerDocument.querySelectorAll(wx)].map(sx);
-         return function(xx, px) {
-           const gx = [...px],
-             Zx = [],
- ... (20 more removed lines; see GitHub link above)
+           return PP(RP)
+         })).map((PP => {
+           let {
+             box: JP
+           } = PP;
+           return JP
+         }))),
+         fP = {};
+       for (const GP of new Set(JP.map((PP => PP.id)))) fP[GP] = AP((PP => PP === GP));
+       for (const [GP, lP] of XP.k) {
+         const PP = AP((PP => lP.has(PP)));
+         PP && (fP[GP] = PP)
+       }
+       const sP = PP.querySelector(".TouchInventoryKeys"),
+         SP = sP ? (0, tP.j)(sP.getBoundingClientRect()) : null;
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L876-L898` → after: `L1542-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1542-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1542-L1563) · [Before (L876-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L876-L898)

```diff
-     function lx(xx, px) {
-       const [gx, Ux] = (0, Zx.useState)((() => (0, Fx.k)(xx)));
-       return (0, Zx.useLayoutEffect)((() => {
-         var gx;
-         const Zx = px.current;
-         if (!Zx) return;
-         const fx = (0, Fx.k)(xx),
-           kx = () => {
-             const xx = Nx(Zx, fx);
-             Ux((px => {
-               const gx = null !== xx && void 0 !== xx ? xx : px.length === fx.length ? px : fx;
-               return gx.join() === px.join() ? px : gx
-             }))
-           };
-         kx(), window.addEventListener("resize", kx);
-         const sx = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(kx);
- ... (7 more removed lines; see GitHub link above)
+     function AR(PP, JP, RP) {
+       const AP = JP.right - JP.left,
+         fP = JP.bottom - JP.top;
+       return FJ(PP, "cluster", (JP => {
+         const sP = RP => {
+             JP(RP);
+             const AP = [...PP.querySelectorAll(`[${XP.d}]:not(.HudPreviewGhost)`)].filter((PP => XP.c.has(PP.getAttribute(XP.d)))).map((PP => (0, tP.j)(PP.getBoundingClientRect()))),
+               fP = (0, tP.K)(AP);
+             return fP ? {
+               w: fP.right - fP.left,
+               h: fP.bottom - fP.top
+             } : null
+           },
+           SP = PP => !PP || PP.w <= AP && PP.h <= fP,
+           GP = sP(1),
+           lP = sP(aP.k);
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L926-L929` → after: `L1567-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1567-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1567-L1574) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L926-L929)

```diff
-       return {
-         x: (xx.left + xx.right) / 2,
-         y: (xx.top + xx.bottom) / 2
-       }
+       rJ(document, PP, {
+         keysAbove: !1
+       });
+       const JP = parseFloat(getComputedStyle(PP.documentElement).getPropertyValue("--touch-hotbar-ends-spare")),
+         RP = Number.isFinite(JP) && JP < 0;
+       return rJ(document, PP, {
+         keysAbove: RP
+       }), (0, EJ.e)(PP), RP
```

#### 58. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L933-L938` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1578-L1579) · [Before (L933-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L933-L938)

```diff
-       return 0 === xx.length ? null : xx.reduce(((xx, px) => ({
-         left: Math.min(xx.left, px.left),
-         top: Math.min(xx.top, px.top),
-         right: Math.max(xx.right, px.right),
-         bottom: Math.max(xx.bottom, px.bottom)
-       })))
+       const JP = PP.querySelector(".TouchInventoryKey.ShopKey");
+       return null !== JP && "1" === getComputedStyle(JP).getPropertyValue("--touch-shop-above").trim()
```

#### 59. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L942-L948` → after: `L1583-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1583-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1583-L1649) · [Before (L942-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L942-L948)

```diff
-       const gx = Math.max(0, (px - (xx.right - xx.left)) / 2),
-         Zx = Math.max(0, (px - (xx.bottom - xx.top)) / 2);
-       return {
-         left: xx.left - gx,
-         top: xx.top - Zx,
-         right: xx.right + gx,
-         bottom: xx.bottom + Zx
+       let {
+         layout: RP,
+         orientation: AP,
+         viewport: sP,
+         replicaKey: SP,
+         joystickFixed: GP,
+         busy: lP
+       } = JP;
+       const [wP, IP] = (0, fP.useState)(null), [gP, jP] = (0, fP.useState)({
+         boxes: {},
+         pieces: []
+       }), [vP, yP] = (0, fP.useState)({
+         top: 0,
+         right: 0,
+         bottom: 0,
+         left: 0
+ ... (51 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L952-L953` → after: `L1654-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1654-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1654-L1695) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L952-L953)

```diff
-     function Fx(xx, px) {
-       return px.x >= xx.left && px.x <= xx.right && px.y >= xx.top && px.y <= xx.bottom
+     function lR(PP, JP, RP, AP, fP) {
+       const sP = RP[PP],
+         SP = (sP.left + sP.right) / 2,
+         GP = (sP.top + sP.bottom) / 2,
+         lP = (7.5 * JP.length + 14) / AP,
+         wP = 18 / AP,
+         IP = {
+           Above: {
+             left: SP - lP / 2,
+             top: sP.top - wP,
+             right: SP + lP / 2,
+             bottom: sP.top
+           },
+           Below: {
+             left: SP - lP / 2,
+             top: sP.bottom,
+ ... (26 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L956-L979` → after: `L1698-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1698-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1698-L1703) · [Before (L956-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L956-L979)

```diff
-     function fx(xx, px, gx) {
-       let Zx = null,
-         Ux = 1 / 0;
-       for (const {
-           id: Px,
-           box: bx
-         }
-         of px) {
-         const px = (bx.right - bx.left) * (bx.bottom - bx.top);
-         Fx(bx, xx) && px < Ux && (Ux = px, Zx = Px)
-       }
-       if (null !== Zx) return Zx;
-       let fx = 1 / 0;
-       for (const {
-           id: zx,
-           box: kx
- ... (8 more removed lines; see GitHub link above)
+     function wR() {
+       const [PP, JP] = (0, MP.d)();
+       return (0, fP.useMemo)((() => ({
+         width: PP,
+         height: JP
+       })), [PP, JP])
```

#### 62. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L982-L988` → after: `L1706-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1706-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L1706-L2016) · [Before (L982-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L982-L988)

```diff
-     function zx(xx, px, gx) {
-       return {
-         left: gx.left,
-         top: gx.top,
-         right: xx - gx.right,
-         bottom: px - gx.bottom
-       }
+     function IR(PP) {
+       var JP;
+       const {
+         layout: RP,
+         orientation: sP,
+         selected: SP,
+         onSelect: GP,
+         onMove: wP,
+         canMove: IP,
+         actionButtons: gP,
+         joystickFixed: jP,
+         presence: vP,
+         keyNames: zP,
+         maxHeight: pP,
+         fill: xP = !1,
+         apiRef: LP
+ ... (295 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L991-L997` → after: `L2021-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2021-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2021-L2165) · [Before (L991-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L991-L997)

```diff
-     function kx(xx, px, gx, Zx) {
-       const Px = (xx, px, gx) => Math.max(Math.min(px, 0), Math.min(Math.max(gx, 0), xx));
-       return {
-         x: Px(px, Zx.left - xx.left, Zx.right - xx.right),
-         y: Px(gx, Zx.top - xx.top, Zx.bottom - xx.bottom)
-       }
-     }
+     function vR(PP) {
+       let {
+         onScale: JP,
+         onHidden: RP,
+         onReset: sP,
+         locked: SP,
+         lockable: GP,
+         onLocked: lP,
+         onClose: IP,
+         ...gP
+       } = PP;
+       const {
+         t: jP
+       } = (0, AP.A)(), vP = (0, fP.useRef)(null);
+       (0, CP.t)("popup", vP, IP),
+       function(PP) {
+ ... (129 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L999-L1006` → after: `L2167-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2167-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2167-L2196) · [Before (L999-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L999-L1006)

```diff
-     function sx(xx, px, gx, Zx, Px) {
-       const Ux = xx.dx * Zx + px,
-         bx = xx.dy * Px + gx,
-         Fx = xx => Math.max(-1, Math.min(1, xx));
-       return {
-         dx: Fx(Ux / Zx),
-         dy: Fx(bx / Px)
-       }
+     function pR(PP) {
+       let {
+         colour: JP,
+         previewApi: RP
+       } = PP;
+       const {
+         t: sP
+       } = (0, AP.A)(), [SP, GP] = (0, fP.useState)(null), lP = (0, fP.useRef)(null), wP = (0, fP.useRef)(), IP = (0, fP.useRef)(!1), gP = (0, fP.useCallback)((() => {
+         clearTimeout(wP.current), null !== lP.current && ((0, aP.V)(lP.current), lP.current = null)
+       }), []);
+       return (0, fP.useEffect)((() => gP), [gP]), (0, nP.jsx)(yR.d, {
+         label: sP("hudLayout:keyColour"),
+         value: null !== SP && void 0 !== SP ? SP : JP,
+         swatches: zR.map((PP => ({
+           colour: PP.colour,
+           label: sP(`hudLayout:keyColour_${PP.name}`)
+ ... (14 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1009-L1010` → after: `L2200-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2200-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2200-L2225) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1009-L1010)

```diff
-     function ax(xx, px, gx, Zx) {
-       return px <= 0 || gx <= 0 ? 1 : Math.max(.05, Math.min(1, xx / px, Zx / gx))
+     function LR(PP) {
+       let {
+         info: JP,
+         tuple: RP,
+         props: fP
+       } = PP;
+       const {
+         t: sP
+       } = (0, AP.A)();
+       return (0, nP.jsx)(vP.h, {
+         name: sP("hudLayout:size"),
+         min: aP.m,
+         max: aP.k,
+         step: ZJ,
+         initValue: RP[2],
+         disabled: fP.locked.has(JP.id),
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1013-L1014` → after: `L2228-L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2228-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2228-L2367) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1013-L1014)

```diff
-     function wx(xx, px, gx) {
-       return Math.min(xx.right, px.right) - Math.max(xx.left, px.left) > gx && Math.min(xx.bottom, px.bottom) - Math.max(xx.top, px.top) > gx
+     function HR(PP) {
+       const {
+         t: JP
+       } = (0, AP.A)(), {
+         present: RP,
+         elements: sP,
+         selected: SP,
+         onSelect: GP,
+         onHidden: wP,
+         onReset: IP,
+         note: gP,
+         actionButtons: jP,
+         keyNames: vP,
+         sizeBesidePreview: yP,
+         locked: zP,
+         lockable: pP,
+ ... (124 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1017-L1022` → after: `L2370-L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2370-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2370-L2433) · [Before (L1017-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1017-L1022)

```diff
-     function Nx(xx, px) {
-       const gx = (xx, px, gx, Zx) => px - xx > Zx - gx ? gx - xx > px - Zx ? Zx - px : gx - xx : xx < gx ? gx - xx : px > Zx ? Zx - px : 0;
-       return {
-         x: gx(xx.left, xx.right, px.left, px.right),
-         y: gx(xx.top, xx.bottom, px.top, px.bottom)
-       }
+     function ZR(PP) {
+       let {
+         preview: JP,
+         quick: RP,
+         onFullScreen: sP,
+         resting: SP,
+         onSidePanel: GP
+       } = PP;
+       const {
+         t: lP
+       } = (0, AP.A)(), IP = wR(), gP = (0, fP.useRef)(null), {
+         width: jP
+       } = (0, UP.b)(gP), vP = Math.floor(IP.width * Math.min(1, JP.maxHeight / IP.height)), yP = jP - vP - 12, zP = yP >= 130, pP = jP > 0;
+       (0, fP.useEffect)((() => {
+         pP && GP(zP)
+       }), [pP, zP, GP]);
+ ... (48 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1026-L1031` → after: `L2444-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2444-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2444-L2445) · [Before (L1026-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1026-L1031)

```diff
-       return wx(xx, {
-         left: 0,
-         top: 0,
-         right: px,
-         bottom: gx
-       }, 0)
+       const [AP, fP, sP, SP] = PP;
+       return "sides" === JP ? [AP, RP, sP, RP] : [RP, fP, RP, SP]
```

#### 69. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1034` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2450) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1034)

```diff
-     function Ix(xx, px) {
+     function WR(PP) {
```

#### 70. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1036-L1044` → after: `L2452-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2452-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2452-L2497) · [Before (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1036-L1044)

```diff
-         avoid: gx = null,
-         bounds: Zx = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Px = 0, Ux = 1 / 0;
-       return xx.forEach(((xx, bx) => {
-         const Fx = px.filter((px => wx(xx, px, 0))).length,
-           fx = null !== Zx && (xx.left < Zx.left || xx.top < Zx.top || xx.right > Zx.right || xx.bottom > Zx.bottom),
-           zx = Fx + (gx && wx(xx, gx, 0) ? 1e3 : 0) + (fx ? 1e6 : 0);
-         zx < Ux && (Px = bx, Ux = zx)
-       })), Px
+         safe: JP,
+         onPreview: RP,
+         onCommit: sP
+       } = PP;
+       const {
+         t: SP
+       } = (0, AP.A)(), GP = (0, EP.B)(null !== JP && void 0 !== JP ? JP : YR, window.innerWidth, window.innerHeight, cJ(document).map(Math.round)), lP = (0, fP.useRef)(null !== JP && void 0 !== JP ? JP : YR);
+       lP.current = null !== JP && void 0 !== JP ? JP : YR;
+       const IP = PP => {
+         const JP = Math.min(hR(PP), "sides" === PP ? Math.max(GP[1], GP[3]) : Math.max(GP[0], GP[2]));
+         return (0, nP.jsx)(vP.h, {
+           name: SP("sides" === PP ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
+           min: 0,
+           max: hR(PP),
+           step: 2,
+           initValue: JP,
+ ... (30 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1066-L1106` → after: `L2500-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2500-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2500-L2553) · [Before (L1066-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1066-L1106)

```diff
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         arrows: "hotbar",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
-         ...Object.fromEntries(Px.H.map((xx => [xx, "menu"])))
-       },
- ... (25 more removed lines; see GitHub link above)
+       cluster: "hudLayout:clusterNote",
+       inventory: "hudLayout:inventoryNote",
+       menu: "hudLayout:menuNote",
+       arrows: "hudLayout:arrowsNote",
+       sprint: "hudLayout:sprintNote",
+       effects: "hudLayout:effectsNote",
+       zoom: "hudLayout:zoomNote",
+       drop: "hudLayout:dropNote"
+     };
+ 
+     function OR() {
+       const {
+         t: PP
+       } = (0, AP.A)(), JP = (0, aP.fb)(), {
+         clientEscMenuOptions: RP
+       } = (0, IP.q)(["clientEscMenuOptions"]), sP = (0, YP.h)(), SP = JP.hudLayouts[sP], [GP, lP] = (0, fP.useState)(null), {
+ ... (38 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1108-L1109` → after: `L2555-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2555-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2555-L2647) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1108-L1109)

```diff
-         };
-         return xx.flatMap((xx => {
+         }), [PP]), JP
+       }(oP), cP = (0, nR.p)(RP.joystickMode), FP = RP.touchActionButtons, kP = (0, fP.useMemo)((() => (0, JJ.w)(OP, FP)), [OP, FP]), qP = (0, fP.useMemo)((() => new Set((0, JJ.v)(OP, FP).map((PP => JJ.i[PP])))), [OP, FP]);
+       (0, fP.useEffect)((() => {
+         (0, TP.reportAnalyticsClick)({
+           id: "hud_layout.open"
+         })
+       }), []);
+       const [eP, dP] = (0, fP.useState)(!1), [QP, CP] = (0, fP.useState)(!1), MP = (0, fP.useRef)(null);
+       (0, gR.c)(MP, !QP);
+       const [UP, tP] = (0, fP.useState)(!1), bP = (0, fP.useCallback)((() => {
+         tP(!1)
+       }), []), EP = (0, fP.useMemo)((() => new Set(SP.hudLocked)), [SP.hudLocked]), uP = PP => {
+         var JP, RP;
+         const AP = (0, aP.o)(),
+           fP = PP(AP);
+         (0, aP.bb)(null !== (JP = null === (RP = rP.current) || void 0 === RP ? void 0 : RP.keepLocks(AP, fP)) && void 0 !== JP ? JP : fP)
+ ... (77 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1111-L1113` → after: `L2649-L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2649-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2649-L2806) · [Before (L1111-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1111-L1113)

```diff
-           if ("inventory" !== xx || !bx || bx.right - bx.left <= gx.right - gx.left && bx.bottom - bx.top <= gx.bottom - gx.top) return [xx];
-           const [Fx, fx] = [Ux("shop"), Ux("bag")];
-           return Fx && fx && !(0, Zx.j)(Fx, fx, 0) ? ["shop", "bag"].filter(Px) : [xx]
+           return RP && GP ? PP(GP) : (0, XP.s)(JP) && (0, aP.u)(SP.hudElements, JP) ? PP("hudLayout:inventoryHiddenNote", {
+             name: (0, XP.r)(JP, FP, PP, kP)
+           }) : null
+         }
+       };
+       return (0, nP.jsxs)("div", {
+         ref: oP,
+         className: "HudLayoutSettings",
+         children: [(0, nP.jsxs)("div", {
+           ref: MP,
+           className: "HudLayoutBody",
+           children: [(0, nP.jsx)("div", {
+             className: "HudLayoutOrientation",
+             children: PP("landscape" === sP ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
+           }), (0, nP.jsx)(ZR, {
+             preview: {
+ ... (142 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1115-L1130` → after: `L2808-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2808-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2808-L2918) · [Before (L1115-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1115-L1130)

```diff
-       },
-       Nx = new Map([
-         ["cluster", Fx],
-         ["inventory", fx]
-       ]),
-       lx = ["cluster"],
-       Ix = [...lx, ...Px.y.filter((xx => !lx.includes(xx) && !Ux[xx]))],
-       cx = xx => [xx, ...bx(xx).flatMap(cx)],
-       vx = Ix.flatMap(cx).map((xx => ({
-         id: xx,
-         label: `hudLayout:${xx}`,
-         ...Px.x[xx],
-         parent: Ux[xx]
-       }))),
-       dx = Object.fromEntries(vx.map((xx => [xx.id, xx]))),
-       Yx = "data-hud-el";
+       }), [JP]), (0, nP.jsxs)("div", {
+         className: "HudLayoutSection",
+         children: [(0, nP.jsx)(mP.d, {
+           ref: sP,
+           icon: "arrows-up-down-left-right",
+           title: PP("hudLayout:title"),
+           sub: PP("hudLayout:entrySub"),
+           expanded: JP,
+           onClick: () => {
+             RP(!JP)
+           }
+         }), JP && (0, nP.jsx)(OR, {})]
+       })
+     }, function() {
+       const {
+         t: PP
+ ... (95 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1132-L1140` → after: `L2920-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2920-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2920-L2923) · [Before (L1132-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1132-L1140)

```diff
-     function qx(xx, px, gx, Zx) {
-       const Px = gx(function(xx, px) {
-           return "attack" !== xx || px ? dx[xx].label : "hudLayout:attackContext"
-         }(xx, px)),
-         Ux = Zx[xx];
-       return Ux ? gx("hudLayout:slotWithKey", {
-         slot: Px,
-         key: Ux
-       }) : Px
+     function oR() {
+       return (0, nP.jsx)(nP.Fragment, {
+         children: XR.map(((PP, JP) => (0, nP.jsx)(PP, {}, JP)))
+       })
```

#### 76. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1143-L1144` → after: `L2929-L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2929-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2929-L2948) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1143-L1144)

```diff
-     function hx(xx, px, gx, Zx) {
-       return xx.map((xx => qx(xx, px, gx, Zx))).join(", ")
+     function kR() {
+       const {
+         t: PP
+       } = (0, AP.A)(), JP = (0, NR.m)(), RP = cR.d.filter((PP => void 0 !== JP[PP])).length;
+       return (0, nP.jsx)("div", {
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, nP.jsxs)(KR, {
+           title: PP("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [cR.d.map(((PP, RP) => (0, nP.jsx)(qR, {
+             phraseKey: PP,
+             number: RP + 1,
+             custom: JP[PP]
+           }, PP))), RP > 1 && (0, nP.jsx)(wP.J, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: NR.i,
+ ... (4 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1174-L1201` → after: `L2952-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2952-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2952-L2964) · [Before (L1174-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1174-L1201)

```diff
-       return xx ? ["X"] : ["P", "X"]
-     }
-     const Fx = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null,
-       rowIcons: Zx.H,
-       pinnedIcons: Object.freeze({
-         rightOfCamera: null,
-         leftEnd: null
-       })
-     });
- 
- ... (12 more removed lines; see GitHub link above)
+       let {
+         phraseKey: JP,
+         number: RP,
+         custom: sP
+       } = PP;
+       const {
+         t: SP
+       } = (0, AP.A)(), GP = SP(JP), lP = null !== sP && void 0 !== sP ? sP : GP, IP = (0, fP.useRef)(null);
+       return (0, fP.useEffect)((() => {
+         const PP = IP.current;
+         return () => {
+           var RP;
+           PP && (null !== (RP = (0, NR.e)()[JP]) && void 0 !== RP ? RP : GP) === lP && (0, NR.l)(JP, PP.value, GP)
```

#### 78. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1203-L1218` → after: `L2966-L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2966-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L2966-L2998) · [Before (L1203-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1203-L1218)

```diff
-       }
-       const kx = px => {
-           const gx = xx.querySelector(`.InGameUi ${px}`);
-           return null !== gx && !gx.classList.contains("Hidden")
-         },
-         sx = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
-       return {
-         faces: Object.keys(Ux).length > 0 ? Ux : null,
-         names: bx,
-         shop: kx(".TouchInventoryKey.ShopKey"),
-         bag: kx(".TouchInventoryKey.BagKey"),
-         sprint: kx(".TouchSprintHit"),
-         items: sx.length > 0 ? sx : null,
-         rowIcons: px,
-         pinnedIcons: gx
-       }
+       }), [JP, GP, lP]), (0, nP.jsxs)("div", {
+         className: "ControlRow QuickChatPhraseRow",
+         children: [(0, nP.jsx)(FR.b, {
+           domRef: IP,
+           className: "QuickChatPhraseInput",
+           defaultValue: lP,
+           maxLength: PJ.Fd,
+           ariaLabel: SP("quickChat:phraseNumber", {
+             number: RP
+           }),
+           onEnter: () => {
+             var PP;
+             null === (PP = IP.current) || void 0 === PP || PP.blur()
+           },
+           onBlur: () => {
+             var PP;
+ ... (17 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1221` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3002) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1221)

```diff
-     function zx(xx, px) {
+     function dR() {
```

#### 80. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1223-L1234` → after: `L3004-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3004-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3004-L3112) · [Before (L1223-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1223-L1234)

```diff
-         faces: gx
-       } = xx;
-       return null === gx || Px.some((xx => Ux[xx] === px && void 0 !== gx[xx]))
-     }
- 
-     function kx(xx, px) {
-       const gx = {};
-       for (const Zx of [...bx(px), "G"]) {
-         const px = xx.names[Zx];
-         px && (gx[Ux[Zx]] = px)
-       }
-       return gx
+         t: PP
+       } = (0, AP.A)(), {
+         isTouchScreen: JP,
+         clientEscMenuOptions: RP,
+         gameState: SP
+       } = (0, IP.q)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), GP = (0, yP.j)("ezBridging"), lP = (0, yP.j)("ezTowering"), pP = "inGame" !== SP || !0 === GP, xP = (0, zP.i)(), HP = null !== xP && ("inGame" !== SP || !0 === lP), [, ZP] = (0, fP.useReducer)((PP => PP  … [truncated]
+       return (0, nP.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [DP && (0, nP.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, nP.jsx)("div", {
+             children: PP("controller:settingsControlsNote")
+           }), (0, nP.jsx)(wP.O, {
+             onClick: () => {
+               IP.e.set({
+                 openSettingsCategory: "controller"
+ ... (93 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1237-L1239` → after: `L3115-L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3115-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3115-L3119) · [Before (L1237-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1237-L1239)

```diff
-     function sx(xx, px) {
-       const {
-         faces: gx
+     function KR(PP) {
+       let {
+         title: JP,
+         defaultOpen: RP,
+         children: AP
```

#### 82. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1241-L1243` → after: `L3121-L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3121-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3121-L3143) · [Before (L1241-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1241-L1243)

```diff
-       if (null === gx) return [];
-       const Zx = new Set(Object.keys(gx).map((xx => Ux[xx])));
-       return bx(px).filter((xx => !Zx.has(Ux[xx])))
+       const [sP, SP] = (0, fP.useState)(RP);
+       return (0, nP.jsxs)("div", {
+         className: lP()("ControlsSection", {
+           Collapsed: !sP
+         }),
+         children: [(0, nP.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+           onClick: () => {
+             SP(!sP)
+           },
+           children: [(0, nP.jsx)("div", {
+             className: "ControlsSectionTitle",
+             children: JP
+           }), (0, nP.jsx)("div", {
+             className: "ControlsSectionChevron",
+ ... (7 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1246-L1247` → after: `L3146-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3146-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3146-L3269) · [Before (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1246-L1247)

```diff
-     function ax(xx, px) {
-       xx.replaceChildren(...[...px.childNodes].map((xx => xx.cloneNode(!0))))
+     function BR(PP) {
+       let {
+         noaAction: JP,
+         forceUpdate: RP,
+         clashesWith: GP,
+         showPadGlyph: IP
+       } = PP;
+       const {
+         t: gP
+       } = (0, AP.A)(), jP = (0, xP.d)(JP), [vP, yP] = (0, fP.useState)(!1), [zP, LP] = (0, fP.useState)("controls:clickToEnterNewBinding"), [HP, ZP] = (0, fP.useState)(null), [DP, TP] = (0, fP.useState)(null), hP = (0, fP.useRef)(null);
+       (0, fP.useEffect)((() => {
+         vP && hP.current && hP.current.focus()
+       }), [vP]);
+       const aP = sP.s[JP].filter((PP => SP.d[PP]));
+       let YP = null;
+       const iP = [],
+ ... (108 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1250` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3272) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1250)

```diff
-   11248: (xx, px, gx) => {
+   11242: (PP, JP, RP) => {
```

#### 85. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1252-L1253` → after: `L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3274) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1252-L1253)

```diff
-       d: () => Fx,
-       e: () => kx
+       d: () => SP
```

#### 86. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1255-L1269` → after: `L3276-L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3276-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3276-L3318) · [Before (L1255-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1255-L1269)

```diff
-     var Zx = gx(11245),
-       Px = gx(11240),
-       Ux = gx(3929),
-       bx = gx(3985);
-     const Fx = 2,
-       fx = new Set(["effects"]),
-       zx = (xx, px, gx) => {
-         const Zx = (0, Px.v)(px).includes(xx) ? xx : (0, Px.v)(xx).includes(px) ? px : null;
-         if (null === Zx || "joystick" === Zx || "chat" === Zx) return !1;
-         const Fx = Zx === xx ? px : xx;
-         if ("menu" === Zx) return (0, bx.A)(Fx, gx.hudElements[Fx]);
-         if ("hotbar" !== Zx || !(0, Px.B)(Fx)) return !0;
-         if ((0, Ux.N)(gx.hudElements[Fx]) || (0, Ux.N)(gx.hudElements.inventory)) return !1;
-         return !(gx.hudLocked.includes(Fx) || gx.hudLocked.includes("inventory")) || (0, Ux.M)(gx.hudElements.hotbar)
-       };
+     var AP = RP(71),
+       fP = RP(1706),
+       sP = RP(1536);
+     const SP = (0, AP.forwardRef)((function(PP, JP) {
+       let {
+         icon: RP,
+         title: AP,
+         sub: SP,
+         expanded: GP,
+         onClick: lP
+       } = PP;
+       return (0, sP.jsxs)("button", {
+         ref: JP,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": GP,
+ ... (27 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1271-L1293` → after: `L3320-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3320-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3320-L3372) · [Before (L1271-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1271-L1293)

```diff
-     function kx(xx, px, gx, kx) {
-       const sx = xx => (0, Px.N)(xx).some((xx => (0, Ux.t)(gx.hudElements, xx) || (0, bx.y)(xx, gx, kx)));
-       if (sx(xx) || fx.has(xx)) return [];
-       const ax = xx => {
-           var px, Zx;
-           return "shop" === xx && 1 !== (null !== (px = null === (Zx = gx.hudElements.bag) || void 0 === Zx ? void 0 : Zx[2]) && void 0 !== px ? px : 1) || (0, Px.N)(xx).some((xx => void 0 !== gx.hudElements[xx]))
-         },
-         wx = Px.r.get(xx),
-         Nx = px.filter((px => {
-           let {
-             id: gx
-           } = px;
-           return wx ? wx.has(gx) && !sx(gx) : gx === xx
-         })),
-         lx = new Set;
-       for (const Px of px) Px.id === xx || null !== wx && void 0 !== wx && wx.has(Px.id) || lx.has(Px.id) || sx(Px.id) || fx.has(Px.id) || Nx.some((xx => {
- ... (7 more removed lines; see GitHub link above)
+     function SP(PP) {
+       let {
+         label: JP,
+         value: RP,
+         swatches: AP,
+         customLabel: SP,
+         onChange: GP
+       } = PP;
+       const lP = !AP.some((PP => PP.colour === RP));
+       return (0, sP.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, sP.jsx)("div", {
+           className: "SliderText",
+           children: JP
+         }), (0, sP.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (37 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1296` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3375) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1296)

```diff
-   11011: (xx, px, gx) => {
+   11286: (PP, JP, RP) => {
```

#### 89. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1301-L1302` → after: `L3379-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3379-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3379-L3386) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1301-L1302)

```diff
-     const Zx = "controllerOpenKeyboard",
-       Px = "controllerKeyboardVisible"
+     var AP = RP(71);
+ 
+     function fP(PP, JP) {
+       (0, AP.useEffect)((() => {
+         var RP;
+         null === (RP = PP.current) || void 0 === RP || RP.toggleAttribute("inert", JP)
+       }), [PP, JP])
+     }
```

#### 90. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1304` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3388) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1304)

```diff
-   11133: (xx, px, gx) => {
+   11015: (PP, JP, RP) => {
```

#### 91. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1306-L1308` → after: `L3390-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3390-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3390-L3391) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1306-L1308)

```diff
-       d: () => cx,
-       h: () => qx,
-       k: () => Yx,
+       e: () => xP,
+       i: () => pP,
```

#### 92. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1311` → after: `L3394-L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3394-L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3394-L3395) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1311)

```diff
-       s: () => nx
+       t: () => HP,
+       x: () => jP
```

#### 93. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1313-L1335` → after: `L3397-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3397-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3397-L3409) · [Before (L1313-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1313-L1335)

```diff
-     var Zx = gx(488),
-       Px = gx(74),
-       Ux = gx(1764),
-       bx = gx(1429),
-       Fx = gx(32),
-       fx = gx(47),
-       zx = gx(11131);
-     const kx = "quickChatPhrases",
-       sx = "quickChatCustomPhrasesChanged",
-       ax = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
-         "quickChat:thanks": "thanks",
-         "quickChat:gl": "gl",
-         "quickChat:brb": "brb",
-         "quickChat:yes": "yes",
- ... (7 more removed lines; see GitHub link above)
+     var AP = RP(2064),
+       fP = RP(2169);
+     const sP = PP => PP >= 56320 && PP <= 57343,
+       SP = PP => PP >= 55296 && PP <= 56319,
+       GP = (PP, JP) => JP >= 2 && sP(PP.charCodeAt(JP - 1)) && SP(PP.charCodeAt(JP - 2)) ? JP - 2 : Math.max(0, JP - 1),
+       lP = (PP, JP) => {
+         let RP;
+         var AP, fP;
+         return RP = PP.start !== PP.end ? JP < 0 ? PP.start : PP.end : JP < 0 ? GP(PP.value, PP.start) : (AP = PP.value, (fP = PP.start) + 1 < AP.length && SP(AP.charCodeAt(fP)) && sP(AP.charCodeAt(fP + 1)) ? fP + 2 : Math.min(AP.length, fP + 1)), {
+           value: PP.value,
+           start: RP,
+           end: RP
+         }
```

#### 94. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1338-L1344` → after: `L3415-L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3415-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3415-L3422) · [Before (L1338-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1338-L1344)

```diff
-         const px = {};
-         if (!Array.isArray(xx)) return px;
-         for (const gx of xx) {
-           if (!Array.isArray(gx)) continue;
-           const xx = zx.e.find((xx => ax[xx] === gx[0])),
-             Zx = wx(gx[1]);
-           void 0 !== xx && null !== Zx && (px[xx] = Zx)
+         var JP, RP;
+         const {
+           value: AP
+         } = PP;
+         return {
+           value: AP,
+           start: null !== (JP = PP.selectionStart) && void 0 !== JP ? JP : AP.length,
+           end: null !== (RP = PP.selectionEnd) && void 0 !== RP ? RP : AP.length
```

#### 95. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1367-L1371` → after: `L3426-L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3426-L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3426-L3449) · [Before (L1367-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1367-L1371)

```diff
-         const Zx = wx(px),
-           Px = {
-             ...lx
-           };
-         null === Zx || Zx === gx ? delete Px[xx] : Px[xx] = Zx, Px[xx] !== lx[xx] && vx(Px)
+         if (PP.readOnly) return;
+         const fP = PP instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(fP, "value").set.call(PP, JP.value), gP(PP) && PP.setSelectionRange(JP.start, JP.end), (0, AP.h)(PP, new InputEvent("input", {
+           bubbles: !0,
+           inputType: RP
+         }))
+       };
+     let yP = !1;
+     const zP = (PP, JP) => !!document.execCommand(PP, !1, JP) || (yP || (yP = !0, console.warn(`execCommand("${PP}") failed; the on-screen keyboard is setting the value directly`)), !1),
+       pP = (PP, JP) => {
+         zP("insertText", JP) || vP(PP, function(PP, JP) {
+           let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+           const AP = PP.value.slice(0, PP.start),
+             fP = PP.value.slice(PP.end);
+           let sP = RP < 0 ? JP.length : Math.max(0, RP - AP.length - fP.length);
+           sP > 0 && sP < JP.length && SP(JP.charCodeAt(sP - 1)) && sP--;
+ ... (8 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1374-L1379` → after: `L3452-L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3452-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3452-L3459) · [Before (L1374-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1374-L1379)

```diff
-         if (void 0 !== lx[xx]) {
-           const px = {
-             ...lx
-           };
-           delete px[xx], vx(px)
-         }
+         zP("delete") || vP(PP, (PP => {
+           const JP = PP.start === PP.end ? GP(PP.value, PP.start) : PP.start;
+           return {
+             value: PP.value.slice(0, JP) + PP.value.slice(PP.end),
+             start: JP,
+             end: JP
+           }
+         })(jP(PP)), "deleteContentBackward")
```

#### 97. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1381-L1382` → after: `L3461-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3461-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3461-L3464) · [Before (L1381-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1381-L1382)

```diff
-       qx = () => {
-         Object.keys(lx).length > 0 && vx({})
+       LP = (PP, JP) => {
+         if (!gP(PP)) return;
+         const RP = lP(jP(PP), JP);
+         PP.setSelectionRange(RP.start, RP.end)
```

#### 98. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1384-L1392` → after: `L3466-L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3466-L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3466-L3467) · [Before (L1384-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1384-L1392)

```diff
-       hx = () => (0, Ux.h)(sx, lx),
-       nx = () => {
-         const {
-           t: xx
-         } = (0, bx.D)(), px = hx();
-         return (0, Px.useMemo)((() => zx.e.map((gx => {
-           var Zx;
-           return null !== (Zx = px[gx]) && void 0 !== Zx ? Zx : xx(gx)
-         }))), [xx, px])
+       HP = PP => {
+         gP(PP) && 0 === PP.selectionStart && 0 === PP.selectionEnd && PP.setSelectionRange(PP.value.length, PP.value.length)
```

#### 99. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1395` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3470) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1395)

```diff
-   11131: (xx, px, gx) => {
+   11192: (PP, JP, RP) => {
```

#### 100. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1397-L1399` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3472) · [Before (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1397-L1399)

```diff
-       b: () => Ux,
-       e: () => Zx,
-       g: () => Px
+       e: () => lP
```

#### 101. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1401-L1420` → after: `L3474-L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3474-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3474-L3486) · [Before (L1401-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1401-L1420)

```diff
-     const Zx = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const Px = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(xx) {
-           return !(xx - this.lastSendMs < 2e3) && (this.lastSendMs = xx, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       Ux = (xx, px, gx) => {
-         if (!xx.startsWith("/")) return [];
-         const Zx = [];
-         for (let Px = px.length - 1; Px >= 0 && Zx.length < gx; Px--) {
- ... (4 more removed lines; see GitHub link above)
+     var AP = RP(16),
+       fP = RP(2769),
+       sP = RP(1658),
+       SP = RP(1725),
+       GP = RP(5834);
+     const lP = async () => {
+       if ((0, SP.m)()) {
+         if (!0 !== await sP.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             destructive: !0
+           }).getResult() || "inGame" !== AP.e.get("gameState")) return
```

#### 102. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1423` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3492) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1423)

```diff
-   11229: (xx, px, gx) => {
+   11198: (PP, JP, RP) => {
```

#### 103. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1428-L1435` → after: `L3517-L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3517-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3517-L3572) · [Before (L1428-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1428-L1435)

```diff
-     var Zx = gx(24),
-       Px = gx(1626),
-       Ux = gx(110);
-     const bx = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var AP = RP(71),
+       fP = RP(1781),
+       sP = RP(2400),
+       SP = RP(1740),
+       GP = RP(1766),
+       lP = RP(1536);
+     const wP = () => {
+         const PP = (0, SP.q)();
+         if ((0, AP.useEffect)((() => {
+             (0, SP.k)()
+           }), []), !PP) return null;
+         const {
+           ControllerCategory: JP
+         } = PP;
+         return (0, lP.jsx)(GP.d, {
+           children: (0, lP.jsx)(JP, {})
+ ... (40 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1437-L1440` → after: `L3574-L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3574-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3574-L3590) · [Before (L1437-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1437-L1440)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       IP = (PP, JP, RP) => ({
+         bubbles: !0,
+         cancelable: !0,
+         composed: !0,
+         view: window,
+         clientX: PP.x,
+         clientY: PP.y,
+         screenX: PP.x,
+         screenY: PP.y,
+         button: JP,
+         buttons: RP,
+         pointerId: 1,
+         pointerType: "mouse",
+         isPrimary: !0
+       }),
+       gP = (PP, JP) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1442-L1445` → after: `L3592-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3592-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3592-L3595) · [Before (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1442-L1445)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       jP = function(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const AP = 0 === RP ? 1 : 2;
+         gP(PP, new PointerEvent("pointerdown", IP(JP, RP, AP))), gP(PP, new MouseEvent("mousedown", IP(JP, RP, AP)))
```

#### 106. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1447-L1450` → after: `L3597-L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3597-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3597-L3599) · [Before (L1447-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1447-L1450)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       vP = function(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         gP(PP, new PointerEvent("pointerup", IP(JP, RP, 0))), gP(PP, new MouseEvent("mouseup", IP(JP, RP, 0)))
```

#### 107. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1452-L1455` → after: `L3601-L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3601-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3601-L3603) · [Before (L1452-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1452-L1455)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       yP = function(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         jP(PP, JP, RP), vP(PP, JP, RP), gP(PP, 0 === RP ? new MouseEvent("click", IP(JP, 0, 0)) : new MouseEvent("contextmenu", IP(JP, 2, 0)))
```

#### 108. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1457-L1460` → after: `L3605-L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3605-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3605-L3644) · [Before (L1457-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1457-L1460)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       zP = function(PP, JP, RP) {
+         let {
+           leaveBelow: AP = null,
+           enterBelow: fP = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (PP !== JP) {
+           if (null !== PP && void 0 !== PP && PP.isConnected) {
+             const fP = {
+               ...IP(RP, 0, 0),
+               relatedTarget: JP
+             };
+             gP(PP, new PointerEvent("pointerout", fP)), gP(PP, new MouseEvent("mouseout", fP));
+             const sP = PP => !!JP && PP.contains(JP) || !!AP && PP.contains(AP);
+             for (let JP = PP; JP && !sP(JP); JP = JP.parentElement) gP(JP, new PointerEvent("pointerleave", {
+               ...fP,
+               bubbles: !1
+ ... (24 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1462-L1465` → after: `L3646-L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3646-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3646-L3647) · [Before (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1462-L1465)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       pP = PP => {
+         AP.m.lg(sP.f, PP)
```

#### 110. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1467-L1470` → after: `L3649-L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3649-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3649-L3653) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1467-L1470)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       xP = PP => {
+         if (lP(PP)) return void pP(PP);
+         const JP = PP.hasAttribute("data-pad-focusable") ? PP.querySelector("a[href]") : null,
+           RP = null !== JP && void 0 !== JP ? JP : PP;
+         yP(RP, wP(RP))
```

#### 111. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1472-L1486` → after: `L3655-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3655-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3655-L3660) · [Before (L1472-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1472-L1486)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
-       }
-     };
- 
-     function Fx() {
-       return (0, Ux.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const fx = new class {
-       constructor(xx) {
-         this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(xx, px) {
+       LP = ".Dropdown-root.is-open",
+       HP = PP => {
+         const JP = PP.querySelector(".Dropdown-control");
+         return xP(JP), JP
+       },
+       ZP = PP => {
```

#### 112. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1488-L1497` → after: `L3662-L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3662-L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3662-L3663) · [Before (L1488-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1488-L1497)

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
+         const RP = null !== (JP = PP.closest(LP)) && void 0 !== JP ? JP : PP.querySelector(LP);
+         return RP ? HP(RP) : null
```

#### 113. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1499-L1540` → after: `L3665-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3665-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/184.js#L3665-L3683) · [Before (L1499-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/184.js#L1499-L1540)

```diff
-       now: () => performance.now(),
-       enabled: () => Fx() && Zx.e.get("isTouchScreen") && Zx.e.get("clientEscMenuOptions").vibration && !(0, Px.d)()
-     })
-   },
-   11221: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Px,
-       d: () => bx,
-       g: () => Fx,
-       j: () => fx
-     });
-     var Zx = gx(32);
-     const Px = "touchSprintChanged";
-     let Ux = !0;
- 
-     function bx() {
- ... (26 more removed lines; see GitHub link above)
+       nP = PP => {
+         for (const JP of document.querySelectorAll(LP)) JP.contains(PP) || HP(JP)
+       },
+       DP = PP => null !== PP.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       TP = PP => {
+         const JP = PP ? document.elementFromPoint(PP.x, PP.y) : null;
+         return !(null === JP || void 0 === JP || !JP.closest("[data-pad-repeat]"))
+       },
+       hP = PP => {
+         var JP;
+         return null !== (JP = [...PP.querySelectorAll("[data-pad-back]")].find(GP.p)) && void 0 !== JP ? JP : null
+       },
+       aP = PP => {
+         const JP = hP(PP);
+         return !!JP && (xP(JP), !0)
+       },
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   40193: (xx, px, gx) => {
+   11277: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L7-L10` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L14-L17) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L7-L10)

```diff
-       g: () => vx,
-       i: () => wx,
-       l: () => Yx,
-       p: () => ax,
+       f: () => sP,
+       h: () => zP,
+       k: () => SP,
+       o: () => HP,
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L12` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L19-L21) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L12)

```diff
-       s: () => cx
+       u: () => nP,
+       x: () => GP,
+       z: () => LP
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L14-L22` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L23-L26) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L14-L22)

```diff
-     var Zx = gx(36926),
-       Px = gx(3903),
-       Ux = gx(3911),
-       bx = gx(11056),
-       Fx = gx(1764),
-       fx = gx(39751),
-       zx = gx(74),
-       kx = gx(92),
-       sx = gx(1526);
+     var AP = RP(11271);
+     const fP = 6,
+       sP = 4,
+       SP = ["HudMove-inventory", "HudLocked-inventory"];
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L24-L28` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L28-L29) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L24-L28)

```diff
-     function ax() {
-       var xx;
-       return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
-         children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
-       })
+     function GP(PP) {
+       return PP.contains("TouchHotbar") && !PP.contains("TouchHotbarKeysAbove") && !SP.some((JP => PP.contains(JP)))
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L34` → after: `L34-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L34-L39) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L34)

```diff
-         show: gx
+         left: JP,
+         right: RP,
+         height: AP,
+         rowTop: SP,
+         besideBottom: GP,
+         obstacles: lP
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L36-L45` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L41-L48) · [Before (L36-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L36-L45)

```diff
-       (0, Fx.h)(Px.i, (0, Px.E)());
-       const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
-       return (0, zx.useEffect)((() => {
-         var xx;
-         gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
-       }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
-         showing: gx,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === fx || void 0 === fx ? void 0 : fx.content
-       })
+       const wP = lP.filter((PP => PP.left < RP + fP && PP.right > JP - fP));
+       let IP = GP;
+       for (let fP = 0; fP <= wP.length; fP++) {
+         const PP = wP.filter((PP => PP.top < IP + sP && PP.bottom > IP - AP - sP));
+         if (0 === PP.length) break;
+         IP = Math.min(...PP.map((PP => PP.top))) - sP
+       }
+       return IP === GP ? null : Math.ceil(SP - IP)
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L50-L51` → after: `L52-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L52-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L52-L59) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L50-L51)

```diff
-       let px = Nx.get(xx);
-       return px || (px = new fx.d, Nx.set(xx, px)), px
+       let {
+         start: JP,
+         end: RP,
+         width: AP,
+         zoneRight: sP
+       } = PP;
+       const SP = Math.max(0, Math.floor(RP - JP - AP));
+       return null === sP ? 0 : Math.min(SP, Math.max(0, Math.ceil(sP + fP - JP)))
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L55-L65` → after: `L63-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L63-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L63-L68) · [Before (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L55-L65)

```diff
-       let {
-         placement: px = "bottom"
-       } = xx;
-       const gx = (0, zx.useRef)(null);
-       return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
-         ref: gx,
-         id: `clientGameHud-${px}`,
-         style: {
-           display: "contents"
-         }
-       })
+       var JP;
+       const RP = PP.querySelector(".JoystickZone"),
+         AP = null === RP || void 0 === RP ? void 0 : RP.getBoundingClientRect();
+       if (!RP || !AP || 0 === AP.width) return null;
+       const fP = null === (JP = RP.parentElement) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
+       return fP && fP.width > 0 ? Math.min(AP.right, fP.left + fP.width * gP) : AP.right
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L69` → after: `L73-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L73-L84) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L69)

```diff
-       return (0, fx.g)(lx(xx))
+       return Array.from(PP.children).filter((PP => !PP.classList.contains("HotBarRow")))
+     }
+ 
+     function vP(PP, JP, RP, AP) {
+       let fP = PP;
+       for (let sP = 0; sP < JP.length; sP++) {
+         const PP = RP(fP),
+           sP = JP.filter((JP => JP.left < PP.right && JP.right > PP.left && JP.top < PP.bottom && JP.bottom > PP.top));
+         if (0 === sP.length) break;
+         fP = AP(Math.min(...sP.map((PP => PP.top))))
+       }
+       return fP
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L73-L78` → after: `L88-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L88-L98) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L73-L78)

```diff
-       let {
-         children: px,
-         placement: gx = "bottom"
-       } = xx;
-       const Zx = cx(gx);
-       return Zx ? (0, kx.createPortal)(px, Zx) : null
+       return function(PP) {
+         const JP = [],
+           RP = (PP, AP) => {
+             const fP = PP.getBoundingClientRect();
+             if (fP.width > 0 && fP.height > 0) JP.push(PP);
+             else if (AP < 2)
+               for (const JP of Array.from(PP.children)) RP(JP, AP + 1)
+           };
+         for (const AP of PP) RP(AP, 0);
+         return JP
+       }(jP(PP).flatMap((PP => PP.classList.contains("AuraBarWrapper") ? [] : PP.classList.contains("BottomScreenStatBarList") ? Array.from(PP.children) : [PP]))).filter((PP => !PP.matches(zP)))
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L80` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L100-L101) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L80)

```diff
-     const dx = new fx.d;
+     const zP = "[data-over-keys]",
+       pP = 8;
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L82-L92` → after: `L103-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L103-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L103-L171) · [Before (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L82-L92)

```diff
-     function Yx() {
-       const xx = (0, fx.g)(dx);
-       return (0, sx.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === xx ? void 0 : {
-           "--top-hud-floor": `${xx}px`
-         },
-         children: (0, sx.jsx)(Ix, {
-           placement: "topCentre"
-         })
-       })
+     function xP(PP, JP, RP) {
+       const AP = (PP.top + PP.bottom) / 2;
+       let fP = PP.bottom;
+       for (let SP = 0; SP <= JP.length; SP++) {
+         const RP = fP - (PP.bottom - PP.top),
+           sP = JP.filter((JP => JP.left < PP.right && JP.right > PP.left && JP.top < fP + pP && JP.bottom > RP));
+         if (0 === sP.length) break;
+         const SP = sP.reduce(((PP, JP) => JP.top < PP.top ? JP : PP));
+         if (SP.top < AP && SP.bottom < PP.bottom) return 0;
+         fP = SP.top - pP
+       }
+       const sP = Math.ceil(PP.bottom - fP);
+       return PP.top - sP < RP ? 0 : sP
+     }
+ 
+     function LP(PP) {
+ ... (53 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L95` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L174) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L95)

```diff
-   11056: (xx, px, gx) => {
+   11280: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L98` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L177) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L98)

```diff
-       f: () => Px
+       c: () => IP
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L100-L104` → after: `L179-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L179-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L179-L215) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L100-L104)

```diff
-     let Zx = null;
-     const Px = function(xx) {
-         const px = {
-           cycle: xx,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+     var AP = RP(11277);
+     const fP = new WeakMap,
+       sP = new WeakMap,
+       SP = new WeakMap,
+       GP = new WeakMap,
+       lP = "(orientation: portrait) and (max-width: 600px)";
+ 
+     function wP(PP, JP) {
+       const RP = PP.getBoundingClientRect();
+       if (0 === RP.width) return null;
+       const AP = [RP, ...Array.from(PP.children).filter((PP => !(PP => JP.contains(PP.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(PP))).map((PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0))];
+       return {
+         left: Math.min(...AP.map((PP => PP.left))),
+         top: Math.min(...AP.map((PP => PP.top))),
+         right: Math.max(...AP.map((PP => PP.right))),
+         bottom: Math.max(...AP.map((PP => PP.bottom)))
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L106-L110` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L217-L218) · [Before (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L106-L110)

```diff
-         return Zx = px, () => {
-           Zx === px && (Zx = null)
-         }
-       },
-       Ux = () => {
+       let HP = 0;
+       if (pP) {
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L112` → after: `L220-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L220-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L220-L247) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L112)

```diff
-         return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
+         const JP = zP.getBoundingClientRect(),
+           RP = pP.right - pP.left,
+           SP = pP.bottom - pP.top;
+         LP.shift = (0, AP.T)({
+           start: JP.left,
+           end: JP.right,
+           width: RP,
+           zoneRight: (0, AP.r)(PP)
+         });
+         const GP = yP.getBoundingClientRect().top,
+           lP = (0, AP.o)(vP, GP),
+           wP = (0, AP.C)(vP).filter((PP => !PP.classList.contains("BottomScreenMessage"))),
+           IP = (null !== (ZP = null === xP || void 0 === xP ? void 0 : xP.shift) && void 0 !== ZP ? ZP : 0) === LP.shift,
+           jP = (PP, fP) => {
+             const sP = JP.left + fP;
+             return (0, AP.u)(PP, vP, {
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L115` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L256) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L115)

```diff
-   42352: (xx, px, gx) => {
+   11269: (PP, JP, RP) => {
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L117` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L258-L259) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L117)

```diff
-       e: () => bx
+       e: () => aP,
+       f: () => OP
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L119-L121` → after: `L261-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L261-L272) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L119-L121)

```diff
-     var Zx = gx(42345),
-       Px = gx(1526);
-     const Ux = 1.5;
+     var AP = RP(71),
+       fP = RP(23),
+       sP = RP(11251),
+       SP = RP(4003),
+       GP = RP(11271),
+       lP = RP(5573),
+       wP = RP(1348),
+       IP = RP(11277),
+       gP = RP(11280);
+     const jP = 8,
+       vP = 10,
+       yP = 6.5;
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L124-L136` → after: `L275-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L275-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L275-L527) · [Before (L124-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L124-L136)

```diff
-       let {
-         zoom: px,
-         zoomInLabel: gx,
-         zoomOutLabel: bx
-       } = xx;
-       return (0, Px.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
-         children: [(0, Px.jsx)("button", {
-           type: "button",
-           "aria-label": gx,
-           disabled: px.view.zoom >= Zx.c,
-           onClick: () => {
-             px.zoomBy(Ux)
+       var JP, RP, AP, fP;
+       const sP = PP.querySelector(".BottomMiddleElements"),
+         SP = null === sP || void 0 === sP || null === (JP = sP.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
+       if (!sP || !SP || 0 === SP.width || sP.classList.contains("TouchInventoryOpen")) return;
+       const lP = null === (RP = sP.querySelector(":scope > .AuraBarWrapper")) || void 0 === RP ? void 0 : RP.getBoundingClientRect(),
+         wP = parseFloat(null !== (AP = null === (fP = PP.defaultView) || void 0 === fP ? void 0 : fP.getComputedStyle(PP.documentElement).fontSize) && void 0 !== AP ? AP : "") || 16,
+         gP = [...(0, IP.C)(sP), ...Array.from(sP.querySelectorAll(IP.h)), ...Array.from(sP.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((PP => PP.classList.contains("TouchInventoryKey") ? (0, GP.g)(PP) : PP.getBoundingClientRect())).filter((PP => null !== P … [truncated]
+         zP = lP && lP.height > 0 ? null : function(PP) {
+           let {
+             slotsLeft: JP,
+             slotsRight: RP,
+             slotsTop: AP,
+             reach: fP,
+             minRoom: sP,
+             boxes: SP
+           } = PP, GP = RP + jP;
+ ... (237 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L144` → after: `L529-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L529-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L529-L541) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L138-L144)

```diff
-           children: "+"
-         }), (0, Px.jsx)("button", {
-           type: "button",
-           "aria-label": bx,
-           disabled: px.view.zoom <= 1,
-           onClick: () => {
-             px.zoomBy(1 / Ux)
+           zP = new MutationObserver((() => {
+             yP(!0)
+           }));
+         zP.observe(AP, {
+           childList: !0
+         });
+         for (const PP of (0, IP.F)(AP)) zP.observe(PP, {
+           childList: !0,
+           subtree: !0
+         });
+         aP(document), gP();
+         const xP = () => {
+             yP(!0)
```

#### 24. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L146-L148` → after: `L543-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L543-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L543-L555) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L146-L148)

```diff
-           children: "\u2212"
-         })]
-       })
+           LP = [(0, fP.o)(SP.f, xP), (0, fP.o)(lP.e, xP)],
+           HP = new MutationObserver((() => {
+             yP(!1)
+           }));
+         return PP.current && HP.observe(PP.current, {
+           attributes: !0,
+           attributeFilter: ["data-pressing"],
+           subtree: !0
+         }), () => {
+           HP.disconnect(), null !== jP && cancelAnimationFrame(jP), sP.disconnect(), wP.disconnect(), zP.disconnect();
+           for (const PP of LP) PP()
+         }
+       }), [PP, JP, RP])
```

#### 25. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L151-L160` → after: `L558-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L558-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L558-L625) · [Before (L151-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L151-L160)

```diff
-   42211: (xx, px, gx) => {
-     function Zx(xx, px, gx) {
-       var Zx;
-       const {
-         width: Px,
-         height: Ux
-       } = gx, bx = null !== (Zx = xx.text) && void 0 !== Zx ? Zx : xx, Fx = (bx.x / 100 - .5) * Px, fx = (bx.y / 100 - .5) * Ux, zx = Px / 2 - px.x;
-       if (null !== xx.text && Math.abs(Fx) <= zx && fx >= px.top - Ux / 2 && fx <= Ux / 2 - px.bottom) return {
-         x: bx.x,
-         y: bx.y
+   11284: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => zP,
+       h: () => yP
+     });
+     var AP = RP(11251),
+       fP = RP(11277),
+       sP = RP(11280),
+       SP = RP(6029);
+     const GP = 36;
+ 
+     function lP(PP, JP, RP, sP) {
+       var SP, GP;
+       let lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fP.c;
+       if (!JP) return {
+         x: 0,
+ ... (52 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L162-L165` → after: `L627-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L627-L635) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L162-L165)

```diff
-       const kx = Math.min(0 === Fx ? 1 / 0 : zx / Math.abs(Fx), fx > 0 ? (Ux / 2 - px.bottom) / fx : fx < 0 ? (px.top - Ux / 2) / fx : 1 / 0);
-       return !Number.isFinite(kx) || kx < 0 ? {
-         x: 50,
-         y: 50
+       const GP = (0, fP.J)(Math.floor(JP.top - SP - PP.bottom), sP, (JP => ({
+         left: PP.left,
+         top: PP.top + JP,
+         right: PP.right,
+         bottom: PP.bottom + JP
+       })), (JP => Math.floor(JP - SP - PP.bottom)));
+       return PP.top + GP >= RP.top ? {
+         x: 0,
+         y: GP
```

#### 27. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L167-L168` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L637-L638) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L167-L168)

```diff
-         x: 50 + Fx * kx / Px * 100,
-         y: 50 + fx * kx / Ux * 100
+         x: 0,
+         y: 0
```

#### 28. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L171-L173` → after: `L641-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L641-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L641-L772) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L171-L173)

```diff
-     gx.d(px, {
-       c: () => Zx
-     })
+     const IP = new WeakMap,
+       gP = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
+ 
+     function jP(PP, JP) {
+       var RP;
+       const AP = `${JP.x},${JP.y}`;
+       if ((null !== (RP = IP.get(PP)) && void 0 !== RP ? RP : "0,0") !== AP) {
+         IP.set(PP, AP);
+         for (const [RP, fP] of [
+             [gP[0], 0 === JP.x ? "" : `${JP.x}px`],
+             [gP[1], 0 === JP.y ? "" : `${JP.y}px`],
+             [gP[2], "0,0" === AP ? "" : "1"]
+           ]) "" === fP ? PP.style.removeProperty(RP) : PP.style.setProperty(RP, fP)
+       }
+     }
+     const vP = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+ ... (116 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L175` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L774) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L175)

```diff
-   42345: (xx, px, gx) => {
+   11271: (PP, JP, RP) => {
```

#### 30. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L178-L179` → after: `L777-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L777-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L777-L907) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L178-L179)

```diff
-       d: () => Zx,
-       f: () => fx,
+       g: () => gP,
+       j: () => zP
+     });
+     var AP = RP(71),
+       fP = RP(23),
+       sP = RP(11251),
+       SP = RP(4003),
+       GP = RP(11262),
+       lP = RP(11257),
+       wP = RP(5573);
+ 
+     function IP(PP) {
+       const JP = PP.getBoundingClientRect();
+       return JP.width > 0 && JP.height > 0 ? (0, sP.j)(JP) : null
+     }
+ 
+ ... (115 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L182` → after: `L910-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L910-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L910-L916) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L182)

```diff
-       k: () => sx
+       l: () => zP,
+       o: () => vP,
+       p: () => IP,
+       t: () => SP,
+       w: () => pP,
+       x: () => gP,
+       z: () => lP
```

#### 32. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L184-L196` → after: `L918-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L918-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L918-L954) · [Before (L184-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L184-L196)

```diff
-     const Zx = {
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       Px = 12,
-       Ux = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       bx = .45;
+     const AP = PP => ({
+       left: PP.left,
+       top: PP.top,
+       right: PP.right,
+       bottom: PP.bottom
+     });
+ 
+     function fP(PP) {
+       return {
+         x: (PP.left + PP.right) / 2,
+         y: (PP.top + PP.bottom) / 2
+       }
+     }
+ 
+     function sP(PP) {
+       return 0 === PP.length ? null : PP.reduce(((PP, JP) => ({
+ ... (21 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L199` → after: `L957-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L957-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L957-L979) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L199)

```diff
-       return Math.min(gx, Math.max(px, xx))
+       let AP = null,
+         sP = 1 / 0;
+       for (const {
+           id: fP,
+           box: SP
+         }
+         of JP) {
+         const JP = (SP.right - SP.left) * (SP.bottom - SP.top);
+         GP(SP, PP) && JP < sP && (sP = JP, AP = fP)
+       }
+       if (null !== AP) return AP;
+       let lP = 1 / 0;
+       for (const {
+           id: wP,
+           box: IP
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L206-L209` → after: `L984-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L984-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L984-L987) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L206-L209)

```diff
-         x0: (1 - Zx) / 2,
-         y0: (1 - Px) / 2,
-         x1: (1 + Zx) / 2,
-         y1: (1 + Px) / 2
+         left: RP.left,
+         top: RP.top,
+         right: PP - RP.right,
+         bottom: JP - RP.bottom
```

#### 35. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L214-L217` → after: `L992-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L992-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L992-L996) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L214-L217)

```diff
-       const Px = px * (Zx - gx);
-       if (Px <= 1) return .5 - px * (gx + Zx) / 2;
-       const Ux = bx * Math.min(1, Px - 1);
-       return Fx(xx, 1 - px * Zx - Ux, Ux - px * gx)
+       const fP = (PP, JP, RP) => Math.max(Math.min(JP, 0), Math.min(Math.max(RP, 0), PP));
+       return {
+         x: fP(JP, AP.left - PP.left, AP.right - PP.right),
+         y: fP(RP, AP.top - PP.top, AP.bottom - PP.bottom)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L220-L221` → after: `L999-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L999-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L999-L1002) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L220-L221)

```diff
-     function kx(xx, px) {
-       const gx = Fx(xx.zoom, 1, Px);
+     function gP(PP, JP, RP, AP, fP) {
+       const sP = PP.dx * AP + JP,
+         SP = PP.dy * fP + RP,
+         GP = PP => Math.max(-1, Math.min(1, PP));
```

#### 37. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L223-L225` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1004-L1005) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L223-L225)

```diff
-         zoom: gx,
-         x: zx(xx.x, gx, px.x0, px.x1),
-         y: zx(xx.y, gx, px.y0, px.y1)
+         dx: GP(sP / AP),
+         dy: GP(SP / fP)
```

#### 38. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L230-L237` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1010) · [Before (L230-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L230-L237)

```diff
-       let bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ux;
-       const fx = Fx(xx.zoom * px, 1, Px),
-         zx = fx / xx.zoom;
-       return kx({
-         zoom: fx,
-         x: gx - (gx - xx.x) * zx,
-         y: Zx - (Zx - xx.y) * zx
-       }, bx)
+       return JP <= 0 || RP <= 0 ? 1 : Math.max(.05, Math.min(1, PP / JP, AP / RP))
```

#### 39. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L241-L246` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1014) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L241-L246)

```diff
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ux;
-       return kx({
-         zoom: xx.zoom,
-         x: xx.x + px,
-         y: xx.y + gx
-       }, Zx)
+       return Math.min(PP.right, JP.right) - Math.max(PP.left, JP.left) > RP && Math.min(PP.bottom, JP.bottom) - Math.max(PP.top, JP.top) > RP
```

#### 40. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L257` → after: `L1017-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1017-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1017-L1034) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L257)

```diff
-     function bx(xx) {
+     function yP(PP, JP) {
+       const RP = (PP, JP, RP, AP) => JP - PP > AP - RP ? RP - PP > JP - AP ? AP - JP : RP - PP : PP < RP ? RP - PP : JP > AP ? AP - JP : 0;
+       return {
+         x: RP(PP.left, PP.right, JP.left, JP.right),
+         y: RP(PP.top, PP.bottom, JP.top, JP.bottom)
+       }
+     }
+ 
+     function zP(PP, JP, RP) {
+       return vP(PP, {
+         left: 0,
+         top: 0,
+         right: JP,
+         bottom: RP
+       }, 0)
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L259-L267` → after: `L1036-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1036-L1044) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L259-L267)

```diff
-         icon: px
-       } = xx;
-       const gx = (0, Zx.useCallback)((xx => {
-         null === xx || void 0 === xx || xx.replaceChildren((0, Px.d)(px))
-       }), [px]);
-       return (0, Ux.jsx)("span", {
-         className: "SkyblockMapIconSlot",
-         ref: gx
-       })
+         avoid: RP = null,
+         bounds: AP = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, fP = 0, sP = 1 / 0;
+       return PP.forEach(((PP, SP) => {
+         const GP = JP.filter((JP => vP(PP, JP, 0))).length,
+           lP = null !== AP && (PP.left < AP.left || PP.top < AP.top || PP.right > AP.right || PP.bottom > AP.bottom),
+           wP = GP + (RP && vP(PP, RP, 0) ? 1e3 : 0) + (lP ? 1e6 : 0);
+         wP < sP && (fP = SP, sP = wP)
+       })), fP
```

#### 42. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L270` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1047) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L270)

```diff
-   42220: (xx, px, gx) => {
+   11247: (PP, JP, RP) => {
```

#### 43. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L273` → after: `L1052-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1052-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1052-L1061) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L273)

```diff
-       h: () => hx
+       g: () => HP,
+       i: () => LP,
+       j: () => lP,
+       k: () => yP,
+       m: () => IP,
+       o: () => DP,
+       r: () => nP,
+       s: () => wP,
+       w: () => vP,
+       z: () => jP
```

#### 44. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L275-L292` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1063-L1064) · [Before (L275-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L275-L292)

```diff
-     const Zx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
-       Px = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
-       Ux = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
-     var bx = gx(42228);
-     const Fx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
-     var fx = gx(42233);
-     var zx = gx(42237);
-     var kx = gx(42243);
-     const sx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
-     gx(74);
-     const ax = gx.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
-     const wx = gx.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
-       Nx = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
-     var lx = gx(20604),
-       Ix = gx(22685),
-       cx = gx(25066),
- ... (2 more removed lines; see GitHub link above)
+     var AP = RP(11251),
+       fP = RP(3927);
```

#### 45. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L294-L384` → after: `L1066-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1066-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1066-L1130) · [Before (L294-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L294-L384)

```diff
-       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
-       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
-       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
-       carrot: lx,
-       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
-       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
-       combat_1: Ix,
-       cow: Fx,
-       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
-       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
-       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
-       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
-       farm: gx(28364),
-       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
-       fishing: Zx,
-       fishing_1: Zx,
- ... (75 more removed lines; see GitHub link above)
+         sprint: "joystick",
+         quickChat: "chat",
+         jump: "cluster",
+         crouch: "cluster",
+         attack: "cluster",
+         use: "cluster",
+         extra: "cluster",
+         game: "cluster",
+         zoom: "cluster",
+         drop: "cluster",
+         arrows: "hotbar",
+         inventory: "hotbar",
+         shop: "inventory",
+         bag: "inventory",
+         ...Object.fromEntries(fP.J.map((PP => [PP, "menu"])))
+       },
+ ... (49 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L386-L387` → after: `L1132-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1132-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1132-L1140) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L386-L387)

```diff
-     function hx(xx) {
-       return Object.hasOwn(Yx, xx) || xx.startsWith("npc_")
+     function nP(PP, JP, RP, AP) {
+       const fP = RP(function(PP, JP) {
+           return "attack" !== PP || JP ? HP[PP].label : "hudLayout:attackContext"
+         }(PP, JP)),
+         sP = AP[PP];
+       return sP ? RP("hudLayout:slotWithKey", {
+         slot: fP,
+         key: sP
+       }) : fP
```

#### 47. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L390-L397` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1143-L1144) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L390-L397)

```diff
-     function nx(xx) {
-       var px;
-       const gx = null !== (px = Yx[xx]) && void 0 !== px ? px : xx.startsWith("npc_") ? bx : Nx;
-       if ("portal" !== xx) return qx(gx, "SkyblockMapIcon");
-       const Zx = document.createElement("span");
-       Zx.className = "SkyblockMapIcon Portal";
-       const Px = document.createElement("span");
-       return Px.className = "SkyblockMapIconTint", Px.style.maskImage = Px.style.webkitMaskImage = `url("${sx}")`, Zx.append(qx(gx, "SkyblockMapIconLayer"), Px, qx(sx, "SkyblockMapIconLayer SkyblockMapIconShade")), Zx
+     function DP(PP, JP, RP, AP) {
+       return PP.map((PP => nP(PP, JP, RP, AP))).join(", ")
```

#### 48. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L400` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1147) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L400)

```diff
-   42206: (xx, px, gx) => {
+   11262: (PP, JP, RP) => {
```

#### 49. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L402-L403` → after: `L1149-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1149-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1149-L1157) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L402-L403)

```diff
-       c: () => Zx,
-       e: () => Ux
+       A: () => lP,
+       e: () => GP,
+       i: () => sP,
+       k: () => fP,
+       l: () => SP,
+       p: () => jP,
+       t: () => wP,
+       v: () => gP,
+       w: () => IP
```

#### 50. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L405` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1159-L1160) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L405)

```diff
-     const Zx = 1 / .6,
+     var AP = RP(3927);
+     const fP = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
```

#### 51. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L407` → after: `L1162-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1162-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1162-L1170) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L407)

```diff
-         kind: "smokePuff"
+         J: "jump",
+         C: "crouch",
+         A: "attack",
+         P: "attack",
+         U: "use",
+         X: "extra",
+         G: "game",
+         Z: "zoom",
+         D: "drop"
```

#### 52. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L409-L448` → after: `L1172-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1172-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1172-L1202) · [Before (L409-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L409-L448)

```diff
-     class Ux {
-       constructor(xx, px, gx) {
-         this.style = xx, this.capacity = px, this.half = gx, this.particles = null, this.lastFrame = -1, this.hidden = !1
-       }
-       emit(xx, px, gx) {
-         let Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         return gx !== this.lastFrame && (this.lastFrame = gx, this.hidden || (this.particles || (this.particles = xx.createParticles(function(xx, px) {
-           var gx;
-           const [
-             [Ux, bx, Fx],
-             [fx, zx, kx]
-           ] = xx.colours, [sx, ax] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
-           return {
-             texture: null !== (gx = xx.texture) && void 0 !== gx ? gx : xx.soft ? Px : "square_particle",
-             capacity: px,
-             minLifeTime: xx.life[0] / Zx,
- ... (24 more removed lines; see GitHub link above)
+ 
+     function SP(PP) {
+       return PP ? ["X"] : ["P", "X"]
+     }
+     const GP = Object.freeze({
+       faces: null,
+       names: Object.freeze({}),
+       shop: !0,
+       bag: !0,
+       sprint: !0,
+       items: null,
+       rowIcons: AP.J,
+       pinnedIcons: Object.freeze({
+         rightOfCamera: null,
+         leftEnd: null
+       })
+ ... (15 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L450-L451` → after: `L1204-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1204-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1204-L1217) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L450-L451)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       const IP = JP => {
+           const RP = PP.querySelector(`.InGameUi ${JP}`);
+           return null !== RP && !RP.classList.contains("Hidden")
+         },
+         gP = [...PP.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((PP => PP.cloneNode(!0)));
+       return {
+         faces: Object.keys(sP).length > 0 ? sP : null,
+         names: SP,
+         shop: IP(".TouchInventoryKey.ShopKey"),
+         bag: IP(".TouchInventoryKey.BagKey"),
+         sprint: IP(".TouchSprintHit"),
+         items: gP.length > 0 ? gP : null,
+         rowIcons: JP,
+         pinnedIcons: RP
```

#### 54. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L453-L455` → after: `L1219-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1219-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1219-L1232) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L453-L455)

```diff
-       dispose() {
-         var xx;
-         null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
+     }
+ 
+     function wP(PP, JP) {
+       const {
+         faces: RP
+       } = PP;
+       return null === RP || fP.some((PP => sP[PP] === JP && void 0 !== RP[PP]))
+     }
+ 
+     function IP(PP, JP) {
+       const RP = {};
+       for (const AP of [...SP(JP), "G"]) {
+         const JP = PP.names[AP];
+         JP && (RP[sP[AP]] = JP)
```

#### 55. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L466` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1237) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L466)

```diff
-     function Ux(xx, px, gx) {
+     function gP(PP, JP) {
```

#### 56. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L468-L477` → after: `L1239-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1239-L1243) · [Before (L468-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L468-L477)

```diff
-         t: Ux
-       } = (0, Px.D)();
-       (0, Zx.d)(15e3, gx);
-       const bx = Math.ceil((px - Date.now()) / 6e4);
-       return bx <= 0 ? Ux(xx.rotatesSoon) : bx < 60 ? Ux(xx.rotatesMinutes, {
-         minutes: String(bx)
-       }) : Ux(xx.rotatesHours, {
-         hours: String(Math.floor(bx / 60)),
-         minutes: String(bx % 60)
-       })
+         faces: RP
+       } = PP;
+       if (null === RP) return [];
+       const AP = new Set(Object.keys(RP).map((PP => sP[PP])));
+       return SP(JP).filter((PP => !AP.has(sP[PP])))
```

#### 57. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L487` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1247) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L487)

```diff
-       xx.playSound(px, (0, Zx.g)("rpgHandleSmallLeather"), 1, 1), xx.playSound(px, "chestOpen", .6, 1)
+       PP.replaceChildren(...[...JP.childNodes].map((PP => PP.cloneNode(!0))))
```

#### 58. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L490` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1250) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L490)

```diff
-   42342: (xx, px, gx) => {
+   11257: (PP, JP, RP) => {
```

#### 59. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L492` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1252-L1253) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L492)

```diff
-       c: () => Fx
+       e: () => GP,
+       h: () => IP
```

#### 60. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L494-L497` → after: `L1255-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1255-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1255-L1269) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L494-L497)

```diff
-     var Zx = gx(74),
-       Px = gx(42345);
-     const Ux = 4,
-       bx = .0015;
+     var AP = RP(11251),
+       fP = RP(11247),
+       sP = RP(3927),
+       SP = RP(3994);
+     const GP = 2,
+       lP = new Set(["effects"]),
+       wP = (PP, JP, RP) => {
+         const AP = (0, fP.m)(JP).includes(PP) ? PP : (0, fP.m)(PP).includes(JP) ? JP : null;
+         if (null === AP || "joystick" === AP || "chat" === AP) return !1;
+         const GP = AP === PP ? JP : PP;
+         if ("menu" === AP) return (0, SP.w)(GP, RP.hudElements[GP]);
+         if ("hotbar" !== AP || !(0, fP.s)(GP)) return !0;
+         if ((0, sP.P)(RP.hudElements[GP]) || (0, sP.P)(RP.hudElements.inventory)) return !1;
+         return !(RP.hudLocked.includes(GP) || RP.hudLocked.includes("inventory")) || (0, sP.O)(RP.hudElements.hotbar)
+       };
```

#### 61. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L500-L558` → after: `L1272-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1272-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1272-L1344) · [Before (L500-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L500-L558)

```diff
-       const [fx, zx] = (0, Zx.useState)(Px.d);
-       (0, Zx.useEffect)((() => {
-         zx(Px.d)
-       }), [gx]), (0, Zx.useEffect)((() => {
-         const gx = xx.current;
-         if (!px || !gx) return;
-         const Zx = () => (0, Px.f)(gx.clientWidth, gx.clientHeight, Fx),
-           fx = xx => {
-             const px = gx.getBoundingClientRect();
-             return {
-               x: (xx.clientX - px.left) / px.width,
-               y: (xx.clientY - px.top) / px.height
-             }
-           },
-           kx = new Map;
-         let sx = {
- ... (43 more removed lines; see GitHub link above)
+       const gP = PP => (0, fP.A)(PP).some((PP => (0, sP.u)(RP.hudElements, PP) || (0, SP.u)(PP, RP, IP)));
+       if (gP(PP) || lP.has(PP)) return [];
+       const jP = PP => {
+           var JP, AP;
+           return "shop" === PP && 1 !== (null !== (JP = null === (AP = RP.hudElements.bag) || void 0 === AP ? void 0 : AP[2]) && void 0 !== JP ? JP : 1) || (0, fP.A)(PP).some((PP => void 0 !== RP.hudElements[PP]))
+         },
+         vP = fP.k.get(PP),
+         yP = JP.filter((JP => {
+           let {
+             id: RP
+           } = JP;
+           return vP ? vP.has(RP) && !gP(RP) : RP === PP
+         })),
+         zP = new Set;
+       for (const fP of JP) fP.id === PP || null !== vP && void 0 !== vP && vP.has(fP.id) || zP.has(fP.id) || gP(fP.id) || lP.has(fP.id) || yP.some((PP => {
+         let {
+ ... (57 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L560-L565` → after: `L1346-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1346-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1346-L1378) · [Before (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L560-L565)

```diff
-       }), [xx, px, gx, Fx]);
-       return {
-         view: fx,
-         zoomBy: px => {
-           const gx = xx.current;
-           gx && zx((xx => (0, Px.k)(xx, px, .5, .5, (0, Px.f)(gx.clientWidth, gx.clientHeight, Fx))))
+         return JP
+       };
+     let zP = yP(lP.h.getItem(IP));
+     const pP = () => {
+       zP = yP(lP.h.getItem(IP))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (PP => {
+       PP.key !== lP.h.userKeyToStorageKey(IP) && null !== PP.key || (pP(), GP.m.lg(gP, zP))
+     }));
+     const xP = () => zP,
+       LP = PP => {
+         zP = PP;
+         const JP = (PP => wP.d.flatMap((JP => {
+           const RP = PP[JP];
+           return void 0 === RP ? [] : [
+             [jP[JP], RP]
+ ... (17 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L570` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1395) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L570)

```diff
-   39751: (xx, px, gx) => {
+   11125: (PP, JP, RP) => {
```

#### 64. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L573` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1399) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L573)

```diff
-       g: () => Ux
+       f: () => fP
```

#### 65. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L575-L583` → after: `L1401-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1401-L1404) · [Before (L575-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L575-L583)

```diff
-     var Zx = gx(74);
-     class Px {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(xx) {
-         if (xx !== this.value) {
-           this.value = xx;
-           for (const xx of this.listeners) xx()
+     const AP = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const fP = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
```

#### 66. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L585-L588` → after: `L1406-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1406-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1406-L1418) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L585-L588)

```diff
-       }
-       claim(xx) {
-         return this.set(xx), () => {
-           this.value === xx && this.set(null)
+         claim(PP) {
+           return !(PP - this.lastSendMs < 2e3) && (this.lastSendMs = PP, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+         }
+       },
+       sP = (PP, JP, RP) => {
+         if (!PP.startsWith("/")) return [];
+         const AP = [];
+         for (let fP = JP.length - 1; fP >= 0 && AP.length < RP; fP--) {
+           const RP = JP[fP].trim();
+           RP.startsWith(PP) && RP !== PP && !AP.includes(RP) && AP.push(RP)
```

#### 67. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L591-L592` → after: `L1422-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1422-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1422-L1475) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L591-L592)

```diff
-       get() {
-         return this.value
+   },
+   11235: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       h: () => lP
+     });
+     var AP = RP(16),
+       fP = RP(1637),
+       sP = RP(115);
+     const SP = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+ ... (38 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L594-L597` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1477-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1477-L1484) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L594-L597)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         }
+     };
+ 
+     function GP() {
+       return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const lP = new class {
+       constructor(PP) {
+         this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 69. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L602-L605` → after: `L1519-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1519-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1519-L1523) · [Before (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L602-L605)

```diff
-       const [px, gx] = (0, Zx.useState)((() => xx.get()));
-       return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
-         gx(xx.get())
-       })))), [xx]), px
+       PP !== sP && (sP = PP, AP.m.lg(fP, PP))
+     }
+ 
+     function lP(PP, JP) {
+       return null !== PP && null !== JP && PP > JP
```

#### 70. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L608-L793` → after: `L1526-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1526-L1529) · [Before (L608-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L608-L793)

```diff
-   36989: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Px,
-       e: () => bx
-     });
-     const Zx = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (170 more removed lines; see GitHub link above)
+   11119: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return !PP.hidden && (JP || !PP.isRewardedAd)
+     }
```

#### 71. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L796-L822` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1532) · [Before (L796-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L796-L822)

```diff
-       let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof xx) {
-         if (!Number.isFinite(xx)) return "0";
-         if (Math.abs(xx) < 100) {
-           const px = xx < 0 ? "-" : "",
-             gx = Math.abs(xx);
-           return gx >= 10 ? `${px}${gx.toFixed(1).replace(/\.0$/,"")}` : `${px}${gx.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         px = BigInt(Math.floor(xx))
-       } else px = xx;
-       const Px = px < 0n ? -px : px,
-         Ux = px < 0n ? "-" : "",
-         bx = Px.toString();
-       if (bx.length <= gx) return `${Ux}${bx}`;
-       const Fx = 3 * Math.floor((bx.length - 1) / 3);
-       if (Fx < 3) return `${Ux}${bx}`;
- ... (11 more removed lines; see GitHub link above)
+       return "object" === typeof PP ? PP.option : PP
```

#### 72. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L824-L831` → after: `L1534-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1534-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1534-L1540) · [Before (L824-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L824-L831)

```diff
-     const Ux = Zx.map((xx => {
-       let {
-         threshold: px,
-         suffix: gx
-       } = xx;
-       return {
-         threshold: Number(px),
-         suffix: gx
+ 
+     function sP(PP, JP) {
+       var RP;
+       if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
+         for (const RP of PP.userInput.dropdownOptions)
+           if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
```

#### 73. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L833-L838` → after: `L1542-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1542-L1543) · [Before (L833-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L833-L838)

```diff
-     })).filter((xx => {
-       let {
-         threshold: px
-       } = xx;
-       return Number.isFinite(px)
-     }));
+       return PP.cost
+     }
```

#### 74. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L840-L853` → after: `L1545-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1545-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1545-L1548) · [Before (L840-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L840-L853)

```diff
-     function bx(xx) {
-       const px = Math.abs(xx),
-         gx = xx < 0 ? "-" : "";
-       for (const {
-           threshold: Zx,
-           suffix: Px
-         }
-         of Ux)
-         if (px >= Zx) {
-           const xx = px / Zx;
-           if (xx >= 1e3) return `${gx}${px.toExponential(2).replace("e+","e")}`;
-           let Ux;
-           return Ux = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${gx}${Ux}${Px}`
-         } return `${gx}${px}`
+     function SP(PP, JP, RP) {
+       var AP;
+       const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
+       return PP.filter((PP => !fP.includes(PP)))
```

#### 75. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L855-L884` → after: `L1550-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1550-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/185.js#L1550-L1555) · [Before (L855-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/185.js#L855-L884)

```diff
-   },
-   20604: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
-   },
-   22685: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
-   },
-   25066: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
-   },
-   26667: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
-   },
-   28341: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
-   },
- ... (14 more removed lines; see GitHub link above)
+     RP.d(JP, {
+       b: () => sP,
+       f: () => fP,
+       g: () => SP,
+       i: () => AP
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   40193: (xx, px, gx) => {
+   40473: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L6)

```diff
-       c: () => Ix,
+       e: () => pP,
+       f: () => LP,
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L8)

```diff
-       i: () => wx,
+       j: () => ZP,
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L10-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L11-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L10-L12)

```diff
-       p: () => ax,
-       r: () => dx,
-       s: () => cx
+       m: () => HP,
+       n: () => xP
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L14-L22)

```diff
-     var Zx = gx(36926),
-       Px = gx(3903),
-       Ux = gx(3911),
-       bx = gx(11056),
-       Fx = gx(1764),
-       fx = gx(39751),
-       zx = gx(74),
-       kx = gx(92),
-       sx = gx(1526);
+     var AP = RP(37095),
+       fP = RP(3902),
+       sP = RP(3904),
+       SP = RP(11053),
+       GP = RP(1781),
+       lP = RP(39959),
+       wP = RP(71),
+       IP = RP(93),
+       gP = RP(1536);
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L26-L27)

```diff
-       return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
-         children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
+       return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
+         children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L36-L37)

```diff
-       (0, Fx.h)(Px.i, (0, Px.E)());
-       const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
+       (0, GP.l)(fP.h, (0, fP.D)());
+       const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L40-L41)

```diff
-         gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
-       }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
+         RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
+       }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L51)

```diff
-       return px || (px = new fx.d, Nx.set(xx, px)), px
+       return JP || (JP = new lP.b, yP.set(PP, JP)), JP
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L61)

```diff
-         id: `clientGameHud-${px}`,
+         id: `clientGameHud-${JP}`,
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L69)

```diff
-       return (0, fx.g)(lx(xx))
+       return (0, lP.c)(zP(PP))
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L80)

```diff
-     const dx = new fx.d;
+     const HP = new lP.b;
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L83)

```diff
-       const xx = (0, fx.g)(dx);
+       const PP = (0, lP.c)(HP);
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L87)

```diff
-           "--top-hud-floor": `${xx}px`
+           "--top-hud-floor": `${PP}px`
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L95-L114` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L95) · [Before (L95-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L95-L114)

```diff
-   36926: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux
-     });
-     var Zx = gx(6098),
-       Px = gx(6105);
- 
-     function Ux(xx) {
-       let {
-         children: px,
-         showing: gx,
-         globallyUniqueKey: Ux,
-         alwaysMountChildren: bx = !1,
-         doGameplayStartStopOnShow: Fx = !0,
-         keepsMovement: fx = !1
-       } = xx;
- ... (4 more removed lines; see GitHub link above)
+   11053: (PP, JP, RP) => {
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L116-L117` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L97-L98) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L116-L117)

```diff
-       b: () => Ux,
-       f: () => Px
+       d: () => sP,
+       e: () => fP
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L134-L136` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L115-L117) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L134-L136)

```diff
-   57171: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       Smp2OnboardingUi: () => lx
+   42641: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L138-L149` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L119-L121) · [Before (L138-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L138-L149)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(43138),
-       Fx = gx(32),
-       fx = gx(40193),
-       zx = gx(3657),
-       kx = gx(2556),
-       sx = gx(4667),
-       ax = gx(24),
-       wx = gx(43130),
-       Nx = gx(1526);
+     var AP = RP(42639),
+       fP = RP(1536);
+     const sP = 1.5;
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L153` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L125-L127) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L153)

```diff
-         store: px
+         zoom: JP,
+         zoomInLabel: RP,
+         zoomOutLabel: SP
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L155-L188` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L129-L144) · [Before (L155-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L155-L188)

```diff
-       const gx = function(xx) {
-           const [px, gx] = (0, Zx.useState)((() => xx.get()));
-           return (0, Zx.useEffect)((() => {
-             const px = Fx.m.subscribe(wx.e, (xx => {
-               gx(xx)
-             }));
-             return gx(xx.get()), () => {
-               Fx.m.unsubscribe(px)
-             }
-           }), [xx]), px
-         }(px),
-         Px = (0, sx.c)(),
-         {
-           openInGameMenuName: Ux,
-           openEverythingMenuName: bx
-         } = (0, ax.p)(["openInGameMenuName", "openEverythingMenuName"]),
- ... (18 more removed lines; see GitHub link above)
+       return (0, fP.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, fP.jsx)("button", {
+           type: "button",
+           "aria-label": RP,
+           disabled: JP.view.zoom >= AP.b,
+           onClick: () => {
+             JP.zoomBy(sP)
+           },
+           children: "+"
+         }), (0, fP.jsx)("button", {
+           type: "button",
+           "aria-label": SP,
+           disabled: JP.view.zoom <= 1,
+           onClick: () => {
+             JP.zoomBy(1 / sP)
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L190-L208` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L146-L148) · [Before (L190-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L190-L208)

```diff
-           children: [(0, Nx.jsx)("span", {
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
-           }), (0, Nx.jsx)("div", {
-             className: "Smp2RewardIcon",
-             children: (0, Nx.jsx)(kx.d, {
-               itemName: gx.reward.icon,
-               amount: 1
-             })
-           }), (0, Nx.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, Nx.jsx)("strong", {
-               children: gx.reward.title
-             }), (0, Nx.jsx)("span", {
-               children: gx.reward.text
-             })]
- ... (3 more removed lines; see GitHub link above)
+           children: "\u2212"
+         })]
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L213` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L259) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L213)

```diff
-         path: px
+         icon: JP
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L215-L246` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L261-L266) · [Before (L215-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L215-L246)

```diff
-       const gx = px.steps[px.step],
-         Zx = (0, bx.k)(gx);
-       return (0, Nx.jsxs)("div", {
-         className: "Smp2PathCard",
-         children: [(0, Nx.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: px.title
-         }), (0, Nx.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: px.steps.map(((xx, gx) => (0, Nx.jsx)("span", {
-             className: Ux()("Smp2PathSegment", {
-               Filled: gx < px.step,
-               Current: gx === px.step
-             })
-           }, xx.key)))
- ... (16 more removed lines; see GitHub link above)
+       const RP = (0, AP.useCallback)((PP => {
+         null === PP || void 0 === PP || PP.replaceChildren((0, fP.e)(JP))
+       }), [JP]);
+       return (0, sP.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: RP
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L250` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L270) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L250)

```diff
-   39751: (xx, px, gx) => {
+   42506: (PP, JP, RP) => {
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L252` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L272) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L252)

```diff
-       d: () => Px,
+       e: () => TP,
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L255` → after: `L275-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L275-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/186.js#L275-L585) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/186.js#L255)

```diff
-     var Zx = gx(74);
+     const AP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       fP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       sP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var SP = RP(42512);
+     const GP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var lP = RP(42520);
+     var wP = RP(42524);
+     var IP = RP(42530);
+     const gP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     RP(71);
+     const jP = RP.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const vP = RP.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       yP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var zP = RP(20743),
+       pP = RP(22817),
+       xP = RP(25237),
+ ... (295 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   36909: (xx, px, gx) => {
+   40473: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L6)

```diff
-       d: () => Ux,
+       e: () => pP,
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L35` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L10-L12) · [Before (L10-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L10-L35)

```diff
-       m: () => Fx
-     });
-     var Zx = gx(110),
-       Px = gx(2176);
-     const Ux = ".bloxdreplay",
-       bx = "application/octet-stream";
- 
-     function Fx() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ux}`
-     }
- 
-     function fx() {
-       return !(0, Zx.isMobileApp)()
-     }
- 
-     function zx(xx) {
- ... (10 more removed lines; see GitHub link above)
+       l: () => jP,
+       m: () => HP,
+       n: () => xP
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L37-L50` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L14-L22) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L37-L50)

```diff
-     var Zx = gx(11341);
-     let Px = {
-       open: async () => {
-         throw new Error(Zx.c.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
- 
-     function Ux(xx) {
-       Px = xx
-     }
+     var AP = RP(37095),
+       fP = RP(3902),
+       sP = RP(3904),
+       SP = RP(11053),
+       GP = RP(1781),
+       lP = RP(39959),
+       wP = RP(71),
+       IP = RP(93),
+       gP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L187-L191` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L26-L27) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L187-L191)

```diff
-       const gx = null !== (px = xx.timeoutMs) && void 0 !== px ? px : "Error" === xx.type ? Px : Ux;
-       Zx.m.Ak("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: gx,
-         type: xx.type
+       return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
+         children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L238-L246` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L32-L45) · [Before (L238-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L238-L246)

```diff
-       return function() {
-         Ux() || xx(...arguments)
-       }
-     }
- 
-     function Fx(xx, px) {
-       if (null === xx || void 0 === xx) return !1;
-       const gx = Px();
-       return null === gx ? px(xx) : `${xx}` === `${gx}`
+       var JP;
+       let {
+         show: RP
+       } = PP;
+       (0, GP.l)(fP.h, (0, fP.D)());
+       const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
+       return (0, wP.useEffect)((() => {
+         var PP;
+         RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
+       }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
+         showing: RP,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === lP || void 0 === lP ? void 0 : lP.content
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L250-L297` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L50-L51) · [Before (L250-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L250-L297)

```diff
-       let px = Px();
-       return Zx.d.subscribe("_spectatorHud", (() => {
-         const gx = Px();
-         gx !== px && (px = gx, xx(gx))
-       }))
-     }
-   },
-   40323: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Px,
-       e: () => Zx
-     });
-     const Zx = 3,
-       Px = {
-         recording: !1,
-         clipping: !1,
- ... (32 more removed lines; see GitHub link above)
+       let JP = yP.get(PP);
+       return JP || (JP = new lP.b, yP.set(PP, JP)), JP
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L301-L306` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L55-L65) · [Before (L301-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L301-L306)

```diff
-       const px = new Set(xx);
-       (0, Px.b)(px, kx) || (kx = px, Ux.m.Ak(bx, kx))
-     }
- 
-     function lx() {
-       return sx
+       let {
+         placement: JP = "bottom"
+       } = PP;
+       const RP = (0, wP.useRef)(null);
+       return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
+         ref: RP,
+         id: `clientGameHud-${JP}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L310-L314` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L69) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L310-L314)

```diff
-       0 === xx.size && 0 === sx.size || (sx = new Map(xx), Ux.m.Ak(Fx, sx))
-     }
- 
-     function cx() {
-       return ax
+       return (0, lP.c)(zP(PP))
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L318-L364` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L73-L78) · [Before (L318-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L318-L364)

```diff
-       xx.length === ax.size && xx.every(((xx, px) => ax.get(xx) === px)) || (ax = new Map(xx.map(((xx, px) => [xx, px]))), Ux.m.Ak(fx, ax))
-     }
- 
-     function dx(xx, px, gx, Zx) {
-       if (! function(xx, px, gx) {
-           return xx.size > 0 || px.size > 0 || gx.size > 0
-         }(px, gx, Zx)) return xx;
-       const Px = xx => {
-         const Zx = gx.get(xx.name);
-         var Px;
-         return Zx ? null !== (Px = Zx.stepsAway) && void 0 !== Px ? Px : 1 : px.has(xx.name) ? -1 : 0
-       };
-       return [...xx].sort(((xx, px) => Px(xx) - Px(px) || ((xx, px) => {
-         const gx = Zx.get(xx.name),
-           Px = Zx.get(px.name);
-         return void 0 === gx || void 0 === Px ? (void 0 === gx ? 1 : 0) - (void 0 === Px ? 1 : 0) : Number(px.haveIngredients) - Number(xx.haveIngredients) || gx - Px
- ... (31 more removed lines; see GitHub link above)
+       let {
+         children: JP,
+         placement: RP = "bottom"
+       } = PP;
+       const AP = xP(RP);
+       return AP ? (0, IP.createPortal)(JP, AP) : null
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L368` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L83-L92) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L368)

```diff
-       return (0, Zx.d)(fx, cx)
+       const PP = (0, lP.c)(HP);
+       return (0, gP.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === PP ? void 0 : {
+           "--top-hud-floor": `${PP}px`
+         },
+         children: (0, gP.jsx)(pP, {
+           placement: "topCentre"
+         })
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L371` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L95) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L371)

```diff
-   40328: (xx, px, gx) => {
+   37095: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L373-L374` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L97) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L373-L374)

```diff
-       c: () => Ux,
-       f: () => Px
+       e: () => sP
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L376` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L99-L100) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L376)

```diff
-     let Zx = () => null;
+     var AP = RP(6171),
+       fP = RP(6177);
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L379-L383` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L103-L111) · [Before (L379-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L379-L383)

```diff
-       Zx = xx
-     }
- 
-     function Ux(xx, px) {
-       return Zx(xx, px)
+       let {
+         children: JP,
+         showing: RP,
+         globallyUniqueKey: sP,
+         alwaysMountChildren: SP = !1,
+         doGameplayStartStopOnShow: GP = !0,
+         keepsMovement: lP = !1
+       } = PP;
+       return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L386` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L114) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L386)

```diff
-   40056: (xx, px, gx) => {
+   11053: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L389-L393` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L117) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L389-L393)

```diff
-       g: () => lx,
-       i: () => Px,
-       l: () => Fx,
-       p: () => zx,
-       s: () => ax
+       e: () => fP
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L404-L479` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L120-L129) · [Before (L404-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L404-L479)

```diff
- 
-     function zx(xx) {
-       fx = xx
-     }
- 
-     function kx() {
-       const xx = document.createElement("div"),
-         {
-           style: px
-         } = xx;
-       return px.position = "absolute", px.left = "0", px.right = "0", px.pointerEvents = "none", xx
-     }
- 
-     function sx(xx) {
-       const px = kx();
-       return px.style[xx] = "0", px.style.height = 100 * Zx.c + "%", px.style.background = "#000000", px.style.pointerEvents = "auto", ax(px), px
- ... (60 more removed lines; see GitHub link above)
+     const fP = function(PP) {
+         const JP = {
+           cycle: PP,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return AP = JP, () => {
+           AP === JP && (AP = null)
+         }
+       },
+       sP = () => {
```

#### 19. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L481-L485` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L131) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L481-L485)

```diff
-         const Zx = xx !== this.markedHost;
-         if (!Zx && px === this.markedCovered) return !1;
-         var Ux, bx;
-         Zx && (null === (Ux = this.markedHost) || void 0 === Ux || null === (bx = Ux.parentElement) || void 0 === bx || bx.removeAttribute(Px));
-         return null === xx || void 0 === xx || null === (gx = xx.parentElement) || void 0 === gx || gx.setAttribute(Px, px ? "covered" : ""), this.markedHost = xx, this.markedCovered = px, Zx
+         return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
```

#### 20. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L503-L516` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L134-L136) · [Before (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L503-L516)

```diff
-   40247: (xx, px, gx) => {
-     gx.d(px, {
-       A: () => cx,
-       C: () => kx,
-       G: () => fx,
-       H: () => sx,
-       d: () => Zx,
-       g: () => Px,
-       k: () => Nx,
-       l: () => wx,
-       o: () => Fx,
-       r: () => Ix,
-       u: () => ax,
-       y: () => zx
+   57798: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Smp2OnboardingUi: () => zP
```

#### 21. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L518-L569` → after: `L138-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L138-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L138-L247) · [Before (L518-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L518-L569)

```diff
-     const Zx = Math.PI / 2 - .001,
-       Px = .0066 * Math.PI / 180,
-       Ux = 2 * Math.PI,
-       bx = 1e-9;
- 
-     function Fx(xx, px) {
-       px.heading = xx.heading, px.pitch = xx.pitch
-     }
- 
-     function fx(xx, px) {
-       const gx = px - xx;
-       return gx - Ux * Math.floor((gx + Math.PI) / Ux)
-     }
- 
-     function zx(xx, px, gx) {
-       return xx + fx(xx, px) * gx
- ... (36 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(43450),
+       GP = RP(23),
+       lP = RP(40473),
+       wP = RP(3646),
+       IP = RP(2537),
+       gP = RP(4739),
+       jP = RP(16),
+       vP = RP(43442),
+       yP = RP(1536);
+ 
+     function zP(PP) {
+       let {
+         store: JP
+ ... (94 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L572` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L250) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L572)

```diff
-   40573: (xx, px, gx) => {
+   39959: (PP, JP, RP) => {
```

#### 23. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L574-L577` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L252-L253) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L574-L577)

```diff
-       d: () => ax,
-       f: () => zx,
-       i: () => sx,
-       j: () => kx
+       b: () => fP,
+       c: () => sP
```

#### 24. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L579-L597` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L255) · [Before (L579-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L579-L597)

```diff
-     var Zx = gx(40247);
-     const Px = -10 * Math.PI / 180,
-       Ux = 80 * Math.PI / 180,
-       bx = 10 * Math.PI / 180;
-     let Fx = 0,
-       fx = 0;
- 
-     function zx(xx, px, gx) {
-       const Px = gx * Zx.g;
-       Fx += xx * Px, fx += px * Px
-     }
- 
-     function kx(xx) {
-       xx.dragHeading = Fx, xx.dragPitch = fx, Fx = 0, fx = 0
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(71);
```

#### 25. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L600-L640` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L258) · [Before (L600-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L600-L640)

```diff
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(xx) {
-         var px, gx;
-         const Px = null !== (px = xx.dragHeading) && void 0 !== px ? px : 0,
-           Ux = null !== (gx = xx.dragPitch) && void 0 !== gx ? gx : 0;
-         if (this.framePitch = 0, !Number.isFinite(Px) || !Number.isFinite(Ux) || 0 === Px && 0 === Ux) return;
-         this.yaw = (0, Zx.G)(0, this.yaw + Px);
-         const bx = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + Ux));
-         this.framePitch = bx - this.pitch, this.pitch = bx
-       }
-       get turned() {
-         return 0 !== this.yaw || 0 !== this.pitch
-       }
-       iJ(xx) {
-         this.yaw = xx.yaw, this.pitch = xx.pitch
- ... (25 more removed lines; see GitHub link above)
+         this.value = null, this.listeners = new Set
```

#### 26. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L642-L688` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L260-L263) · [Before (L642-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L642-L688)

```diff
-     }
-   },
-   40551: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx,
-       f: () => Px,
-       g: () => Ux,
-       j: () => Zx,
-       m: () => kx,
-       n: () => sx,
-       q: () => fx
-     });
-     const Zx = [0, 0, 1, 1],
-       Px = [.42, 0, 1, 1],
-       Ux = [0, 0, .58, 1],
-       bx = [.42, 0, .58, 1];
- ... (31 more removed lines; see GitHub link above)
+       set(PP) {
+         if (PP !== this.value) {
+           this.value = PP;
+           for (const PP of this.listeners) PP()
```

#### 27. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L694-L701` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L266-L268) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L694-L701)

```diff
-       if (!sx) {
-         let xx = 0,
-           px = 1;
-         kx = gx;
-         for (let Px = 0; Px < 12; Px++) {
-           const Px = fx(Zx, Ux, kx);
-           if (Math.abs(Px - gx) < 1e-6) break;
-           gx > Px ? xx = kx : px = kx, kx = (xx + px) / 2
+       claim(PP) {
+         return this.set(PP), () => {
+           this.value === PP && this.set(null)
```

#### 28. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L704-L718` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L271-L272) · [Before (L704-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L704-L718)

```diff
-       return fx(Px, bx, kx)
-     }
- 
-     function sx(xx) {
-       switch (xx) {
-         case "linear":
-           return Zx;
-         case "easeIn":
-           return Px;
-         case "easeOut":
-           return Ux;
-         case "easeInOut":
-           return bx;
-         default:
-           return xx
+       get() {
+         return this.value
```

#### 29. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L720-L778` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L274-L276) · [Before (L720-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L720-L778)

```diff
-     }
-   },
-   40058: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx,
-       g: () => Px,
-       h: () => Ux
-     });
-     const Zx = .12,
-       Px = 1 - 2 * Zx;
- 
-     function Ux(xx) {
-       return Math.abs(xx) > Px
-     }
-   },
-   36855: (xx, px, gx) => {
- ... (43 more removed lines; see GitHub link above)
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 30. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L1054-L1159` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/187.js#L282-L285) · [Before (L1054-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/187.js#L1054-L1159)

```diff
-       var px;
-       return !0 === (null === xx || void 0 === xx || null === (px = xx.customAttributes) || void 0 === px ? void 0 : px.cannotEnchant)
-     }
- 
-     function kx(xx, px) {
-       const {
-         max: gx
-       } = Fx[xx].at(-1);
-       return px <= gx
-     }
- 
-     function sx(xx) {
-       const px = Math.sin(xx / 80),
-         gx = xx => {
-           if (xx <= 0) return 0;
-           if (xx > 1) return 1;
- ... (90 more removed lines; see GitHub link above)
+       const [JP, RP] = (0, AP.useState)((() => PP.get()));
+       return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
+         RP(PP.get())
+       })))), [PP]), JP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   11121: (xx, px, gx) => {
+   37075: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L6)

```diff
-       b: () => bx
+       c: () => sP,
+       e: () => SP,
+       i: () => lP,
+       l: () => wP,
+       o: () => GP
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L10` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L12-L23) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L8-L10)

```diff
-     var Zx = gx(11123),
-       Px = gx(757),
-       Ux = gx(825);
+     var AP = RP(115),
+       fP = RP(2179);
+     const sP = ".bloxdreplay",
+       SP = "application/octet-stream";
+ 
+     function GP() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${sP}`
+     }
+ 
+     function lP() {
+       return !(0, AP.isMobileApp)()
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L14-L20` → after: `L230-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L230-L239) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L14-L20)

```diff
-       if ((0, Px.P)(xx)) return !0;
-       const bx = null !== (px = null === (gx = Ux.siteUsedData[Ux.siteUsed]) || void 0 === gx ? void 0 : gx.adConfig.showRewardedAds) && void 0 !== px && px;
-       for (const Px in xx) {
-         const px = xx[Px];
-         if (null !== px && void 0 !== px && px.items)
-           for (const xx in px.items)
-             if ((0, Zx.m)(px.items[xx], bx)) return !1
+       return null !== (PP = null === (JP = AP.b.get("_spectatorHud")) || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null
+     }
+ 
+     function sP() {
+       return null !== fP()
+     }
+ 
+     function SP(PP) {
+       return function() {
+         sP() || PP(...arguments)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L22` → after: `L241-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L241-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L241-L254) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L22)

```diff
-       return !0
+     }
+ 
+     function GP(PP, JP) {
+       if (null === PP || void 0 === PP) return !1;
+       const RP = fP();
+       return null === RP ? JP(PP) : `${PP}` === `${RP}`
+     }
+ 
+     function lP(PP) {
+       let JP = fP();
+       return AP.b.subscribe("_spectatorHud", (() => {
+         const RP = fP();
+         RP !== JP && (JP = RP, PP(RP))
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L25-L29` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L257-L260) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L25-L29)

```diff
-   67582: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       getClientGameLeaderboardKey: () => Zx.w,
-       getClientGameMapKey: () => Zx.z,
-       shopIsEmpty: () => Px.b
+   40631: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       i: () => AP
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L31-L32` → after: `L262-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L262-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L262-L268) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L31-L32)

```diff
-     var Zx = gx(3903),
-       Px = gx(11121)
+     const AP = 3,
+       fP = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L34` → after: `L270-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L270-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L270-L346) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L34)

```diff
-   11123: (xx, px, gx) => {
+   40644: (PP, JP, RP) => {
+     RP.d(JP, {
+       B: () => TP,
+       F: () => aP,
+       b: () => wP,
+       c: () => zP,
+       e: () => ZP,
+       i: () => HP,
+       l: () => DP,
+       p: () => nP,
+       r: () => pP,
+       u: () => yP,
+       w: () => LP,
+       z: () => hP
+     });
+     var AP = RP(1729),
+ ... (61 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L36` → after: `L348-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L348-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L348-L360) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L36)

```diff
-       return !xx.hidden && (px || !xx.isRewardedAd)
+       const RP = {
+         variation: PP,
+         itemName: JP
+       };
+       sP.m.lg(wP, RP)
+     }
+ 
+     function DP() {
+       yP([]), pP(new Map), LP([])
+     }
+ 
+     function TP() {
+       return (0, AP.e)(SP, vP)
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L40` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L379) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L40)

```diff
-       return "object" === typeof xx ? xx.option : xx
+       AP = PP
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L44-L48` → after: `L383-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L383-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L383-L460) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L44-L48)

```diff
-       var gx;
-       if ("dropdown" === (null === (gx = xx.userInput) || void 0 === gx ? void 0 : gx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
-         for (const gx of xx.userInput.dropdownOptions)
-           if (Px(gx) === px) return "object" === typeof gx ? gx.cost : xx.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", px)
+       return AP(PP, JP)
+     }
+   },
+   40312: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP,
+       d: () => zP,
+       h: () => fP,
+       i: () => GP,
+       m: () => wP,
+       o: () => jP
+     });
+     var AP = RP(40321);
+     const fP = "data-camera-fade",
+       sP = "data-catches-game-presses",
+       SP = "data-camera-fade-layer";
+ ... (62 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L50` → after: `L462-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L462-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L462-L529) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L50)

```diff
-       return xx.cost
+       setLetterbox(PP, JP) {
+         if (PP === this.letterbox) return;
+         if (!this.elements && !PP) return;
+         const {
+           top: RP,
+           bottom: AP
+         } = this.getElements();
+         this.letterbox = PP;
+         const fP = !JP || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         RP.style.transition = fP, AP.style.transition = fP, RP.style.transform = PP ? "translateY(0)" : "translateY(-100%)", AP.style.transform = PP ? "translateY(0)" : "translateY(100%)"
+       }
+       clear() {
+         const {
+           elements: PP
+         } = this;
+         PP && (this.markHost(null, !1), PP.fade.remove(), PP.top.remove(), PP.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L54-L56` → after: `L533-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L533-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L533-L539) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L54-L56)

```diff
-       var Zx;
-       const Px = null !== (Zx = gx.excludedPlayers) && void 0 !== Zx ? Zx : [px];
-       return xx.filter((xx => !Px.includes(xx)))
+       return PP + lP(PP, JP) * RP
+     }
+ 
+     function IP(PP) {
+       if (!Number.isFinite(PP)) return PP;
+       const JP = PP - sP * Math.floor(PP / sP);
+       return JP < sP ? JP : 0
```

#### 14. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L60` → after: `L576-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L576-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L576-L790) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L60)

```diff
-       i: () => Px,
+       g: () => gP,
+       j: () => IP
+     });
+     var AP = RP(40548);
+     const fP = -10 * Math.PI / 180,
+       sP = 80 * Math.PI / 180,
+       SP = 10 * Math.PI / 180;
+     let GP = 0,
+       lP = 0;
+ 
+     function wP(PP, JP, RP) {
+       const fP = RP * AP.d;
+       GP += PP * fP, lP += JP * fP
+     }
+ 
+     function IP(PP) {
+ ... (199 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L62` → after: `L792-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L792-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/188.js#L792-L883) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/188.js#L62)

```diff
-       m: () => Zx
+       p: () => gP
+     });
+     const AP = "Plugin|SeasonPass|RewardsCredited",
+       fP = 40;
+     var sP = RP(11639),
+       SP = RP(40695),
+       GP = RP(4070),
+       lP = RP(23);
+     let wP = null;
+ 
+     function IP(PP) {
+       wP = PP
+     }
+ 
+     function gP() {
+       const PP = wP;
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   11177: (xx, px, gx) => {
+   11114: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6-L45` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L6) · [Before (L6-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L6-L45)

```diff
-       e: () => Fx,
-       g: () => zx,
-       h: () => sx,
-       i: () => kx,
-       k: () => fx,
-       l: () => wx
-     });
-     var Zx = gx(32),
-       Px = gx(2404),
-       Ux = gx(1727),
-       bx = gx(1715);
-     const Fx = xx => {
-         var px, gx;
-         return (0, bx.j)() && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getGlyphForNoaAction(xx)) && void 0 !== px ? px : null
-       },
-       fx = "controllerGlyph:",
- ... (24 more removed lines; see GitHub link above)
+       c: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L47-L91` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L8-L10) · [Before (L47-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L47-L91)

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
- ... (29 more removed lines; see GitHub link above)
+     var AP = RP(11119),
+       fP = RP(766),
+       sP = RP(832);
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L94-L193` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L13-L20) · [Before (L94-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L94-L193)

```diff
-       const px = new Map;
-       for (const gx of xx.getNodes()) px.set(gx.name, gx);
-       return px
-     }
- 
-     function lx(xx, px, gx, Zx) {
-       wx(xx, !0), (0, fx.p)(xx, px.overlayColour), gx.attachTransformNode(xx, Zx, gx.getNamedNode(Zx, px.destNode))
-     }
-     class Ix {
-       constructor(xx, px, gx) {
-         this.Rl = xx, this.thinInstMgr = px, this.vG = gx, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(xx) {
-         const {
-           modelGlb: px,
-           texture: gx,
- ... (84 more removed lines; see GitHub link above)
+       var JP, RP;
+       if ((0, fP.J)(PP)) return !0;
+       const SP = null !== (JP = null === (RP = sP.siteUsedData[sP.siteUsed]) || void 0 === RP ? void 0 : RP.adConfig.showRewardedAds) && void 0 !== JP && JP;
+       for (const fP in PP) {
+         const JP = PP[fP];
+         if (null !== JP && void 0 !== JP && JP.items)
+           for (const PP in JP.items)
+             if ((0, AP.i)(JP.items[PP], SP)) return !1
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L195` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L22) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L195)

```diff
-       return gx
+       return !0
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L198` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L25) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L198)

```diff
-   45266: (xx, px, gx) => {
+   68205: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L200` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L27-L29) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L200)

```diff
-       openCharacterPreview: () => Xp
+       getClientGameLeaderboardKey: () => AP.x,
+       getClientGameMapKey: () => AP.z,
+       shopIsEmpty: () => fP.c
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L202-L535` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L31-L34) · [Before (L202-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L202-L535)

```diff
-     var Zx = gx(41729),
-       Px = gx(3009),
-       Ux = gx(734),
-       bx = gx(40735),
-       Fx = gx(2942),
-       fx = gx(40724),
-       zx = gx(43953),
-       kx = gx(44206),
-       sx = gx(45161),
-       ax = gx(40660),
-       wx = gx(44353),
-       Nx = gx(40777),
-       lx = gx(44367),
-       Ix = gx(45213),
-       cx = gx(40656),
-       vx = gx(45188),
- ... (318 more removed lines; see GitHub link above)
+     var AP = RP(3902),
+       fP = RP(11114)
+   },
+   11119: (PP, JP, RP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L537-L629` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L36) · [Before (L537-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L537-L629)

```diff
-       const [gx, Zx] = (0, bp.i)(xx, px, window.devicePixelRatio);
-       fp.setSize(Math.max(gx, Math.floor(xx)), Math.max(Zx, Math.floor(px)))
-     }
-     let Hp = 0;
-     class Bp {
-       constructor(xx, px) {
-         var gx;
-         this.framing = px, this.ready = Yp, this.dev = {
-           canvas: () => np,
-           captureFrame: xx => (0, Fp.c)((() => this.closed ? null : np), (xx => {
-             const px = kp.onAfterRenderObservable.addOnce(xx);
-             return () => {
-               kp.onAfterRenderObservable.remove(px)
-             }
-           }), xx),
-           isolateHead(xx) {
- ... (77 more removed lines; see GitHub link above)
+       return !PP.hidden && (JP || !PP.isRewardedAd)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L633-L641` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L40) · [Before (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L633-L641)

```diff
-       let {
-         yaw: px,
-         pitch: gx,
-         radius: Zx,
-         target: Px
-       } = xx;
-       dp.orbit((() => {
-         zp.alpha = px, zp.beta = gx, Zx && (zp.radius = Zx), Px && zp.target.set(Px[0], Px[1], Px[2])
-       }))
+       return "object" === typeof PP ? PP.option : PP
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L645-L728` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L44-L48) · [Before (L645-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L645-L728)

```diff
-       return xx.appendChild(np), fp || function() {
-         fp = new zx.c(np, !0, {
-           preserveDrawingBuffer: !0
-         });
-         const xx = (0, Px.g)();
-         fp.cbx = xx.Ts.engine.cbx, kp = new kx.c(fp), kp.clearColor = new Nx.b(0, 0, 0, 0), kp.ambientColor = new Nx.Color3(1, 1, 1), zp = new sx.b("Ic", 0, 0, 1, ax.rN.Zero(), kp), zp.attachControl(np, !0), zp.panningSensibility = 0, dp = new Rx(zp, hp, Up.d.player.pitch), Yp =  … [truncated]
-           sp = px.meshApi, ap = px.capeMesh, wp = xx.Ts.lG, Np = (0, Zx.m)("Player", hp, !0, !0), wp.setPosition(Np, 0, -hp, 0);
-           const gx = wp.getNamedNode(Np, "BodyMesh");
-           wp.attachTransformNode(ap, Np, gx), wp.set(Np, "aOpacity", 1), wp.Rm(Np, "aOpacity", 1), Ip = new vx.d(kp, wp, Np), cp = new Xx(kp, hp), vp = new rx(kp, hp), lp = new cx.AnimatorState, lp.Va = xx, lp.thinInstMgr = wp, lp.vG = Np, lp.CUx = wp.VUx(Np, 0), lp.modelLifeform … [truncated]
-           const Px = ap.Wm().boundingBox;
-           ap.position.y = ((24 - Px.maximum.y + Px.minimum.y) / 2 - 1 / 32) / hp, ap.position.z = -1 / hp, ap.rotationQuaternion = null;
-           const Ux = Math.PI / 18,
-             bx = Px.maximum.y / hp;
-           ap.rotation.x = Ux;
-           const Fx = Math.cos(Ux),
-             fx = Math.sin(Ux);
- ... (68 more removed lines; see GitHub link above)
+       var RP;
+       if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
+         for (const RP of PP.userInput.dropdownOptions)
+           if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L730-L776` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L50) · [Before (L730-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L730-L776)

```diff
-       hold() {
-         this.heldOrientation = Px(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, Zx.Jl)(new Error("Game view size held for 60 s"))
-         }), 6e4)
-       }
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const xx of this.resizers) xx()
-           }
-         }), 1e3)
-       }
-       heldSizer(xx) {
-         let px = !1;
- ... (31 more removed lines; see GitHub link above)
+       return PP.cost
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L791-L793` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L54-L56) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L791-L793)

```diff
-       let [Ux, bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, px], Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zx, fx = Math.min(Number.isFinite(gx) && gx > 0 ? gx : 1, Px);
-       const zx = Math.max(0, Ux, xx) * Math.max(0, bx, px) * fx * fx;
-       return zx > Fx && (fx *= Math.sqrt(Fx / zx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, px) * fx))]
+       var AP;
+       const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
+       return PP.filter((PP => !fP.includes(PP)))
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L799` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L60) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L799)

```diff
-       d: () => bx,
+       f: () => fP,
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L801-L1125` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/189.js#L62) · [Before (L801-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/189.js#L801-L1125)

```diff
-       j: () => fx
-     });
-     var Zx = gx(32);
-     const Px = "touchSprintChanged";
-     let Ux = !0;
- 
-     function bx() {
-       return Ux
-     }
- 
-     function Fx(xx) {
-       xx !== Ux && (Ux = xx, Zx.m.Ak(Px, xx))
-     }
- 
-     function fx(xx, px) {
-       return null !== xx && null !== px && xx > px
- ... (309 more removed lines; see GitHub link above)
+       i: () => AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   36943: (xx, px, gx) => {
+   11175: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L6)

```diff
-       e: () => sx
+       d: () => GP,
+       e: () => wP,
+       i: () => gP,
+       m: () => IP,
+       p: () => lP,
+       s: () => vP
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L22` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L13-L35) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L8-L22)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1812),
-       bx = gx(1809),
-       Fx = gx(2570),
-       fx = gx(2357),
-       zx = gx(1526);
- 
-     function kx(xx) {
-       return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
-         ...xx,
-         style: {
-           ...xx.style,
-           colour: void 0,
-           color: void 0
+     var AP = RP(23),
+       fP = RP(2400),
+       sP = RP(1740),
+       SP = RP(1725);
+     const GP = PP => {
+         var JP, RP;
+         return (0, SP.m)() && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getGlyphForNoaAction(PP)) && void 0 !== JP ? JP : null
+       },
+       lP = "controllerGlyph:",
+       wP = PP => {
+         var JP, RP;
+         return null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconName(PP)) && void 0 !== JP ? JP : `${lP}xbox/${PP}`
+       },
+       IP = PP => PP.startsWith(lP),
+       gP = PP => {
+         var JP, RP;
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L24-L93` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L37) · [Before (L24-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L24-L93)

```diff
-       } : xx)) : xx
-     }
- 
-     function sx(xx) {
-       var px, gx;
-       let {
-         title: Zx,
-         buttonText: sx,
-         onClick: ax,
-         analyticsClick: wx,
-         touchPressOn: Nx,
-         compact: lx = !1
-       } = xx;
-       return (0, zx.jsxs)("div", {
-         className: Px()("ShopHyperOffer", {
-           Compact: lx
- ... (54 more removed lines; see GitHub link above)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L95` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L39) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L95)

```diff
-   43028: (xx, px, gx) => {
+   45632: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L97-L98` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L41-L45) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L97-L98)

```diff
-       b: () => Ux,
-       f: () => bx
+       c: () => pP,
+       g: () => jP,
+       j: () => yP,
+       n: () => vP,
+       q: () => zP
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L100-L101` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L47-L53) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L100-L101)

```diff
-     var Zx = gx(32),
-       Px = gx(1720);
+     var AP = RP(433),
+       fP = RP(2951),
+       sP = RP(151),
+       SP = RP(40965),
+       GP = RP(41201),
+       lP = RP(41055),
+       wP = RP(41431);
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L104` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L56) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L104)

```diff
-         this.sliceEvent = xx, this.slices = px, this.seq = 0
+         this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L106-L107` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L58-L59) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L106-L107)

```diff
-       get(xx) {
-         return this.slices[xx]
+       get lengthSeconds() {
+         return this.pose.clip.lengthSeconds
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L109-L110` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L61-L63) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L109-L110)

```diff
-       set(xx, px) {
-         this.slices[xx] = px, Zx.m.Ak(this.sliceEvent(xx), px, !0)
+       write(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.pose.pose(PP, JP), (0, wP.p)(this.pose, this.nodes)
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L226-L284` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L68-L69) · [Before (L226-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L226-L284)

```diff
-       var px;
-       let {
-         store: gx,
-         variation: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, dx.D)(), bx = (0, ox.f)(gx, "leaderboard"), Fx = (0, ox.f)(gx, "spectators"), fx = (0, qx.s)(), [, sx = "", ax = "", lx = "", , cx = []] = null !== (px = (0, ox.f)(gx, "hud").wire) && void 0 !== px ? px : [], hx = cx.filter((xx => xx[3] > 0)), nx = (0, Lx.I)(hx, lx) … [truncated]
-       return (0, Tx.jsx)(Yx.g, {
-         titleId: "bedwarsBoardTitle",
-         title: Px(`${Cx}mode_${null!==Zx&&void 0!==Zx?Zx:"4v4v4v4"}`),
-         className: zx()("BedwarsBoard", {
-           BedwarsBoardCols3: Kx(cx.length)
-         }),
-         leading: (0, Tx.jsxs)(vx.L, {
-           className: "BedwarsBoardLeave",
- ... (43 more removed lines; see GitHub link above)
+       PP.unfreezeWorldMatrix();
+       for (const JP of PP.getChildren()) gP(JP)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L286-L287` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L71) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L286-L287)

```diff
- 
-     function Qx(xx) {
+     async function jP(PP, JP, RP, AP) {
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L289-L291` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L73-L74) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L289-L291)

```diff
-         team: [px, gx, Zx, , Px],
-         mine: Ux,
-         rows: bx
+         keepTransforms: fP,
+         backFaceCulling: sP
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L293-L355` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L76-L82) · [Before (L293-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L293-L355)

```diff
-       const {
-         t: Fx
-       } = (0, dx.D)(), fx = (0, qx.s)(), kx = (0, qx.n)(), sx = (0, lx.g)("lobbyLeaderboardRows"), ax = (0, lx.g)("players"), wx = [{
-         key: "name",
-         header: (0, Tx.jsxs)("span", {
-           className: "MatchBoardTeam",
-           children: [(0, Tx.jsxs)("span", {
-             className: "BedwarsBoardTeamName",
-             children: [(0, Tx.jsx)(Dx, {
-               team: px,
-               gone: "gone" === gx
-             }), (0, Lx.m)(Fx, px), Ux && (0, Tx.jsxs)("span", {
-               className: "MatchBoardYou",
-               children: [" \xb7 ", Fx(`${Cx}you`)]
-             })]
-           }), (0, Tx.jsxs)("span", {
- ... (47 more removed lines; see GitHub link above)
+       const SP = await (0, lP.m)(JP, PP),
+         GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
+       (0, lP.q)(SP, GP, {
+         keepTransforms: fP,
+         backFaceCulling: sP,
+         onProcessedMesh: JP => {
+           PP.JGP(JP, !1), JP.isVisible = !1
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L357-L361` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L84-L86) · [Before (L357-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L357-L361)

```diff
-       })
-     }
- 
-     function Kx(xx) {
-       return 3 === xx || 5 === xx || 6 === xx
+       });
+       for (const lP of SP.rootNodes) gP(lP);
+       return SP
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L365-L370` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L90) · [Before (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L365-L370)

```diff
-       var gx;
-       if ((null === xx || void 0 === xx ? void 0 : xx.name) !== px) return px;
-       const Zx = null === (gx = xx.cosmetics) || void 0 === gx ? void 0 : gx.nameColour;
-       return (0, Tx.jsx)(cx.e, {
-         text: (0, sx.x)(xx.ranks, px, Zx === ax.e ? void 0 : Zx)
-       })
+       for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L374-L383` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L94-L96) · [Before (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L374-L383)

```diff
-       var px, gx;
-       const Zx = null === xx || void 0 === xx || null === (px = xx.values) || void 0 === px ? void 0 : px.rank,
-         Px = null === xx || void 0 === xx || null === (gx = xx.values) || void 0 === gx ? void 0 : gx.mmrDisplay;
-       return void 0 === Zx || void 0 === Px ? null : (0, Tx.jsxs)(Tx.Fragment, {
-         children: [(0, Tx.jsx)(cx.e, {
-           text: Zx
-         }), " \xb7 ", (0, Tx.jsx)(cx.e, {
-           text: Px
-         })]
-       })
+       const JP = new Map;
+       for (const RP of PP.getNodes()) JP.set(RP.name, RP);
+       return JP
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L388-L389` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/190.js#L99-L100) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/190.js#L388-L389)

```diff
-     function Mx(xx) {
-       return `bedwars:${xx}`
+     function zP(PP, JP, RP, AP) {
+       vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
```
