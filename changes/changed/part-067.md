# Changed — Bundle Modifications Report (Part 067 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `67 / 133` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L196-L199` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L606-L608) · [Before (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L196-L199)

```diff
-     function hP(PP, JP) {
-       var RP = PP._modifiersHeldThroughBlur;
-       if (RP && JP.isTrusted && document.hasFocus())
-         for (var AP in RP) delete RP[AP], PP._keyStates[AP] && AP !== JP.code && (DP(JP, AP) || iP(PP, AP))
+     function Mt(tt, pt, ht, Lt, At) {
+       const bt = Qt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix … [truncated]
+       return bt && (bt.ray = pt), bt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L202-L203` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L611-L612) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L202-L203)

```diff
-     function aP(PP) {
-       return 1 === PP ? 4 : 2 === PP ? 2 : 1 << PP
+     function Ct(tt, pt, ht, Lt, Rt, At) {
+       return Yt(tt, (Lt => Tt(tt, pt, ht, Lt, Rt || null)), Lt, At)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L207-L213` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L616) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L207-L213)

```diff
-       var fP = JP.isTrusted && "number" === typeof JP.buttons,
-         sP = PP._maskedPresses || (PP._maskedPresses = {});
-       if (AP && (sP["Mouse" + (RP + 1)] = fP && 0 !== (JP.buttons & aP(RP))), fP && (-1 === RP && 0 !== JP.buttons && (PP._wheelButtonsReported = !0), -1 !== RP || PP._wheelButtonsReported))
-         for (var SP = 0; SP < 5; SP++) {
-           var GP = "Mouse" + (SP + 1);
-           SP === RP || !sP[GP] || !PP._keyStates[GP] || JP.buttons & aP(SP) || (sP[GP] = !1, iP(PP, GP))
-         }
+       return Yt(tt, (ht => (tt._pickWithRayInverseMatrix || (tt._pickWithRayInverseMatrix = Rt.c.Identity()), ht.invertToRef(tt._pickWithRayInverseMatrix), tt._cachedRayForTransform || (tt._cachedRayForTransform = mt.Zero()), mt.TransformToRef(pt, tt._pickWithRayInverseMatrix, tt … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L217-L247` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L620-L627) · [Before (L217-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L217-L247)

```diff
-       const RP = {
-           code: JP,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         AP = fP;
-       fP = RP;
-       try {
-         WP(JP, !1, PP, RP)
-       } finally {
-         fP = AP
-       }
-     }
- 
-     function WP(PP, JP, RP, AP) {
-       var fP = RP._keyBindmap[PP];
- ... (15 more removed lines; see GitHub link above)
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         Lt = arguments.length > 3 ? arguments[3] : void 0,
+         At = arguments.length > 4 ? arguments[4] : void 0;
+       Lt || (Lt = tt.getWorldMatrix()), pt.length = ht, At ? pt.origin.Jw(At) : pt.origin.Jw(tt.position);
+       const bt = Rt.n.ar[2];
+       bt.set(0, 0, tt._scene.useRightHandedSystem ? -1 : 1);
+       const Ut = Rt.n.ar[3];
+       return Rt.s.TransformNormalToRef(bt, Lt, Ut), Rt.s.NormalizeToRef(Ut, pt.direction), pt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L251` → after: `L631-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L631-L640) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L251)

```diff
-       return PP ? !JP : JP
+       pt && (pt.prototype.getForwardRay = function() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
+           pt = arguments.length > 1 ? arguments[1] : void 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         return lt(this, new mt(Rt.s.Zero(), Rt.s.Zero(), tt), tt, pt, ht)
+       }, pt.prototype.getForwardRayToRef = function(tt) {
+         return lt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
+       }), tt && (et.c._IsPickingAvailable = !0, tt.prototype.createPickingRay = function(tt, pt, ht, Lt) {
+         return Tt(this, tt, pt, ht, Lt, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L254-L262` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L644) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L254-L262)

```diff
-   43054: (PP, JP, RP) => {
-     function AP(PP, JP, RP, AP, fP) {
-       var sP = {};
-       return Object.keys(AP).forEach((function(PP) {
-         sP[PP] = AP[PP]
-       })), sP.enumerable = !!sP.enumerable, sP.configurable = !!sP.configurable, ("value" in sP || sP.initializer) && (sP.writable = !0), sP = RP.slice().reverse().reduce((function(RP, AP) {
-         return AP(PP, JP, RP) || RP
-       }), sP), fP && void 0 !== sP.initializer && (sP.value = sP.initializer ? sP.initializer.call(fP) : void 0, sP.initializer = void 0), void 0 === sP.initializer && (Object.defineProperty(PP, JP, sP), sP = null), sP
-     }
+   57720: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L264` → after: `L646-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L646-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L646-L670) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L264)

```diff
-       e: () => AP
+       c: () => At.B
+     });
+     var Lt = ht(44923),
+       Rt = ht(45044),
+       At = ht(57729);
+     let bt = !1;
+     bt || (bt = !0, (0, At.c)(Lt.g, Rt.c), Lt.g.prototype.createPickingRayToRef = function(tt, pt, ht, Lt, Rt) {
+       let bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, At.k)(this, tt, pt, ht, Lt, Rt, bt, Ut)
+     }, Lt.g.prototype.createPickingRayInCameraSpace = function(tt, pt, ht) {
+       return (0, At.h)(this, tt, pt, ht)
+     }, Lt.g.prototype.createPickingRayInCameraSpaceToRef = function(tt, pt, ht, Lt) {
+       return (0, At.g)(this, tt, pt, ht, Lt)
+     }, Lt.g.prototype.pickWithBoundingInfo = function(tt, pt, ht, Lt, Rt) {
+       return (0, At.s)(this, tt, pt, ht, Lt, Rt)
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L267-L274` → after: `L673-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L673-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L673-L925) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L267-L274)

```diff
-   43052: (PP, JP, RP) => {
-     function AP(PP, JP, RP, AP) {
-       RP && Object.defineProperty(PP, JP, {
-         enumerable: RP.enumerable,
-         configurable: RP.configurable,
-         writable: RP.writable,
-         value: RP.initializer ? RP.initializer.call(AP) : void 0
-       })
+   57737: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41225),
+       bt = ht(45084),
+       Ut = ht(57741),
+       Gt = ht(45047),
+       et = ht(41278);
+     let kt = (() => {
+         var tt;
+         let pt, ht, Gt, et, kt, mt, Tt, Ot, rt = Ut.d,
+           ft = [],
+           Kt = [],
+ ... (237 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L278` → after: `L953-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L953-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L953-L4594) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L278)

```diff
-     })
+     });
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(42956);
+     class bt {
+       constructor() {
+         this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
+       }
+       startDirectionFunction(tt, pt, ht, At) {
+         const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
+           Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
+           Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
+         if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
+         Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
+       }
+       startPositionFunction(tt, pt, ht, At) {
+ ... (3626 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   45387: (PP, JP, RP) => {
+   45888: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L8)

```diff
-       m: () => gP
+       l: () => et
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L89` → after: `L10-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L10-L294) · [Before (L10-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L10-L89)

```diff
-     var AP = RP(43070),
-       fP = RP(2412),
-       sP = RP(1551),
-       SP = RP(45149),
-       GP = RP(45156),
-       lP = RP(45168);
-     const wP = new AP.e;
-     let IP = {};
- 
-     function gP(PP) {
-       return IP[PP]
-     }
-     const jP = new sP.e;
- 
-     function vP(PP) {
-       return jP.add(PP)
- ... (64 more removed lines; see GitHub link above)
+     var Lt, Rt = ht(41267),
+       At = ht(41225);
+     ! function(tt) {
+       tt[tt.CW = 0] = "CW", tt[tt.CCW = 1] = "CCW"
+     }(Lt || (Lt = {}));
+     class bt {
+       static Interpolate(tt, pt, ht, Lt, Rt) {
+         if (0 === tt) return 0;
+         const At = 1 - 3 * Lt + 3 * pt,
+           bt = 3 * Lt - 6 * pt,
+           Ut = 3 * pt;
+         let Gt = tt;
+         for (let et = 0; et < 5; et++) {
+           const pt = Gt * Gt;
+           Gt -= (At * (pt * Gt) + bt * pt + Ut * Gt - tt) * (1 / (3 * At * pt + 2 * bt * Gt + Ut)), Gt = Math.min(1, Math.max(0, Gt))
+         }
+ ... (269 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L91-L93` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L296-L298) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L91-L93)

```diff
-   58631: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       packetTapSource: () => jP
+   42956: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L95-L218` → after: `L300-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L300-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L300-L335) · [Before (L95-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L95-L218)

```diff
-     var AP = RP(2437),
-       fP = RP(45122),
-       sP = RP(6833),
-       SP = RP(45387),
-       GP = RP(39781),
-       lP = RP(16),
-       wP = RP(6846);
- 
-     function IP(PP) {
-       const JP = PP.host(),
-         RP = [],
-         AP = [NaN, NaN, NaN];
-       let sP = Number.MAX_SAFE_INTEGER,
-         SP = !1;
-       if (null !== JP && void 0 !== JP && JP.isCoreRunning)
-         if (JP.api.readPosition(JP.api.localId, AP)) {
- ... (108 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
+     class At {
+       static DeepCopy(tt, pt, ht, At) {
+         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Ut = function(tt) {
+           const pt = [];
+           do {
+             const ht = Object.getOwnPropertyNames(tt);
+             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
+           } while (tt = Object.getPrototypeOf(tt));
+           return pt
+         }(tt);
+         for (const et of Ut) {
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L222` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L339) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L222)

```diff
-   43070: (PP, JP, RP) => {
+   42964: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L224` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L341) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L224)

```diff
-       e: () => AP
+       c: () => Lt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L227-L282` → after: `L344-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L344-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/316.js#L344-L408) · [Before (L227-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/316.js#L227-L282)

```diff
-       constructor() {
-         this.members = new Map
-       }
-       apply(PP) {
-         const JP = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const AP of PP.GP) {
-           let PP = this.members.get(AP.lP);
-           if (PP || (PP = {
-               name: null,
-               settings: {}
-             }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
-             const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
- ... (40 more removed lines; see GitHub link above)
+       static _CheckLimit(tt, pt) {
+         let ht = Lt._LogLimitOutputs[tt];
+         return ht ? ht.current++ : (ht = {
+           limit: pt,
+           current: 1
+         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
+       }
+       static _GenerateLimitMessage(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const ht = Lt._LogLimitOutputs[tt];
+         if (!ht || !Lt.MessageLimitReached) return;
+         const Rt = this._Levels[pt];
+         ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
+       }
+       static _AddLogEntry(tt) {
+         Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L6` → after: `L4-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L70) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L6)

```diff
-   43822: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       default: () => nJ
+   43107: (tt, pt, ht) => {
+     var Lt = {
+       "./cape_cow_cream.png": 30747,
+       "./cape_cow_normal.png": 30755,
+       "./cape_creator_level1.png": 30758,
+       "./cape_creator_level2.png": 30763,
+       "./cape_creator_level3.png": 30770,
+       "./cape_gift.png": 30775,
+       "./cape_none.png": 30779,
+       "./cape_pig.png": 30788,
+       "./cape_sheep.png": 30792,
+       "./cape_super.png": 30800,
+       "./cape_super_inverted.png": 30806,
+       "./cape_youtuber.png": 30814
+     };
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L9` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L72) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L9)

```diff
-     const AP = 2.5,
-       fP = 1500,
+     const Lt = 130,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L29` → after: `L74-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L74-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L74-L224) · [Before (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L29)

```diff
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var SP = RP(71),
-       GP = RP(3902),
-       lP = RP(1337),
-       wP = RP.n(lP),
-       IP = RP(40473),
-       gP = RP(1442),
-       jP = RP(1781);
- 
-     function vP(PP, JP) {
-       (0, SP.useLayoutEffect)((() => {
-         if (!JP) return;
- ... (3 more removed lines; see GitHub link above)
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+           hat_13_6: 148,
+           hat_14_0: 170,
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L31-L42` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L226-L238) · [Before (L31-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L31-L42)

```diff
-       }), [PP, JP])
-     }
-     var yP = RP(40511),
-       zP = RP(23);
-     const pP = "fortsRoundChanged",
-       xP = "fortsSelfChanged",
-       LP = "fortsToastChanged",
-       HP = "fortsMarkersChanged",
-       ZP = "fortsRoundEndChanged",
-       nP = "fortsFrozenByChanged",
-       DP = "fortsItemChanged",
-       TP = "fortsBoardChanged";
+       }
+   },
+   43507: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ut,
+       f: () => et,
+       i: () => Gt,
+       m: () => mt
+     });
+     var Lt = ht(131),
+       Rt = ht(2945),
+       At = ht(43514);
+     const bt = ["hat", "head"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L45-L70` → after: `L241-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L241-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L241-L249) · [Before (L45-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L45-L70)

```diff
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
-           intro: null
- ... (10 more removed lines; see GitHub link above)
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = tt, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.sK = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L72-L78` → after: `L251-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L251-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L251-L284) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L72-L78)

```diff
-       receiveRound(PP) {
-         let JP = "round" === PP[0] && "starting" !== PP[5] ? performance.now() + PP[4] : 0;
-         const RP = this.round.endsAt;
-         0 !== JP && 0 !== RP && Math.abs(JP - RP) < 1e3 && (JP = RP), this.round = {
-           wire: PP,
-           endsAt: JP
-         }, "round" === PP[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), zP.m.lg(pP, this.round, !0)
+       step(tt) {
+         var pt;
+         const {
+           feet: ht,
+           heading: Lt,
+           tuning: Rt
+         } = tt, At = Math.min(Math.max(tt.dt, 0), .1), {
+           pose: bt,
+           sK: Ut,
+           target: et
+         } = this;
+         if (this.started && At > 0) {
+           const tt = Math.hypot(ht[0] - this.lastFeet[0], ht[1] - this.lastFeet[1], ht[2] - this.lastFeet[2]);
+           this.speed += (tt / At - this.speed) * Math.min(At / .15, 1)
+         }
+         this.lastFeet[0] = ht[0], this.lastFeet[1] = ht[1], this.lastFeet[2] = ht[2];
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L80-L93` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L286-L287) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L80-L93)

```diff
-       receiveSelf(PP) {
-         let [JP, RP, AP, fP, sP, SP, GP] = PP;
-         const lP = performance.now(),
-           wP = this.self.frozenEndsAt > lP;
-         this.self = {
-           reloadEndsAt: lP + JP,
-           reloadMs: Math.max(1, RP),
-           frozenEndsAt: AP > 0 ? lP + AP : 0,
-           frozenMs: AP > 0 ? wP ? this.self.frozenMs : AP : 1,
-           thawing: fP,
-           protectedEndsAt: sP > 0 ? lP + sP : 0,
-           frost: SP,
-           frostMax: Math.max(1, GP)
-         }, zP.m.lg(xP, this.self, !0)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L95-L103` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L289-L290) · [Before (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L95-L103)

```diff
-       receiveToast(PP) {
-         this.toasts = {
-           ...this.toasts,
-           [PP[0]]: {
-             wire: PP,
-             key: ++this.toastKey,
-             until: performance.now() + PP[4]
-           }
-         }, zP.m.lg(LP, this.toasts, !0)
+       tricking(tt) {
+         return void 0 !== tt.trick && this.trickS < tt.trick.lengthS
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L105-L106` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L292-L298) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L105-L106)

```diff
-       receiveMarkers(PP) {
-         this.markers = PP, this.markersAt = performance.now(), zP.m.lg(HP, this.markers, !0)
+       stepTrick(tt, pt, ht) {
+         var Lt;
+         this.trickS += ht;
+         const {
+           trick: Rt
+         } = tt;
+         Rt && void 0 !== (null === (Lt = tt.clips) || void 0 === Lt ? void 0 : Lt.trick) && pt && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Rt)), this.untilTrickS -= ht, this.untilTrickS <= 0 && !this.tricking(tt) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L108-L114` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L300-L305) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L108-L114)

```diff
-       receiveRoundEnd(PP) {
-         const JP = "roundEnd" === PP[0] ? performance.now() + PP[6] : 0;
-         this.roundEnd = {
-           wire: PP,
-           key: this.roundEnd.key + 1,
-           nextAt: JP
-         }, zP.m.lg(ZP, this.roundEnd, !0)
+       trickGap(tt) {
+         let {
+           minGapS: pt,
+           maxGapS: ht
+         } = tt;
+         return pt + (ht - pt) * this.random()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L116-L123` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L307-L308) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L116-L123)

```diff
-       receiveItem(PP) {
-         let [JP, RP, AP, fP] = PP;
-         this.item = {
-           item: JP,
-           charges: RP,
-           endsAt: performance.now() + AP,
-           ms: Math.max(1, fP)
-         }, zP.m.lg(DP, this.item, !0)
+       zh(tt, pt) {
+         return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.tricking(pt) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L125-L126` → after: `L310-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L310-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L310-L322) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L125-L126)

```diff
-       receiveBoard(PP) {
-         this.board = PP, zP.m.lg(TP, this.board, !0)
+     }
+ 
+     function Gt(tt, pt) {
+       return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * pt)
+     }
+ 
+     function et(tt, pt) {
+       let ht = At.g;
+       for (const Ut of bt) {
+         const bt = tt[Ut];
+         if (void 0 === bt) continue;
+         const Gt = (0, Lt.b)(At.c[Ut], bt);
+         void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L128-L129` → after: `L324-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L324-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L324-L453) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L128-L129)

```diff
-       receiveFrozenBy(PP) {
-         this.frozenBy = PP, zP.m.lg(nP, this.frozenBy, !0)
+       return (ht - At.g) / 64
+     }
+ 
+     function kt(tt, pt) {
+       var ht;
+       const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
+       return Lt.length > 0 && Lt.every((tt => {
+         var ht, Lt;
+         return null !== (ht = null === (Lt = tt.hideOnArmourPartsEquip) || void 0 === Lt ? void 0 : Lt.some(pt)) && void 0 !== ht && ht
+       }))
+     }
+ 
+     function mt(tt, pt, ht, Lt, Rt) {
+       const [At, bt, Ut] = ht;
+       tt[0] = pt[0] + At * Rt + Ut * Lt, tt[1] = pt[1] + bt, tt[2] = pt[2] - At * Lt + Ut * Rt
+     }
+ ... (114 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L132` → after: `L456-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L456-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L456-L469) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L132)

```diff
-     var aP = RP(1536);
+ 
+     function Qt() {
+       return Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57714)))
+     }
+     async function Yt() {
+       return (await Qt()).createSceneParticleSystem
+     }
+     async function Bt() {
+       Promise.all([ht.e(328), ht.e(670)]).then((() => ht(57806))).then((tt => {
+         tt.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [tt, pt] = await Promise.all([Qt(), Promise.all([ht.e(328), ht.e(329), ht.e(326), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(338), ht.e(354), ht.e(337), ht.e(331), ht.e(332), ht.e(315), ht.e(0)]).then((() => ht(57821))), Promise.all([ht.e(328), ht.e(3 … [truncated]
+       return (0, Ut.h)(pt.SkyMaterial), tt.default
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L135-L161` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L472) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L161)

```diff
-       let {
-         className: JP
-       } = PP;
-       return (0, aP.jsx)("svg", {
-         className: JP,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, aP.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((PP => (0, aP.jsxs)("g", {
-             transform: `rotate(${PP})`,
-             children: [(0, aP.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       return "lite" === (0, bt.m)((0, bt.l)(tt, !1)).choice && (0, Tt.getWebGpuSupported)() && !rt.g.getItem(it.G)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L165-L208` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L476-L478) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L165-L208)

```diff
-       let {
-         className: JP
-       } = PP;
-       return (0, aP.jsxs)("svg", {
-         className: JP,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, aP.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, aP.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       Dt(tt) || Bt().catch((tt => {
+         console.warn("Failed to prefetch noa's Babylon backend.", tt)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L212-L241` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L482-L486) · [Before (L212-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L212-L241)

```diff
-       let {
-         className: JP
-       } = PP;
-       return (0, aP.jsxs)("svg", {
-         className: JP,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, aP.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, aP.jsx)("rect", {
-           x: "2",
-           y: "6",
- ... (14 more removed lines; see GitHub link above)
+       (0, Kt.g)((() => {
+         Dt(tt) ? (0, At.q)().load().catch((tt => {
+           console.warn("Failed to prefetch the Lite renderer.", tt)
+         })) : Mt(tt)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L245-L259` → after: `L499-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L499-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L499-L542) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L245-L259)

```diff
-       let {
-         className: JP
-       } = PP;
-       return (0, aP.jsx)("svg", {
-         className: JP,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, aP.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
+       var pt;
+       return null !== (pt = tt.parentElement) && void 0 !== pt ? pt : tt
+     }
+ 
+     function Ut(tt, pt) {
+       if (tt.clientWidth <= 0 || tt.clientHeight <= 0 || Rt.b.isHeld()) return null;
+       const ht = (0, At.n)(),
+         [bt, Ut] = pt.size(ht);
+       return (0, At.t)(bt, Ut, ht, Lt.b.get("clientEscMenuOptions").pixelScale)
+     }
+   },
+   43183: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Lt,
+       e: () => Rt
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L261-L539` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L544-L553) · [Before (L261-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L261-L539)

```diff
-     const OP = {
-       gift: {
-         Icon: WP,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(PP) {
-           let {
-             className: JP
-           } = PP;
-           return (0, aP.jsxs)("svg", {
-             className: JP,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, aP.jsx)("rect", {
-               x: "3",
- ... (263 more removed lines; see GitHub link above)
+ 
+     function kt(tt, pt) {
+       return null !== tt && void 0 !== tt ? tt : pt
+     }
+ 
+     function mt(tt, pt, ht) {
+       return pt && !ht ? Math.max(1, tt / Gt) : 1
+     }
+     const Tt = new WeakMap,
+       Ot = [0, 0, 0];
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L542-L546` → after: `L556-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L556-L612) · [Before (L542-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L542-L546)

```diff
-       let {
-         icon: JP,
-         className: RP
-       } = PP;
-       if (!JP || !(JP in OP)) return null;
+       const pt = tt.camera,
+         ht = Math.min(pt.Jtt, pt.ept),
+         Lt = 0 !== ht ? pt.Kpt() : tt.fC.Ett(pt.ctt).ipt,
+         Rt = ht * tt.bloxd.Ipt(tt.LJ),
+         bt = pt.lpt();
+       for (let At = 0; At < 3; At++) Ot[At] = Lt[At] - bt[At] * Rt;
+       return (0, At.c)(pt, pt.heading, pt.pitch, 0 !== ht, tt.Wm.vpt().Zpt, Ot), Ot
+     }
+ 
+     function ft(tt, pt, ht, Rt) {
+       const At = tt.fC.NRt(ht),
+         bt = At.offset;
+       bt[0] = bt[1] = bt[2] = 0;
+       const Ut = tt.fC.NRt(pt);
+       if (Rt || !Ut || !At.mesh.isEnabled() || !At.mesh.isVisible) return 1;
+       const Gt = tt.fC.Ett(ht).ipt,
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L548-L554` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L614-L617) · [Before (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L548-L554)

```diff
-         Icon: AP,
-         fill: fP
-       } = OP[JP];
-       return (0, aP.jsx)("div", {
-         className: `FortsBadge Fill-${fP}${RP?` ${RP}`:""}`,
-         children: (0, aP.jsx)(AP, {})
-       })
+         mesh: ht,
+         offset: Lt
+       } = tt.fC.NRt(pt), At = tt.fC.Ett(pt).ipt, bt = At[0] + Lt[0], Ut = At[1] + Lt[1], Gt = At[2] + Lt[2];
+       (0, Rt.n)(ht, bt, Ut, Gt)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L556` → after: `L619-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L619-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L619-L628) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L556)

```diff
-     var XP = RP(37305);
+   },
+   43098: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Tt
+     });
+     var Lt = ht(41340),
+       Rt = ht(41463),
+       At = ht(41439),
+       bt = ht(41356),
+       Ut = ht(41342);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L559-L580` → after: `L631-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L631-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L631-L652) · [Before (L559-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L559-L580)

```diff
-       const [JP, RP] = (0, SP.useState)(null);
-       return (0, SP.useLayoutEffect)((() => {
-         if (!PP) return;
-         const JP = [XP.h, XP.l].map((PP => document.querySelector(`.${PP}`))).filter((PP => null !== PP)),
-           AP = () => {
-             const AP = PP.getBoundingClientRect();
-             let fP = null;
-             for (const PP of JP) {
-               const JP = PP.getBoundingClientRect();
-               var sP;
-               if (JP.width > 0 && AP.left < JP.right + XP.e && AP.right > JP.left - XP.e) fP = Math.max(null !== (sP = fP) && void 0 !== sP ? sP : 0, Math.ceil(JP.bottom) + XP.e / 2)
-             }
-             RP(fP)
-           };
-         AP();
-         const fP = new ResizeObserver(AP);
- ... (6 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,Ut.o)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, Ut.s)(tt, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, Ut.s)(tt, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, Ut.h)(tt, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
+     }
+ 
+     function et(tt, pt) {
+       let ht = (0, Ut.xb)(tt, "skele" + (pt - 1));
+       for (let Rt = pt - 2; Rt >= 0; Rt--) ht = (0, Ut.kb)(tt, `boneIdx == ${Rt}`, (0, Ut.xb)(tt, `skele${Rt}`), ht);
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L583-L585` → after: `L655-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L655-L660) · [Before (L583-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L583-L585)

```diff
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
+         x: 0,
+         y: 0,
+         z: 0,
+         Gm(tt, pt) {
+           return this.x = tt[pt], this.y = tt[pt + 1], this.z = tt[pt + 2], this
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L588-L590` → after: `L663-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L663-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L663-L682) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L588-L590)

```diff
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (tt, pt) => ({
+           ...(0, Lt.b)("CAPE"),
+           BLOXD_CAPE_BONES: `${tt}`,
+           BLOXD_CAPE_MAX_Y: (0, Rt.rb)(pt)
+         }),
+         getUniforms(tt) {
+           return (0, At.b)(function(tt) {
+             const pt = [];
+             for (let ht = 0; ht < tt; ht++) pt.push({
+               name: `skele${ht}`,
+               type: "highp vec3"
+             });
+             return pt
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L592-L594` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L684-L692) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L592-L594)

```diff
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(tt, pt) {
+           return "vertex" !== tt ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: Gt(pt),
+             CUSTOM_VERTEX_UPDATE_POSITION: et(pt, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: kt(pt)
+           }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L599-L653` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L752) · [Before (L599-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L599-L653)

```diff
-       let {
-         toast: JP,
-         team: RP
-       } = PP;
-       const {
-         t: AP
-       } = (0, gP.A)(), fP = function(PP) {
-         const [, JP] = (0, SP.useState)(0);
-         return (0, SP.useEffect)((() => {
-           const RP = PP ? PP.until - performance.now() : 0;
-           if (RP <= 0) return;
-           const AP = window.setTimeout((() => {
-             JP((PP => PP + 1))
-           }), RP);
-           return () => {
-             window.clearTimeout(AP)
- ... (39 more removed lines; see GitHub link above)
+       bt = tt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L657-L669` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L756-L757) · [Before (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L657-L669)

```diff
-       let {
-         icon: JP,
-         text: RP
-       } = PP;
-       return (0, aP.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, aP.jsx)(rP, {
-           icon: JP,
-           className: "FortsStepBadge"
-         }), (0, aP.jsx)("span", {
-           children: RP
-         })]
-       })
+       if (!bt) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new bt("sky", tt)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L671-L701` → after: `L759-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L759-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L759-L861) · [Before (L671-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L671-L701)

```diff
-     const qP = (0, SP.memo)((function(PP) {
-       let {
-         store: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), AP = (0, jP.l)(ZP, JP.roundEnd), fP = Math.max(0, Math.ceil((0, yP.e)(AP.nextAt))), sP = "roundEnd" === AP.wire[0];
-       if (vP("FortsStateRoundOver", sP), !sP) return null;
-       const [, SP, GP, lP, IP, zP, , pP] = AP.wire;
-       return (0, aP.jsxs)("div", {
-         className: wP()("FortsRoundEnd", `Result-${SP}`, GP && `Winner-${GP}`),
-         children: [(0, aP.jsx)("div", {
-           className: "FortsRibbonWrap",
-           children: (0, aP.jsx)("div", {
-             className: "FortsRibbon",
-             children: (0, aP.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt, ht) {
+       if (!(0, Lt.h)(tt)) return void tt.material.forceCompilation(tt, pt);
+       const bt = () => {
+         if (tt.mF()) return void At.delete(tt);
+         const Lt = (0, Rt.$)(tt.material);
+         if (![null === Lt || void 0 === Lt ? void 0 : Lt.diffuseTexture, null === Lt || void 0 === Lt ? void 0 : Lt.opacityTexture, null === Lt || void 0 === Lt ? void 0 : Lt.emissiveTexture, null === Lt || void 0 === Lt ? void 0 : Lt.reflectionTexture].every((tt => !tt || ht.pre … [truncated]
+         At.delete(tt), pt()
+       };
+       bt()
+     }
+   },
+   43160: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => yt,
+       f: () => pp,
+ ... (87 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L703` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L863-L864) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L703)

```diff
-                 width: lP / IP * 100 + "%"
+                 fontSize: null !== (bt = null === Lt || void 0 === Lt ? void 0 : Lt.fontSize) && void 0 !== bt ? bt : `${pt}px`,
+                 opacity: null === Lt || void 0 === Lt ? void 0 : Lt.opacity
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L705` → after: `L866-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L866-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L866-L891) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L705)

```diff
-             }), (0, aP.jsx)("b", {
+             }]
+           }
+           const Lt = (0, lt.u)(tt.action, Xt.b.get("isTouchScreen")),
+             Rt = (0, lt.q)(tt.action);
+           null === Lt && null === Rt && console.warn(`No key binding found for action: ${tt.action}`), tt = {
+             str: null !== Lt && void 0 !== Lt ? Lt : (0, lt.n)(Rt),
+             style: tt.style
+           }
+         }
+         let Ut;
+         return Ut = "string" !== typeof tt && "str" in tt ? tt : {
+             str: tt
+           }, null !== (ht = Ut.style) && void 0 !== ht && ht.fontSize ? Ut.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ut.style ? Ut.style.fontSize = `${pt}px` : Ut.style = {
+             fontSize: `${pt}px`
+           },
+           function(tt) {
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L707` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L893-L894) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L707)

```diff
-                 left: lP / IP * 100 + "%"
+                 fontSize: tt.style.fontSize,
+                 opacity: tt.style.opacity
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L709-L746` → after: `L896-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L896-L899) · [Before (L709-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L709-L746)

```diff
-             })]
-           }), (0, aP.jsx)(iP, {
-             className: "FortsRoundEndCrest Snow"
-           })]
-         }), zP.length > 0 && (0, aP.jsx)("div", {
-           className: "FortsAwards",
-           children: zP.map((PP => {
-             let [JP, AP, fP, sP] = PP;
-             return (0, aP.jsxs)("div", {
-               className: wP()("FortsAward", `Team-${sP}`),
-               children: [(0, aP.jsx)("div", {
-                 className: "FortsAwardTitle",
-                 children: RP(cP[JP].title)
-               }), (0, aP.jsx)("div", {
-                 className: wP()("FortsAwardName", {
-                   Long: AP.length > 14
- ... (22 more removed lines; see GitHub link above)
+             }))
+           }(Ut)
+       }))
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L749-L783` → after: `L902-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L902-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L902-L906) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L749-L783)

```diff
-       let {
-         store: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), [AP, fP] = (0, jP.l)(TP, JP.board);
-       return AP || 0 !== fP.length ? (0, aP.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [AP && (0, aP.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [RP("snowballFortsHud:nextMapLabel"), (0, aP.jsx)("b", {
-             children: AP
-           })]
-         }), fP.length > 0 && (0, aP.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, aP.jsx)(mP, {
- ... (19 more removed lines; see GitHub link above)
+       const pt = Object.keys(tt).length;
+       return {
+         width: yt.EFFECT_ICON_SIZE * pt,
+         height: pt > 0 ? yt.EFFECT_ICON_SIZE : 0
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L799-L839` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L910) · [Before (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L799-L839)

```diff
-       let {
-         store: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), AP = (0, jP.l)(DP, JP.item), fP = (0, yP.e)(AP.endsAt);
-       if (!AP.item || fP <= 0) return null;
-       const SP = sP[AP.item];
-       return (0, aP.jsxs)("div", {
-         className: wP()("FortsItemChip", `Item-${AP.item}`),
-         children: [(0, aP.jsx)(rP, {
-           icon: AP.item,
-           className: "FortsItemBadge"
-         }), (0, aP.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, aP.jsxs)("div", {
- ... (25 more removed lines; see GitHub link above)
+       return tt && void 0 !== tt.str
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L871-L916` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L914) · [Before (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L871-L916)

```diff
-       let {
-         store: JP,
-         reticle: RP,
-         markers: AP
-       } = PP;
-       const fP = (0, jP.l)(pP, JP.round),
-         sP = (0, jP.l)(xP, JP.self),
-         SP = (0, jP.l)(LP, JP.toasts),
-         GP = (0, jP.l)(HP, JP.markers),
-         lP = (0, jP.l)(nP, JP.frozenBy),
-         wP = "roundEnd" === (0, jP.l)(ZP, JP.roundEnd).wire[0],
-         gP = "round" === fP.wire[0] ? fP.wire[1] : null;
-       return (0, aP.jsxs)(aP.Fragment, {
-         children: [(0, aP.jsx)(PJ, {
-           wire: GP,
-           markers: AP
- ... (30 more removed lines; see GitHub link above)
+       return tt && "object" === typeof tt && "icon" in tt && !("mainRGB" in tt)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L983-L1006` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L918) · [Before (L983-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L983-L1006)

```diff
-       let {
-         round: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), AP = Math.max(0, Math.ceil((0, yP.e)(JP.endsAt)));
-       if ("round" !== JP.wire[0]) return null;
-       const fP = JP.wire[5],
-         sP = "starting" === fP ? Math.ceil(JP.wire[4] / 1e3) : AP;
-       return (0, aP.jsxs)("div", {
-         className: wP()("FortsClock", {
-           Urgent: "starting" !== fP && AP <= 10
-         }),
-         children: ["blizzard" === fP && (0, aP.jsx)("span", {
-           className: "FortsClockTag",
-           children: RP("snowballFortsHud:blizzard")
- ... (8 more removed lines; see GitHub link above)
+       return tt && "object" === typeof tt && "mainRGB" in tt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1043-L1069` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L922-L924) · [Before (L1043-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1043-L1069)

```diff
-       let {
-         self: JP
-       } = PP;
-       const {
-         frost: RP,
-         frostMax: AP,
-         frozenEndsAt: fP
-       } = JP;
-       return RP <= 0 || 0 !== fP ? null : (0, aP.jsxs)(aP.Fragment, {
-         children: [(0, aP.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: RP / AP
-           }
-         }), (0, aP.jsx)("div", {
-           className: wP()("FortsFrostBar", {
- ... (11 more removed lines; see GitHub link above)
+       var pt, ht;
+       const Lt = null !== (pt = Vt(tt) ? null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize : void 0) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
+       return Nt.text(Number(Lt.replace("px", "")))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1073-L1125` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L928-L930) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1073-L1125)

```diff
-       let {
-         self: JP,
-         frozenByName: RP,
-         markers: AP
-       } = PP;
-       const {
-         t: fP
-       } = (0, gP.A)(), sP = (0, yP.e)(JP.frozenEndsAt), SP = 0 !== JP.frozenEndsAt && sP > 0, GP = (0, yP.e)(JP.protectedEndsAt) > 0 && 0 !== JP.protectedEndsAt;
-       return vP("FortsStateFrozen", SP), SP ? (0, aP.jsxs)("div", {
-         className: wP()("FortsFrozen", {
-           Thawing: JP.thawing
-         }),
-         children: [(0, aP.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, aP.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       var pt;
+       const ht = null !== (pt = Object.hasOwn(nt.b, tt) ? nt.b[tt] : null) && void 0 !== pt ? pt : (0, Gt.c)(tt, (0, Gt.j)(tt));
+       return ht || console.warn(`Unknown rank icon "${tt}" \u2014 not in the bundled Font Awesome subset.`), ht
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1228-L1272` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L934) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1228-L1272)

```diff
-       let {
-         toast: JP,
-         className: RP
-       } = PP;
-       const AP = function(PP) {
-         const [, JP] = (0, SP.useState)(0);
-         (0, SP.useEffect)((() => {
-           if (!PP) return;
-           const RP = [PP.until, PP.until + JJ].map((PP => window.setTimeout((() => {
-             JP((PP => PP + 1))
-           }), Math.max(0, PP - performance.now()))));
-           return () => {
-             for (const PP of RP) window.clearTimeout(PP)
-           }
-         }), [PP]);
-         const RP = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       return zt(tt) ? "" : tp(tt)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1274-L1324` → after: `L936-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L936-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L936-L943) · [Before (L1274-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1274-L1324)

```diff
-     var AJ = RP(42437),
-       fJ = RP(42497);
-     const sJ = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class SJ {
-       constructor(PP, JP, RP) {
-         this.api = PP, this.localPlayerId = JP, this.store = RP, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = GJ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = PP => {
-           this.bar = PP ? {
-             root: PP,
- ... (35 more removed lines; see GitHub link above)
+ 
+     function tp(tt) {
+       if (!Vt(tt)) return "";
+       if ("string" === typeof tt.str) return tt.str;
+       if ("translationKey" in tt.str) {
+         const pt = Rt.f.get().getCurrentLanguageCode(),
+           ht = (0, Lt.q)(tt.str.params, Mt.e.shown);
+         return (0, Lt.w)(pt, tt.str.translationKey, ht)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1326-L1327` → after: `L945-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L945-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L945-L957) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = GJ()
+       return "entityName" in tt.str ? (0, Dt.g)(tt.str.entityName, Mt.e.shown) : ""
+     }
+ 
+     function pp(tt, pt) {
+       if ((0, Bt.I)(tt) || 0 === tt.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let ht = 0;
+       for (const bt of tt) {
+         const tt = Tp(bt);
+         ht = Math.max(ht, tt)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1329-L1330` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L959-L964) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1329-L1330)

```diff
-       frame(PP) {
-         const JP = (50 - PP.screenBandPct.y) / 100 * this.viewport.height,
+       const Lt = ht + yt.VERTICAL_PADDING,
+         Rt = [];
+       let At = 0;
+       At += Rp(void 0, tt[0]);
+       for (let bt = 0; bt < tt.length; bt++) {
+         const ht = tt[bt],
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1332-L1375` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L966-L969) · [Before (L1332-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1332-L1375)

```diff
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + JP
-           },
-           fP = this.api.checkValid(this.localPlayerId) ? this.api.YH(this.localPlayerId) : null,
-           sP = performance.now(),
-           SP = this.store.self.frozenEndsAt > sP;
-         this.root && SP !== this.shownSelfFrozen && (this.shownSelfFrozen = SP, this.root.classList.toggle("SelfFrozen", SP)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((PP => {
-           let [JP] = PP;
-           return "frozenFriend" === JP
-         })).length));
-         let GP = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
-         const lP = (this.touch ? 3 : 2.5) * this.rootFontPx,
-           wP = this.store.markers.map(((PP, JP) => JP)).sort(((PP, JP) => {
-             var RP, AP;
- ... (28 more removed lines; see GitHub link above)
+             x: At,
+             width: 0
+           };
+         At += hp(ht, pt), At += Rp(ht, tt[bt + 1]), Lt.width = At - Lt.x, Rt.push(Lt)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1377-L1378` → after: `L971-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L971-L974) · [Before (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1377-L1378)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.ZH), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       return {
+         width: At,
+         height: Lt,
+         sizeCache: Rt
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1380-L1391` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L976-L980) · [Before (L1380-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1380-L1391)

```diff
-       runThaw(PP, JP, RP, AP, sP, SP) {
-         let GP = this.thaw.get(PP);
-         GP || (GP = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(PP, GP)), RP && !GP.inRange && (GP.enteredAt = SP);
-         let lP = 0;
-         var wP;
-         (sP && (lP = AP + (SP - this.store.markersAt) / fP * 100), RP && (lP = Math.max(lP, (SP - GP.enteredAt) / fP * 100)), lP = RP || sP ? Math.min(100, Math.max(lP, GP.shownPct)) : 0, RP !== GP.inRange && (GP.inRange = RP, JP.marker.classList.toggle("InRange", RP)), Math.roun … [truncated]
-         GP.shownPct = lP;
+     }
+ 
+     function hp(tt, pt) {
+       if (ct(tt)) return Tp(tt);
+       if (zt(tt)) return tt.icon === bt.m ? Ut.c + yt.HORIZONTAL_PADDING : function(tt) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1393-L1427` → after: `L982-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L982-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L982-L1014) · [Before (L1393-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1393-L1427)

```diff
-         return JP.seconds && IP !== GP.seconds && (GP.seconds = IP, JP.seconds.textContent = IP), lP
-       }
-       showFlags(PP, JP, RP, AP) {
-         const fP = (RP ? 1 : 0) | (AP ? 2 : 0);
-         this.shownFlags.get(PP) === fP && this.shownMarkerEls.get(PP) === JP || (this.shownFlags.set(PP, fP), this.shownMarkerEls.set(PP, JP), JP.classList.toggle("AtEdge", RP), JP.classList.toggle("NearCentre", AP))
-       }
-       spreadOnScreen(PP) {
-         const {
-           width: JP,
-           height: RP
-         } = this.viewport;
-         for (let AP = 0; AP < 4; AP++) {
-           const AP = this.screenPlaced.find((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 52));
-           if (!AP) break;
-           const fP = PP.x >= AP.x ? 1 : -1;
-           PP.x = Math.max(2, Math.min(98, AP.x + fP * (60 / JP) * 100))
- ... (19 more removed lines; see GitHub link above)
+         if (!pt) return wt;
+         const [ht, Lt] = pt.icon;
+         return wt * (ht / Lt)
+       }(tt.icon) + yt.HORIZONTAL_PADDING;
+       const ht = Et(tt);
+       return function(tt, pt, ht) {
+         return ht.font = pt, ht.measureText(tt).width
+       }(tp(tt), ht, pt)
+     }
+ 
+     function Lp(tt) {
+       return Vt(tt) || ct(tt)
+     }
+ 
+     function Rp(tt, pt) {
+       const ht = Lp(tt),
+ ... (17 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1429-L1436` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1016-L1021) · [Before (L1429-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1429-L1436)

```diff
-       showBar(PP) {
-         var JP;
-         if (!this.bar) return;
-         const RP = Math.round(PP);
-         if (RP === this.barShownPct) return;
-         const AP = RP >= 0;
-         if (AP !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", AP), this.barShownPct = RP, RP < 0) return;
-         null === (JP = this.bar.fill) || void 0 === JP || JP.style.setProperty("transform", `scaleX(${RP/100})`);
+     }
+ 
+     function ep(tt, pt, ht, Lt, Rt, Gt) {
+       var Ot;
+       let rt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Up;
+       if (ct(tt)) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1438-L1456` → after: `L1023-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1023-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1023-L1043) · [Before (L1438-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1438-L1456)

```diff
-         this.bar.seconds && fP !== this.barSeconds && (this.barSeconds = fP, this.bar.seconds.textContent = fP)
-       }
-       keepThawFor(PP) {
-         PP !== this.shownCount && (this.shownCount = PP, this.thaw.clear())
-       }
-       drawRing(PP, JP, RP, fP, sP, SP) {
-         var GP;
-         const lP = this.rings.get(PP);
-         if (!lP) return;
-         const wP = SP <= AP;
-         lP.group.classList.contains("InRange") !== wP && lP.group.classList.toggle("InRange", wP);
-         let IP = "";
-         if (SP <= 24) {
-           let PP = !1;
-           for (let SP = 0; SP <= 40; SP++) {
-             const GP = SP / 40 * Math.PI * 2;
- ... (3 more removed lines; see GitHub link above)
+         return function(tt, pt, ht, Lt, Rt) {
+           var bt;
+           let Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Up;
+           const Gt = (0, Tt.h)(Rt);
+           ht += yt.VERTICAL_PADDING / 2;
+           const Ot = Ut(),
+             rt = (0, st.h)(tt.icon),
+             ft = (0, Ft.d)(tt.icon);
+           if (ft) {
+             var Kt;
+             const Rt = null !== (Kt = (0, At.fc)(tt.style)) && void 0 !== Kt ? Kt : "white";
+             return void
+             function(tt, pt, ht, Lt, Rt, At, bt) {
+               let {
+                 width: Ut,
+                 height: Gt,
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1458-L1460` → after: `L1045-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1045-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1045-L1115) · [Before (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1458-L1460)

```diff
-         }
-         if ((null === (GP = lP.paths[0]) || void 0 === GP ? void 0 : GP.getAttribute("d")) !== IP)
-           for (const AP of lP.paths) AP.setAttribute("d", IP)
+           const it = tt => {
+             if (Ot === Ut())
+               if (Gt.imageSmoothingEnabled = rt, rt && tt.width > tt.height) {
+                 const Rt = Lt * tt.height / tt.width;
+                 Gt.drawImage(tt, pt, ht + (Lt - Rt) / 2, Lt, Rt)
+               } else Gt.drawImage(tt, pt, ht, Lt, Lt)
+           };
+           if (Zt[tt.icon]) return void it(Zt[tt.icon]);
+           if (vt[tt.icon]) {
+             const pt = vt[tt.icon];
+             if (pt.complete) return void it(pt)
+           }
+           const qt = (0, dt.g)(tt.icon, Lt);
+           if (qt) return void it(qt);
+           const ot = function(tt) {
+               const pt = (0, st.g)(tt);
+ ... (55 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1462-L1467` → after: `L1117-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1117-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1117-L1140) · [Before (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1462-L1467)

```diff
-       turnArrow(PP) {
-         const [JP, RP, AP] = this.store.frozenBy;
-         if (!this.arrow || !JP || !this.api.checkValid(this.localPlayerId)) return;
-         const fP = this.api.YH(this.localPlayerId),
-           sP = Math.round(180 * (Math.atan2(RP - fP[0], AP - fP[2]) - PP) / Math.PI);
-         sP !== this.shownArrowDeg && (this.shownArrowDeg = sP, this.arrow.style.transform = `rotate(${sP}deg)`)
+       const ft = (0, Tt.h)(Rt);
+       if (zt(tt)) {
+         const Rt = null !== Gt && void 0 !== Gt ? Gt : hp(tt, ft);
+         return function(tt, pt, ht, Lt, Rt, At) {
+           var Gt, et;
+           if (tt.icon === bt.m) {
+             const tt = At;
+             return void(0, Ut.h)(tt, pt, ht, Lt, Rt, ((pt, ht, Lt, Rt, At, bt) => {
+               Pt(tt, pt, ht, Lt, Rt, At, bt, yt.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           At.fillStyle = tt.mainRGB, At.fillRect(pt, ht, Lt, Rt);
+           const kt = St(tt.icon);
+           if (!kt) return;
+           const mt = (null === (Gt = tt.nameTag) || void 0 === Gt ? void 0 : Gt.iconRGB) || "white",
+             Tt = (null === (et = tt.nameTag) || void 0 === et ? void 0 : et.iconShadowRGB) || "black",
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1470-L1527` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1157-L1159) · [Before (L1470-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1470-L1527)

```diff
-     const GJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       lJ = PP => `${Math.max(0,(100-PP)/100*1.5).toFixed(1)}s`,
-       wJ = "FortsHudActive";
-     class IJ {
-       constructor(PP, JP, RP) {
-         this.api = PP, this.localPlayerId = JP, this.store = RP, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = PP => {
-           this.element = PP, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = PP => {
-           this.frostElement = PP
-         }, document.body.classList.add(wJ)
-       }
-       frame() {
-         const PP = this.element;
-         if (!PP) return;
-         const JP = performance.now(),
-           {
- ... (42 more removed lines; see GitHub link above)
+ 
+     function kp(tt, pt, ht, Lt, Rt, At) {
+       tt.font = Rt, tt.fillStyle = At, tt.fillText(pt, ht, Lt)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1529-L1600` → after: `L1161-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1161-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1161-L1167) · [Before (L1529-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1529-L1600)

```diff
-     var gJ = RP(3587),
-       jJ = RP(115);
-     const vJ = [22, 7, 22],
-       yJ = [6, 8],
-       zJ = .35,
-       pJ = 1 / .6,
-       xJ = {
-         light: 30,
-         heavy: 120
-       },
-       LJ = {
-         light: 12,
-         heavy: 50
-       };
-     class HJ {
-       constructor(PP) {
- ... (56 more removed lines; see GitHub link above)
+     const mp = ["Gun"];
+ 
+     function Tp(tt) {
+       if (Vt(tt) || ct(tt)) {
+         var pt, ht;
+         const Lt = null !== (pt = null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
+         return Number(Lt.replace("px", "")) || yt.DEFAULT_FONT_SIZE
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1603-L1638` → after: `L1171-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1171-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1171-L1219) · [Before (L1603-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1603-L1638)

```diff
-     class ZJ {
-       constructor(PP) {
-         this.api = PP, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(PP, JP, RP) {
-         const AP = document.createElement("div");
-         AP.className = RP ? "FortsSplat Froze" : "FortsSplat", AP.hidden = !0;
-         for (let fP = 0; fP < 8; fP++) {
-           const PP = document.createElement("i");
-           PP.style.rotate = 45 * fP + "deg", AP.append(PP)
-         }
-         if (RP) {
-           const PP = document.createElement("b");
-           PP.textContent = "FROZEN!", AP.append(PP)
-         }
-         this.root.append(AP), this.splats.push({
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Op(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const bt = tt.Wm.bJ(),
+         Ut = (0, It.c)(tt, `${ht}Tex`, Lt, Rt, {
+           mipped: Ot.g.nearestLinearMipLinear,
+           unmipped: Ot.g.nearestLinearMipNearest
+         }),
+         Gt = (0, rt.m)(tt.Wm, ht, (0, ft.j)({
+           width: 1,
+           height: 1
+         }));
+       Gt.metadata = new tt.Wm.eK, Gt.metadata[Kt.H] = !0, Gt.billboardMode = it.b.BILLBOARDMODE_ALL, Gt.renderingGroupId = qt.b;
+       const et = tt.fC.add([0, 0, 0], 1, 1, Gt, [0, 0, 0]);
+ ... (33 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1641-L1651` → after: `L1222-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1222-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1222-L1259) · [Before (L1641-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1641-L1651)

```diff
-     const nJ = function(PP, JP, RP, AP) {
-       let {
-         localPlayerId: fP
-       } = AP;
-       const sP = new hP;
-       let lP = null,
-         wP = null,
-         IP = null;
-       const gP = new HJ(sP);
-       let jP = null,
-         vP = null;
+ 
+     function rp(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Rt = (0, qt.r)(pt, ht, Lt);
+       return tt.renderingGroupId = Rt ? qt.b : qt.h, Rt
+     }
+   },
+   42972: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => et,
+       c: () => bt,
+       g: () => Gt,
+       j: () => Ut
+     });
+     var Lt = ht(41398),
+ ... (22 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1653-L1704` → after: `L1261-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1266) · [Before (L1653-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/317.js#L1653-L1704)

```diff
-         onCreate: PP => {
-           jP = PP, lP = new IJ(PP, fP, sP), wP = new SJ(PP, fP, sP), IP = new ZJ(PP), vP = (0, GP.R)((0, SP.createElement)(UP, {
-             store: sP,
-             reticle: lP,
-             markers: wP
-           }))
-         },
-         onClose: () => {
-           var PP, JP, RP, AP;
-           null === (PP = vP) || void 0 === PP || PP(), null === (JP = lP) || void 0 === JP || JP.dispose(), lP = null, null === (RP = wP) || void 0 === RP || RP.dispose(), wP = null, null === (AP = IP) || void 0 === AP || AP.dispose(), IP = null, gP.dispose(), jP = null
-         },
-         onAfterRender: (PP, JP) => {
-           var RP, AP, sP;
-           null === (RP = lP) || void 0 === RP || RP.frame(), null === (AP = wP) || void 0 === AP || AP.frame(JP), null === (sP = IP) || void 0 === sP || sP.frame(JP), jP && gP.onAfterRender(jP, jP.getPositionView(fP))
-         },
-         onPlayerClick: PP => {
- ... (36 more removed lines; see GitHub link above)
+         diffuseTexture: tt,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: Rt.l.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: Rt.c.premultiplied,
+         forceDepthWrite: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L6)

```diff
-   44046: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => wP
+   44112: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => xh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L9)

```diff
-     var AP = RP(6382);
-     const fP = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     const Lt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var Rt = ht(64),
+       At = ht(3981),
+       bt = ht(1330),
+       Ut = ht.n(bt),
+       Gt = ht(22),
+       et = ht(1702),
+       kt = ht(39),
+       mt = ht(1418),
+       Tt = ht(40550),
+       Ot = ht(1760),
+       rt = ht(26);
+     var ft = ht(42756),
+       Kt = ht(42748);
+     const it = 2 * Math.PI * 17;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L11-L31` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L24-L35) · [Before (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L11-L31)

```diff
-     function sP(PP) {
-       return new Promise(((JP, RP) => {
-         PP.onsuccess = () => {
-           JP(PP.result)
-         }, PP.onerror = () => {
-           RP(PP.error)
-         }
-       }))
-     }
- 
-     function SP(PP) {
-       return new Promise(((JP, RP) => {
-         PP.oncomplete = () => {
-           JP()
-         }, PP.onerror = () => {
-           RP(PP.error)
- ... (5 more removed lines; see GitHub link above)
+     function qt(tt, pt, ht) {
+       const {
+         santaMarketMinX: Lt,
+         santaMarketMinZ: Rt,
+         santaMarketSize: At
+       } = tt;
+       return (0, Kt.b)(pt, ht, {
+         mapMinX: Lt,
+         mapMaxX: Lt + At,
+         mapMinZ: Rt,
+         mapMaxZ: Rt + At
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L35` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L39-L40) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L35)

```diff
-       return IDBKeyRange.bound([PP], [PP, []])
+       const pt = 100 / 3;
+       return [tt % 3 * pt, Math.floor(tt / 3) * pt]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L38-L39` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L43-L48) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L38-L39)

```diff
-     function lP(PP, JP) {
-       return IDBKeyRange.bound([PP, JP], [PP, JP, []])
+     function It(tt, pt, ht) {
+       return function(tt, pt, ht, Lt, Rt) {
+         const At = ht / 3,
+           bt = tt => Math.min(2, Math.max(0, Math.floor(tt / At)));
+         return 3 * bt(Rt - pt) + 2 - bt(Lt - tt)
+       }(tt.santaMarketMinX, tt.santaMarketMinZ, tt.santaMarketSize, pt, ht)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L43-L52` → after: `L54-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L54-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L54-L88) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L43-L52)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+       }
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       }
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
+       }
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(tt, pt, ht, Lt, Rt) {
+         const At = performance.now(),
+           bt = 100 / tt.santaMarketSize,
+           Ut = 4 + .008 * Math.min(1e3, At - this.lastAt),
+           Gt = Math.hypot(pt - this.lastLeft, ht - this.lastTop) > Ut * bt;
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L55-L58` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L93-L94) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L55-L58)

```diff
-       putRecording(PP) {
-         this.write(["recordings"], (JP => {
-           JP.objectStore("recordings").put(PP)
-         }))
+       dispose() {
+         this.unbind(), this.reset()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L60-L67` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L96-L97) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L60-L67)

```diff
-       putVideoSequence(PP, JP, RP) {
-         this.write(["recordings", "videoSequences"], (AP => {
-           AP.objectStore("recordings").put(PP), AP.objectStore("videoSequences").put({
-             recordingId: PP.recordingId,
-             segmentId: JP,
-             sequence: RP
-           })
-         }))
+       setBanner(tt) {
+         null === tt && null === this.banner || (this.banner = tt, rt.m.bm(Qt, tt))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L69-L74` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L99-L115) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L69-L74)

```diff
-       appendVideo(PP, JP) {
-         this.write(["videoHeaders", "videoChunks"], (RP => {
-           RP.objectStore("videoHeaders").put(PP);
-           const AP = RP.objectStore("videoChunks");
-           for (const PP of JP) AP.put(PP)
-         }))
+     }
+     const Dt = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+       },
+       Mt = ["blend", "clues", "bells", "tree", "coal"],
+       Ct = "secretSantaGiftedTipNext";
+     const jt = "secretSantaTipChanged";
+     class lt {
+       constructor() {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L76-L85` → after: `L117-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L117-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L117-L136) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L76-L85)

```diff
-       putVideoProgress(PP, JP) {
-         this.write(["videoProgress", "videoChunks"], (RP => {
-           if (RP.objectStore("videoProgress").put(PP), JP > 0) {
-             const {
-               recordingId: AP,
-               segmentId: fP
-             } = PP;
-             RP.objectStore("videoChunks").delete(IDBKeyRange.bound([AP, fP, 0], [AP, fP, JP], !1, !0))
-           }
-         }))
+       dm(tt) {
+         this.clearTimers(), this.gR = setTimeout((() => {
+           var pt;
+           this.gR = null;
+           const {
+             tip: ht,
+             next: Lt
+           } = function(tt, pt) {
+             if ("caught" === tt || "coaled" === tt) return {
+               tip: tt,
+               next: pt
+             };
+             const ht = pt % Mt.length;
+             return {
+               tip: Mt[ht],
+               next: ht + 1
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L87-L90` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L138-L139) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L87-L90)

```diff
-       removeVideoChunks(PP, JP) {
-         this.write(["videoChunks"], (RP => {
-           RP.objectStore("videoChunks").delete(lP(PP, JP))
-         }))
+       show(tt) {
+         this.clearTimers(), this.showNow(tt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L92-L95` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L141-L142) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L92-L95)

```diff
-       removeVideo(PP, JP) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (RP => {
-           RP.objectStore("videoHeaders").delete([PP, JP]), RP.objectStore("videoChunks").delete(lP(PP, JP)), RP.objectStore("videoSequences").delete([PP, JP]), RP.objectStore("videoProgress").delete([PP, JP])
-         }))
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L97-L100` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L144-L150) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L97-L100)

```diff
-       putTelemetry(PP) {
-         this.write(["telemetry"], (JP => {
-           JP.objectStore("telemetry").put(PP)
-         }))
+       showNow(tt) {
+         this.set({
+           tip: tt,
+           id: ++this.count
+         }), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.set(null)
+         }), 6e3)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L102-L105` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L152-L153) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L102-L105)

```diff
-       removeTelemetry(PP, JP) {
-         this.write(["telemetry"], (RP => {
-           RP.objectStore("telemetry").delete([PP, JP])
-         }))
+       getShown() {
+         return this.shown
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L107-L110` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L155-L156) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L107-L110)

```diff
-       putDom(PP) {
-         this.write(["dom"], (JP => {
-           JP.objectStore("dom").put(PP)
-         }))
+       set(tt) {
+         tt !== this.shown && (this.shown = tt, rt.m.bm(jt, tt))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L112-L119` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L158-L159) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L112-L119)

```diff
-       queueDom(PP, JP, RP) {
-         this.write(["recordings", "dom", "domTail"], (AP => {
-           AP.objectStore("recordings").put(PP), AP.objectStore("dom").put(JP), AP.objectStore("domTail").delete(lP(JP.recordingId, RP))
-         }), (AP => {
-           console.warn(`Session replay couldn't journal page recording chunk ${JP.sequence}; a closing tab may lose it.`, AP), this.write(["recordings", "domTail"], (AP => {
-             AP.objectStore("recordings").put(PP), AP.objectStore("domTail").delete(lP(JP.recordingId, RP))
-           }))
-         }))
+       clearTimers() {
+         this.gR && (clearTimeout(this.gR), this.gR = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L121-L124` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L161-L165) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L121-L124)

```diff
-       putDomTail(PP) {
-         this.tailRecordings.add(PP.recordingId), this.write(["domTail"], (JP => {
-           JP.objectStore("domTail").put(PP)
-         }))
+     }
+     class Xt {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = tt, this.minSpanMs = pt, this.element = null, this.animation = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L126-L129` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L167-L168) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L126-L129)

```diff
-       removeDomTail(PP, JP) {
-         this.write(["domTail"], (RP => {
-           RP.objectStore("domTail").delete(lP(PP, JP))
-         }))
+       bind(tt, pt, ht) {
+         this.element = tt, this.run(pt, ht)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L131-L134` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L170-L180) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L131-L134)

```diff
-       removeDom(PP, JP) {
-         this.write(["dom"], (RP => {
-           RP.objectStore("dom").delete([PP, JP])
-         }))
+       run(tt) {
+         var pt;
+         let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (pt = this.animation) || void 0 === pt || pt.cancel(), this.animation = null, !this.element || null === tt) return;
+         const Lt = Math.max(1, ht, this.minSpanMs),
+           Rt = Lt - ht,
+           At = tt => Math.max(0, Math.min(1, tt / Lt));
+         this.animation = this.element.animate([this.at(At(Math.max(0, tt) + Rt)), this.at(At(Rt))], {
+           duration: Math.max(1, tt),
+           fill: "forwards"
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L136-L139` → after: `L182-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L182-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L182-L214) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L136-L139)

```diff
-       putTimeline(PP) {
-         this.write(["timeline"], (JP => {
-           JP.objectStore("timeline").put(PP)
-         }))
+     }
+ 
+     function st() {
+       return new Xt((tt => ({
+         opacity: .5 + .5 * tt
+       })), 5e3)
+     }
+     class dt {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(tt, pt, ht) {
+         var Lt, Rt;
+         this.forgetOldRoundTrips(tt);
+         const At = tt - this.lastPressAt;
+         if (this.lastPressAt = tt, At < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || ht || tt < this.cooldownUntil || null === pt) return 0;
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L141-L145` → after: `L216-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L216-L227) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L141-L145)

```diff
-       removeTimeline(PP, JP) {
-         0 !== JP.length && this.write(["timeline"], (RP => {
-           const AP = RP.objectStore("timeline");
-           for (const fP of JP) AP.delete([PP, fP])
-         }))
+       stop() {
+         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       }
+       quietMs() {
+         var tt;
+         const pt = this.recentRoundTrips.reduce(((tt, pt) => {
+           let {
+             ms: ht
+           } = pt;
+           return Math.max(tt, ht)
+         }), null !== (tt = this.averageRoundTrip) && void 0 !== tt ? tt : 0);
+         return Math.max(300, pt > 0 ? 1.5 * pt + 300 : 1e3)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L147-L149` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L229-L230) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L147-L149)

```diff
-       async listRecordings() {
-         const PP = await this.open();
-         return await sP(PP.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       awaitingTimedOut(tt) {
+         return null !== this.timedOutPressAt && tt - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L151-L171` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L232-L233) · [Before (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L151-L171)

```diff
-       async read(PP) {
-         const JP = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           RP = GP(PP.recordingId),
-           AP = PP => sP(JP.objectStore(PP).getAll(RP)),
-           [fP, SP, lP, wP, IP, gP, jP, vP] = await Promise.all([AP("videoHeaders"), AP("videoChunks"), AP("videoSequences"), AP("videoProgress"), AP("telemetry"), AP("dom"), AP("domTail"), AP("timeline")]);
-         return {
-           recording: PP,
-           telemetry: IP,
-           dom: gP,
-           domTails: jP,
-           timeline: vP,
-           video: fP.map((PP => {
-             var JP, RP, AP;
-             return {
-               header: PP,
-               sequence: null !== (JP = null === (RP = lP.find((JP => JP.segmentId === PP.segmentId))) || void 0 === RP ? void 0 : RP.sequence) && void 0 !== JP ? JP : null,
- ... (5 more removed lines; see GitHub link above)
+       forgetOldRoundTrips(tt) {
+         for (; this.recentRoundTrips.length > 0 && tt - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L173-L177` → after: `L235-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L235-L240) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L173-L177)

```diff
-       async deleteRecording(PP) {
-         const JP = (await this.open()).transaction([...fP], "readwrite");
-         JP.objectStore("recordings").delete(PP);
-         for (const RP of fP.slice(1)) JP.objectStore(RP).delete(GP(PP));
-         await SP(JP)
+       learnRoundTrip(tt, pt) {
+         const ht = Math.min(2e3, Math.max(0, pt));
+         this.averageRoundTrip = null === this.averageRoundTrip ? ht : this.averageRoundTrip + .3 * (ht - this.averageRoundTrip), this.recentRoundTrips.push({
+           at: tt,
+           ms: ht
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L179-L208` → after: `L242-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L242-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L242-L284) · [Before (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L179-L208)

```diff
-       async forgetSent(PP, JP) {
-         const RP = (await this.open()).transaction([...fP], "readwrite"),
-           {
-             recordingId: AP
-           } = PP;
-         RP.objectStore("recordings").put(PP);
-         for (const fP of JP.videoSegmentIds) RP.objectStore("videoHeaders").delete([AP, fP]), RP.objectStore("videoChunks").delete(lP(AP, fP)), RP.objectStore("videoSequences").delete([AP, fP]), RP.objectStore("videoProgress").delete([AP, fP]);
-         for (const fP of JP.telemetrySequences) RP.objectStore("telemetry").delete([AP, fP]);
-         for (const fP of JP.domSequences) RP.objectStore("dom").delete([AP, fP]);
-         for (const fP of JP.domTailChunks) RP.objectStore("domTail").delete(lP(AP, fP));
-         for (const fP of JP.timelineUuids) RP.objectStore("timeline").delete([AP, fP]);
-         await SP(RP)
-       }
-       write(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP => {
-           this.fail(PP)
- ... (14 more removed lines; see GitHub link above)
+     }
+     const Wt = "secretSantaHudChanged",
+       ut = "SecretSantaHudShown",
+       Pt = "SecretSantaMatchOrFinish",
+       gt = "SecretSantaNaughtyLock",
+       Ft = ["Wrapping", "Naughty", "Cancelled"],
+       nt = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L210-L211` → after: `L286-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L286-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L286-L383) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L210-L211)

```diff
-       fail(PP) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", PP), this.dropTails())
+       getView() {
+         return this.view
+       }
+       receiveMarket(tt) {
+         this.district.reset(), this.tips.clear(), this.bm({
+           ...this.view,
+           market: tt,
+           bells: 0,
+           rush: !1,
+           rushBannerAt: 0
+         })
+       }
+       receiveBells(tt) {
+         tt !== this.view.bells && this.bm({
+           ...this.view,
+           bells: tt
+ ... (82 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L213-L223` → after: `L385-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L385-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L385-L457) · [Before (L213-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L213-L223)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const PP = PP => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", PP)
-         };
-         try {
-           const JP = this.db.transaction(["domTail"], "readwrite");
-           for (const PP of this.tailRecordings) JP.objectStore("domTail").delete(GP(PP));
-           SP(JP).catch(PP)
-         } catch (JP) {
-           PP(JP)
+       dispose() {
+         var tt;
+         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Pt), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
+       }
+       bm(tt) {
+         this.view = tt, document.body.classList.toggle(ut, tt.shown), document.body.classList.toggle(gt, tt.shown && 0 !== tt.naughtyEndsAt), tt.shown && (this.clearFinishEnd(), document.body.classList.add(Pt)), rt.m.bm(Wt, tt, !0)
+       }
+       scheduleEnd(tt) {
+         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
+           this.endTimer = null, this.wrap.stop(), this.bm({
+             ...this.view,
+             shown: !1,
+             endsAt: 0,
+             naughtyEndsAt: 0,
+             treeLitAt: 0,
+             bells: 0,
+ ... (57 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L226-L262` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L460-L462) · [Before (L226-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L226-L262)

```diff
-       open() {
-         return this.opening ??= new Promise(((PP, JP) => {
-           const RP = indexedDB.open(AP.i, 5);
-           RP.onupgradeneeded = PP => {
-             const JP = RP.result;
-             PP.oldVersion < 1 && (JP.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), JP.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), JP.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), JP.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), JP.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), PP.oldVersion < 2 && JP.createObjectStore("videoProgress", {
- ... (21 more removed lines; see GitHub link above)
+       stopRing() {
+         var tt, pt, ht;
+         null === (tt = this.ringAnimation) || void 0 === tt || tt.cancel(), null === (pt = this.ringEndAnimation) || void 0 === pt || pt.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (ht = this.ring) || void 0 === ht || ht.classList.remove(...Ft)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L276-L277` → after: `L467-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L467-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L467-L558) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L276-L277)

```diff
-       return new Blob([fP.encode(`${JSON.stringify(PP)}\n`), JP], {
-         type: "text/plain"
+       return 0 === tt || pt - tt > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? pt : Math.min(tt, pt)
+     }
+     var yt = ht(1504);
+     const Nt = "secretSantaControlsShown",
+       wt = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           isTouchScreen: ht
+         } = (0, Gt.l)(["isTouchScreen"]), Lt = (0, et.v)(), {
+           t: At
+         } = (0, mt.A)(), bt = (0, Ot.i)(Wt, pt.getView()).shown, rt = (0, Tt.l)(), [ft] = (0, Rt.useState)((() => {
+           var tt;
+           return null !== (tt = kt.g.getItem(Nt)) && void 0 !== tt ? tt : 0
+         })), [Kt, it] = (0, Rt.useState)(ft >= 2), [qt, ot] = (0, Rt.useState)(!1), It = (0, Rt.useRef)(!1), Qt = ht && !Lt, Yt = !Kt && qt && bt && !Qt;
+ ... (76 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L282-L307` → after: `L581-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L581-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L581-L602) · [Before (L282-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L282-L307)

```diff
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = PP, this.relay = JP, this.nowMs = RP, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(PP, JP, RP, fP, SP) {
-         if (this.goesDirect(JP, RP)) return null;
-         const GP = sP({
-             token: this.token,
-             contentType: RP,
-             target: PP
-           }, JP),
-           lP = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: GP,
- ... (10 more removed lines; see GitHub link above)
+         this.api = tt, this.give = pt, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
+           this.key = tt, this.shownCheckedAt = -1 / 0, tt || (this.setShown(!1), this.setPicked(null))
+         }
+       }
+       frame(tt, pt, ht) {
+         this.refreshShown();
+         const Lt = this.shown && pt && !ht ? this.BO(tt, pt) : null;
+         this.setPicked(Lt), null !== Lt && this.drawRing(Lt)
+       }
+       press() {
+         const tt = performance.now();
+         null === this.picked || tt - this.lastSentAt < 300 || (this.lastSentAt = tt, this.give(this.picked))
+       }
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L311-L318` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L605-L606) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L311-L318)

```diff
-       beacon(PP, JP, RP, AP) {
-         if (this.goesDirect(JP, RP)) return null;
-         const fP = sP({
-           token: this.token,
-           contentType: RP,
-           target: PP
-         }, JP);
-         return AP.sendUploadBeacon(this.relay.url, fP, fP.size)
+       setShown(tt) {
+         tt !== this.shown && (this.shown = tt, document.body.classList.toggle("SecretSantaGiveKeyOn", tt))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L320-L321` → after: `L608-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L608-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L608-L650) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L320-L321)

```diff
-       goesDirect(PP, JP) {
-         return this.refused || this.nowMs() < this.skipUntilMs || PP.byteLength > this.relay.maxBytes || "video/mp4" === JP
+       BO(tt, pt) {
+         const {
+           api: ht,
+           drawn: Lt,
+           eye: Rt
+         } = this;
+         return Rt[0] = pt[0], Rt[1] = pt[1] + hp, Rt[2] = pt[2], this.candidates.length = 0, ht.forEachEntity((At => {
+             if (ht.isLocalPlayer(At) || !ht.isEntityInteractable(At) || !ht.isEntityDrawn(At) || !ht.readDrawnPosition(At, Lt)) return;
+             const bt = Math.hypot(Lt[0] - pt[0], Lt[1] - pt[1], Lt[2] - pt[2]);
+             if (bt > 5 || tp(Rt, tt.cameraDirection, Lt) > 90) return;
+             const Ut = this.feet[this.candidates.length] ??= [0, 0, 0];
+             Ut[0] = Lt[0], Ut[1] = Lt[1], Ut[2] = Lt[2], this.candidates.push({
+               id: At,
+               feet: Ut,
+               LO: bt
+             })
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L326` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L757) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L326)

```diff
-       return void 0 === (null === PP || void 0 === PP ? void 0 : PP.relay) ? null : new SP(PP.token, PP.relay)
+       return tt && Op[tt] || "snowflake"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L328-L334` → after: `L759-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L759-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L759-L1294) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L328-L334)

```diff
-     class lP {
-       constructor() {
-         this.relays = new Map
-       }
-       for (PP) {
-         let JP = this.relays.get(PP.recordingId);
-         return void 0 === JP && (JP = GP(PP.partJoiner), this.relays.set(PP.recordingId, JP)), JP
+     const fp = "SecretSantaDistrictBanner",
+       Kp = {
+         animationDuration: "2200ms"
+       },
+       ip = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, mt.A)(), Lt = (0, Ot.i)(Qt, pt.district.getBanner());
+         return Lt ? (0, yt.jsxs)("div", {
+           className: Ut()(fp, `District-${Lt.key}`),
+           style: Kp,
+           children: [(0, yt.jsx)("span", {
+             className: "SecretSantaDistrictBannerIcon",
+ ... (520 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L350` → after: `L1299-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1299-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1299-L1444) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L350)

```diff
-       return 6e4 + Math.ceil(PP / 16384 * 1e3)
+       return Math.min(91, Math.max(9, tt))
+     }
+ 
+     function xp(tt) {
+       let {
+         bells: pt
+       } = tt;
+       return (0, yt.jsx)("div", {
+         className: Ut()("SecretSantaFrost", `Bells-${pt}`),
+         "aria-hidden": "true",
+         children: (0, yt.jsx)("div", {
+           className: "SecretSantaFrostPulse"
+         })
+       })
+     }
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L354-L361` → after: `L1448-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1448-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1448-L1463) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L354-L361)

```diff
-       const fP = new FormData;
-       let sP = JP.byteLength + SP;
-       for (const [SP, GP] of Object.entries(PP.fields)) fP.append(SP, GP), sP += (0, AP.i)(SP) + (0, AP.i)(GP);
-       return fP.append("file", new Blob([JP], {
-         type: RP
-       })), {
-         form: fP,
-         byteLength: sP
+       const Lt = null === ht ? "" : `${Math.ceil(ht)}px`;
+       tt.style.getPropertyValue(pt) !== Lt && tt.style.setProperty(pt, Lt)
+     }
+ 
+     function Jp(tt) {
+       const pt = document.querySelector(`.${Ap.i}`),
+         ht = new ResizeObserver(tt);
+       for (const At of [document.querySelector(`.${Ap.f}`), pt]) At && ht.observe(At);
+       const Lt = new MutationObserver(tt),
+         Rt = null === pt || void 0 === pt ? void 0 : pt.querySelector(".TopRightElementsRight");
+       return Rt && Lt.observe(Rt, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         ht.disconnect(), Lt.disconnect()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L366` → after: `L1682-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1682-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1682-L1686) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L366)

```diff
-       return new sP.d(`Segment ${PP} failed with ${JP}${null===RP?"":` (${RP})`}`, JP, RP)
+       let [Lt, Rt, At] = tt;
+       return {
+         pos1: [Lt - pt, Rt, At - pt],
+         pos2: [Lt + pt, Rt + ht, At + pt]
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L370` → after: `L1690-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1690-L1767) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L370)

```diff
-       if (PP < 200 || PP > 299) throw wP("POST", PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const ht = .45 * pt;
+       return [{
+         texture: "square_particle",
+         ...Oh(tt, ht, 1.4 * pt),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * pt,
+         maxSize: .34 * pt,
+         manualEmitCount: Math.round(26 * pt),
+         gravity: [0, .6, 0],
+         velocityGradients: [{
+ ... (62 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L374` → after: `L1771-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1771-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1771-L1792) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L374)

```diff
-       if ((PP < 200 || PP > 299) && (!JP || 412 !== PP)) throw wP("PUT", PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       return {
+         texture: "glint",
+         ...Oh(tt, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: pt,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+           timeFraction: 0,
+           factor: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L376-L383` → after: `L1794-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1794-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1794-L1838) · [Before (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L376-L383)

```diff
-     async function jP(PP) {
-       var JP, RP;
-       if (PP.ok) return null;
-       let AP;
-       try {
-         AP = await PP.text()
-       } catch (fP) {
-         return console.warn("Session replay couldn't read storage's error answer", fP), null
+     var Kh = ht(97);
+     const ih = "harp_pling",
+       qh = "cloth1",
+       oh = [
+         [0, .55, 1],
+         [110, .55, 1.5]
+       ],
+       Ih = [
+         [0, .5, 1],
+         [85, .5, 1.26],
+         [170, .5, 1.5],
+         [255, .45, 2]
+       ],
+       Qh = [
+         [0, .5, 1.5],
+         [85, .45, 2]
+ ... (29 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L388-L391` → after: `L1842-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1842-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1842-L1874) · [Before (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L388-L391)

```diff
-       constructor(PP) {
-         var JP;
-         let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = PP, this.deadline = void 0, this.relay = void 0, this.deadline = RP.deadline, this.relay = null !== (JP = RP.relay) && void 0 !== JP ? JP : null
+       constructor(tt, pt) {
+         this.api = tt, this.localPlayerId = pt, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Kh.isMobile)() ? .6 : 1, tt.preloadSounds([ih, Bh, qh])
+       }
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L393-L394` → after: `L1876-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1876-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1876-L1885) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L393-L394)

```diff
-       requestPutUrl(PP) {
-         return this.presign(PP)
+       setBells(tt) {
+         this.bells = tt;
+         const pt = Dh[tt],
+           [ht, Lt] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((tt, Rt) => {
+           var At;
+           const [bt, Ut] = null !== (At = pt[Rt]) && void 0 !== At ? At : [0, 1], Gt = Math.min(1, bt * ht), et = Ut * Lt;
+           var kt;
+           (0 === Gt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = Gt, Gt > 0 && et !== tt.rate) && (tt.rate = et, null === (kt = tt.sound) || void 0 === kt || kt.rate(et))
+         }))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L396-L397` → after: `L1887-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1887-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1887-L1901) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L396-L397)

```diff
-       requestPostTargets(PP) {
-         return this.presign(PP)
+       receiveFx(tt) {
+         let {
+           santaFxKind: pt,
+           santaFxAt: ht
+         } = tt;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === pt) ht && this.burst(rh(ht));
+           else if ("toTunnel" === pt) this.later(300, (() => {
+           const [tt, pt, ht] = this.ahead();
+           this.burst([fh([tt, pt - 1, ht], 36)])
+         }));
+         else {
+           const [tt, pt, ht] = this.ahead();
+           this.burst(rh([tt, pt - .6, ht], .8))
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L399-L438` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1903) · [Before (L399-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L399-L438)

```diff
-       async presign(PP) {
-         const JP = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(PP),
-           signal: this.signal(6e4)
-         });
-         if (!JP.ok) throw new sP.d(`Segment presign failed with ${JP.status}`, JP.status);
-         return await JP.json()
-       }
-       async put(PP, JP, RP, fP) {
-         const sP = await this.sendThroughRelay({
-           method: "PUT",
-           url: PP,
- ... (24 more removed lines; see GitHub link above)
+       frame(tt) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L440-L447` → after: `L1905-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1905-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1905-L1924) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L440-L447)

```diff
-           form: sP,
-           byteLength: SP
-         } = lP(PP, JP, RP), wP = {
-           method: "POST",
-           body: sP,
-           signal: this.signal(GP(SP))
-         }, gP = SP <= AP.d ? await AP.g.fetch(PP.url, wP, SP, RP) : await fetch(PP.url, wP);
-         IP(gP.status, await jP(gP))
+           cameraPosition: pt,
+           cameraDirection: ht
+         } = tt;
+         this.camera[0] = pt[0], this.camera[1] = pt[1], this.camera[2] = pt[2], this.look[0] = ht[0], this.look[1] = ht[1], this.look[2] = ht[2];
+         const Lt = performance.now(),
+           Rt = Math.min(.1, (Lt - (this.lastFrameAt || Lt)) / 1e3);
+         this.lastFrameAt = Lt;
+         for (const bt of this.layers) {
+           if (0 === bt.volume && 0 === bt.target && !bt.sound) continue;
+           bt.target > 0 && !bt.sound && (bt.sound = this.api.playSound(this.localPlayerId, Bh, 0, bt.rate, void 0, !0));
+           const tt = (bt.target > bt.volume ? 3 : 1.2) * Rt;
+           var At;
+           if (bt.volume = bt.target > bt.volume ? Math.min(bt.target, bt.volume + tt) : Math.max(bt.target, bt.volume - tt), bt.volume <= 0 && 0 === bt.target) this.silence(bt);
+           else null === (At = bt.sound) || void 0 === At || At.setRelativeVolume(bt.volume)
+         }
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L449-L450` → after: `L1926-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1926-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1926-L1950) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L449-L450)

```diff
-       async sendThroughRelay(PP, JP, RP) {
-         return null === this.relay ? null : await this.relay.send(PP, JP, RP, this.signal(GP(JP.byteLength)), this.deadline)
+       silence(tt) {
+         var pt;
+         null === (pt = tt.sound) || void 0 === pt || pt.stop(), tt.sound = null, tt.volume = 0
+       }
+       stopLater(tt) {
+         const pt = tt.sound,
+           ht = window.setTimeout((() => {
+             this.timers.delete(ht), tt.sound === pt && 0 === tt.target && this.silence(tt)
+           }), tt.volume / 1.2 * 1e3 + 150);
+         this.timers.add(ht)
+       }
+       ahead() {
+         const [tt, pt, ht] = this.camera, [Lt, Rt, At] = this.look;
+         return [tt + 1.8 * Lt, pt + 1.8 * Rt - .35, ht + 1.8 * At]
+       }
+       later(tt, pt) {
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L452-L454` → after: `L1952-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1952-L1953) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L452-L454)

```diff
-       signal(PP) {
-         const JP = (0, fP.y)(PP);
-         return void 0 === this.deadline ? JP : (0, fP.m)([this.deadline, JP])
+       burst(tt) {
+         for (const pt of tt) this.api.playParticleEffect(jh(pt, this.particleShare))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L458-L462` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1957-L1958) · [Before (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L458-L462)

```diff
-       async requestPutUrl(PP) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
+       constructor(tt) {
+         this.api = tt, this.wait = null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L464-L472` → after: `L1960-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1960-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1960-L1969) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L464-L472)

```diff
-       async requestPostTargets(PP) {
-         return {
-           targets: Array.from({
-             length: PP.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+       dm(tt) {
+         const pt = performance.now();
+         this.wait = {
+           min: tt.santaFlyoverMin,
+           max: tt.santaFlyoverMax,
+           start: tt.santaFlyoverStart,
+           until: pt + tt.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: pt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L475-L476` → after: `L1972-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1972-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1972-L1977) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L475-L476)

```diff
-       put() {
-         return Promise.resolve()
+       frame(tt) {
+         const pt = this.wait;
+         if (!pt) return;
+         const ht = performance.now(),
+           Lt = ht - pt.lastFrameAt;
+         pt.lastFrameAt = ht, ht > pt.until ? this.wait = null : null !== pt.loadedAt ? (pt.settledFrames = Lt <= 60 ? pt.settledFrames + 1 : 0, pt.settledFrames >= 6 && ht - pt.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L478-L479` → after: `L1979-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1979-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L1979-L1998) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L478-L479)

```diff
-       post() {
-         return Promise.resolve()
+       isLoaded(tt, pt) {
+         let {
+           min: ht,
+           max: Lt,
+           start: Rt
+         } = tt;
+         if (pt[0] < ht[0] || pt[0] > Lt[0] || pt[2] < ht[2] || pt[2] > Lt[2]) return !1;
+         const At = Jt.e.Bm,
+           bt = tt => tt.map((tt => Math.floor(tt / At))),
+           Ut = [bt(pt), bt(Rt)],
+           [Gt, et] = [bt(ht), bt(Lt)];
+         for (let kt = Gt[0]; kt <= et[0]; kt++)
+           for (let tt = Gt[1]; tt <= et[1]; tt++)
+             for (let pt = Gt[2]; pt <= et[2]; pt++) {
+               if (Ut.some((ht => {
+                   let [Lt, Rt, At] = ht;
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L482-L491` → after: `L2001-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2001-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2001-L2039) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L482-L491)

```diff
-   },
-   43968: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(39393),
-       fP = RP.n(AP);
- 
-     function sP() {
-       return fP()('(()=>{var PP={14:(PP,JP,RP)=>{function AP(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function fP(PP){return PP instanceof Uint8Array&&(!AP()||!Buffer.isBuffer(PP))}function sP(PP){return PP  … [truncated]
+     var sh = ht(43191),
+       dh = ht(1526);
+     class Wh {
+       constructor(tt) {
+         this.api = tt, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.Km()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.Km()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.Km()
+       }
+       resend() {
+         this.sent = null, this.Km()
+       }
+       dispose() {
+ ... (23 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L495-L496` → after: `L2105-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2105-L2107) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L495-L496)

```diff
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = PP, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = tt => {
+           this.element = tt, this.drawn = -1, this.drawnClosable = !1
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L498-L513` → after: `L2109-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2109-L2110) · [Before (L498-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L498-L513)

```diff
-       pack(PP) {
-         return new Promise(((JP, RP) => {
-           var AP;
-           const fP = null !== (AP = this.worker) && void 0 !== AP ? AP : this.start();
-           if (null === fP) return void RP(this.failure);
-           const sP = this.nextId++;
-           this.waiting.set(sP, {
-             resolve: JP,
-             reject: RP
-           });
-           const SP = {
-             id: sP,
-             text: PP
-           };
-           fP.postMessage(SP), this.watchdog ??= this.startWatchdog()
-         }))
+       isFirstMatches() {
+         return this.introCount() < 3
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L515-L516` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2112-L2113) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L515-L516)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       receiveFlyover(tt) {
+         this.armedUntil = performance.now() + tt + 3e3
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L519-L526` → after: `L2116-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2116-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2116-L2124) · [Before (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L519-L526)

```diff
-         this.fail(new Error("page recording packer closed"))
-       }
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new sP
-         } catch (PP) {
-           return this.broke(`didn't start: ${String(PP)}`), null
+         const tt = performance.now();
+         this.closable(tt) && this.fadeOut(tt, 1)
+       }
+       frame(tt) {
+         const pt = performance.now(),
+           ht = this.snowAlpha(pt);
+         if ("off" === this.stage) {
+           if (!(ht >= 1 && (!tt || pt < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", pt)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L528-L542` → after: `L2126-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2126-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2126-L2137) · [Before (L528-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L528-L542)

```diff
-         return this.worker.onmessage = PP => {
-           const {
-             id: JP,
-             bytes: RP,
-             inflatedBytes: AP
-           } = PP.data, fP = this.waiting.get(JP);
-           this.waiting.delete(JP), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === fP || void 0 === fP || fP.resolve({
-             bytes: RP,
-             inflatedBytes: AP
-           })
-         }, this.worker.onerror = PP => {
-           this.broke(PP.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
+         const Lt = Math.min(1, (pt - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (ht >= 1) return void this.draw(Lt);
+           if (!(pt < this.armedUntil)) return ht > 0 ? void this.draw(Lt * ht) : (this.setStage("off", pt), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(pt, Lt)
+         }
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(pt)), this.snowCleared ||= ht <= 0, !(pt >= this.introUntil || this.snowCleared && ht > 0)) return void this.draw(Lt);
+           this.fadeOut(pt, this.drawn)
+         }
+         const Rt = this.outFrom * (1 - (pt - this.stageAt) / 200);
+         Rt <= 0 && this.setStage("off", pt), this.draw(Math.max(0, Rt))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L544-L549` → after: `L2139-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2139-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2139-L2143) · [Before (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L544-L549)

```diff
-       startWatchdog() {
-         const PP = performance.now();
-         return setTimeout((() => {
-           if (!this.rearmed && performance.now() - PP > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
-           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
-         }), this.quietMs)
+       closable(tt) {
+         return "intro" === this.stage && tt - this.stageAt >= 1e3
+       }
+       setStage(tt, pt) {
+         this.stage = tt, this.stageAt = pt, this.drawClosable(!1)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L551-L552` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2145-L2147) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L551-L552)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       startIntro(tt, pt) {
+         const ht = this.introCount();
+         kt.g.setItem(vh, ht + 1), this.introUntil = tt + (ht < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", tt), this.stageAt = tt - 300 * pt
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L554-L555` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2149-L2150) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L554-L555)

```diff
-       broke(PP) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${PP}`), this.fail(new Error(`page recording worker failed: ${PP}`))
+       fadeOut(tt, pt) {
+         this.outFrom = Math.max(0, pt), this.setStage("out", tt)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L557` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2152) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L557)

```diff
-       fail(PP) {
+       introCount() {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L559-L564` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2154) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L559-L564)

```diff
-         this.failure ??= PP, this.stopWatchdog(), null === (JP = this.worker) || void 0 === JP || JP.terminate(), this.worker = null;
-         for (const {
-             reject: RP
-           }
-           of this.waiting.values()) RP(PP);
-         this.waiting.clear()
+         return null !== (tt = kt.g.getItem(vh)) && void 0 !== tt ? tt : 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L566-L578` → after: `L2156-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2156-L2162) · [Before (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L566-L578)

```diff
-     }
-   },
-   43944: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => fP
-     });
-     var AP = RP(43952);
- 
-     function fP(PP) {
-       const JP = (new TextEncoder).encode(PP);
-       return {
-         bytes: (0, AP.c)(JP),
-         inflatedBytes: JP.byteLength
+       snowAlpha(tt) {
+         var pt, ht, Lt, Rt;
+         (null === (pt = this.fade) || void 0 === pt || !pt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${gh.c}]`));
+         const At = null === (ht = this.fade) || void 0 === ht ? void 0 : ht.style;
+         if (!At || "none" === At.display) return 0;
+         const bt = null !== (Lt = null === (Rt = At.backgroundColor.match(/\d+/g)) || void 0 === Rt ? void 0 : Rt.slice(0, 3).map(Number)) && void 0 !== Lt ? Lt : [];
+         return 3 === bt.length && bt.every((tt => tt >= 200)) && Number(At.opacity) || 0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L580-L611` → after: `L2164-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2164-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2164-L2169) · [Before (L580-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L580-L611)

```diff
-     }
-   },
-   43972: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => sP
-     });
-     const AP = 20;
-     let fP = Date.now() - performance.now();
- 
-     function sP() {
-       const PP = performance.now(),
-         JP = Date.now();
-       return Math.abs(JP - (PP + fP)) > AP && (fP = JP - PP), PP + fP
-     }
-   },
-   43978: (PP, JP, RP) => {
- ... (16 more removed lines; see GitHub link above)
+       draw(tt) {
+         const pt = Math.round(100 * tt) / 100;
+         this.element && pt !== this.drawn && (this.drawn = pt, this.element.style.opacity = String(pt), this.element.style.display = pt > 0 ? "flex" : "none")
+       }
+       drawClosable(tt) {
+         this.element && tt !== this.drawnClosable && (this.drawnClosable = tt, this.element.classList.toggle("Closable", tt))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L614-L622` → after: `L2172-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2172-L2210) · [Before (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L614-L622)

```diff
-   },
-   43997: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP,
-       g: () => SP,
-       i: () => sP
-     });
-     var AP = RP(2044);
-     const fP = 32768;
+     const yh = (0, Rt.memo)((function(tt) {
+         let {
+           controller: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, mt.A)(), {
+           isTouchScreen: Lt
+         } = (0, Gt.l)(["isTouchScreen"]), At = (0, et.v)();
+         return (0, Rt.useEffect)((() => {
+           const tt = () => {
+             pt.close()
+           };
+           return window.addEventListener("pointerdown", tt, !0), () => {
+             window.removeEventListener("pointerdown", tt, !0)
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L625` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2213) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L625)

```diff
-       return (new TextEncoder).encode(PP).byteLength
+       document.body.classList.toggle("SecretSantaPodium", tt)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L627-L641` → after: `L2215-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2215-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2215-L2237) · [Before (L627-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L627-L641)

```diff
-     const SP = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(PP, JP, RP, fP, sP) {
-         if (this.inFlightBytes + RP > 49152) return await fetch(PP, JP);
-         this.inFlightBytes += RP, this.countLabel(fP, 1), null === sP || void 0 === sP || sP(!0);
-         const SP = () => {
-           this.inFlightBytes -= RP, this.countLabel(fP, -1)
-         };
-         let GP;
-         try {
-           GP = await fetch(PP, {
-             ...JP,
-             keepalive: !0
+     const xh = function(tt, pt, ht, Lt) {
+       let {
+         localPlayerId: bt
+       } = Lt;
+       const Ut = new vt((() => {
+           var tt;
+           null === (tt = Tt) || void 0 === tt || tt.wrapStarted()
+         })),
+         Gt = new Zh,
+         et = [0, 0, 0];
+       let kt = null,
+         mt = null,
+         Tt = null,
+         Ot = null,
+         rt = null,
+         ft = null,
+ ... (7 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L643` → after: `L2239-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2239-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2239-L2297) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L643)

```diff
-         } catch (wP) {
+         },
+         ot = (tt, pt) => {
+           it = null, Ut.pressGift(tt.at, pt)
+         },
+         It = (tt, pt, ht) => {
+           const Lt = [0, 0, 0];
+           ht && tt.readDrawnPosition(pt.target, Lt) ? pt.first ? ot(pt, function(tt, pt, ht, Lt) {
+             const Rt = ht[0] - tt[0],
+               At = ht[1] - tt[1],
+               bt = ht[2] - tt[2],
+               Ut = Math.hypot(Rt, At, bt);
+             return 0 === Ut || Lt <= 0 ? {
+               LO: Ut,
+               awaySpeed: 0
+             } : {
+               LO: Ut,
+ ... (43 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L645-L646` → after: `L2299-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2299-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2299-L2333) · [Before (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L645-L646)

```diff
-           if (SP(), null !== (lP = JP.signal) && void 0 !== lP && lP.aborted || (0, AP.b)()) throw wP;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", wP), null === sP || void 0 === sP || sP(!1), await fetch(PP, JP)
+           if ("secretSantaHint" === tt) Ut.receiveHint(pt), null === (ht = Tt) || void 0 === ht || ht.receiveHint(pt);
+           else if ("secretSantaStatus" === tt) {
+             var Lt;
+             Ut.receiveStatus(pt), null === (Lt = Tt) || void 0 === Lt || Lt.receiveStatus(pt)
+           } else if ("secretSantaWrap" === tt) {
+             it && ot(it, null);
+             const {
+               santaWrapMs: tt,
+               santaWrapDone: ht
+             } = pt;
+             Ut.receiveWrap(tt, ht)
+           } else if ("secretSantaMarket" === tt) {
+             var Rt;
+             null === (Rt = Tt) || void 0 === Rt || Rt.reset(), Ut.receiveMarket(pt)
+           } else if ("secretSantaBells" === tt) {
+             var At;
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L702` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2338) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L702)

```diff
-   44013: (PP, JP, RP) => {
+   43191: (tt, pt, ht) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L704-L705` → after: `L2340-L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2340-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2340-L2341) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L704-L705)

```diff
-       e: () => GP,
-       g: () => lP
+       d: () => Ut,
+       h: () => At
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L707-L710` → after: `L2343-L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2343-L2344) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L707-L710)

```diff
-     var AP = RP(43997);
-     const fP = 16384,
-       sP = 100,
-       SP = (0, AP.i)(',"domSegments":[]');
+     const Lt = 1400,
+       Rt = .45;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L713-L784` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2347-L2348) · [Before (L713-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L713-L784)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP;
-       const {
-         domSegments: GP,
-         ...lP
-       } = PP.manifest, wP = () => ({
-         ...PP,
-         manifest: {
-           ...lP,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), IP = (0, AP.i)(JSON.stringify(wP())), gP = [];
-       let jP = {
-           request: wP(),
- ... (56 more removed lines; see GitHub link above)
+       const ht = Math.max(tt, pt);
+       return ht < Lt ? Math.pow(Lt / ht, Rt) : 1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L786-L812` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2350) · [Before (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L786-L812)

```diff
-   },
-   43991: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => fP,
-       g: () => sP,
-       i: () => SP,
-       m: () => GP,
-       o: () => AP
-     });
-     const AP = "/index/replay/timeline",
-       fP = 102400,
-       sP = 100,
-       SP = 64,
-       GP = 32768
-   },
-   43983: (PP, JP, RP) => {
- ... (11 more removed lines; see GitHub link above)
+     const bt = .9;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L814-L818` → after: `L2352-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/318.js#L2352-L2355) · [Before (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/318.js#L814-L818)

```diff
-     function SP(PP) {
-       return {
-         count: Math.ceil(PP.segmentDurationMs / PP.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * PP.bitrate / 8 * (PP.partDurationMs / 1e3)) + 32768
-       }
+     function Ut(tt, pt, ht, Lt, Rt, At) {
+       if (!(Rt > 0 && Rt < At && pt > 0)) return tt;
+       const Ut = 2 * ht * Lt * (Rt / At);
+       return Ut > 0 ? Math.min(tt, bt * Ut / pt) : tt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   44074: (PP, JP, RP) => {
+   43448: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L7)

```diff
-       d: () => Hw,
-       h: () => Mv
+       e: () => Ut,
+       f: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L234` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L10) · [Before (L9-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L234)

```diff
-     const AP = "0.9.4",
-       fP = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: AP
-       };
-     var sP = fP;
-     const SP = "$early_access_features",
-       GP = "$active_feature_flags",
-       lP = "$feature_flag_details",
-       wP = "$feature_flag_errors",
-       IP = "$feature_flag_evaluated_at",
-       gP = "$feature_flag_request_id",
-       jP = "$minimal_flag_called_events",
-       vP = "$enabled_feature_flags",
- ... (210 more removed lines; see GitHub link above)
+     var Lt = ht(3474);
+     let Rt = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L252` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L13) · [Before (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L237-L252)

```diff
-       return function() {
-         var JP = this,
-           RP = arguments;
-         return new Promise((function(AP, fP) {
-           var sP = PP.apply(JP, RP);
- 
-           function SP(PP) {
-             KR(sP, AP, fP, SP, GP, "next", PP)
-           }
- 
-           function GP(PP) {
-             KR(sP, AP, fP, SP, GP, "throw", PP)
-           }
-           SP(void 0)
-         }))
-       }
+       return null !== Rt && tt === Rt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L274-L275` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L16-L17) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L274-L275)

```diff
-     function UR(PP, JP, RP, AP, fP) {
-       return JP > RP && (AP.warn("min cannot be greater than max."), JP = RP), WR(PP) ? PP > RP ? (AP.warn(" cannot be  greater than max: " + RP + ". Using max value instead."), RP) : JP > PP ? (AP.warn(" cannot be less than min: " + JP + ". Using min value instead."), JP) : PP : … [truncated]
+     function bt() {
+       this.Ctt = !1, this.stopPropagation = !1, this.jtt = !1, this.disabled = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L277-L293` → after: `L19-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L19-L37) · [Before (L277-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L277-L293)

```diff
-     var tR = class {
-       constructor(PP) {
-         this._buckets = {}, this._onBucketRateLimited = PP._onBucketRateLimited, this._bucketSize = UR(PP.bucketSize, 0, 100, PP._logger), this._refillRate = UR(PP.refillRate, 0, this._bucketSize, PP._logger), this._refillInterval = UR(PP.refillInterval, 0, 864e5, PP._logger)
-       }
-       _applyRefill(PP, JP) {
-         const RP = Math.floor((JP - PP.lastAccess) / this._refillInterval);
-         RP > 0 && (PP.tokens = Math.min(PP.tokens + RP * this._refillRate, this._bucketSize), PP.lastAccess = PP.lastAccess + RP * this._refillInterval)
-       }
-       consumeRateLimit(PP) {
-         var JP;
-         const RP = Date.now(),
-           AP = String(PP);
-         let fP = this._buckets[AP];
-         return fP ? this._applyRefill(fP, RP) : (fP = {
-           tokens: this._bucketSize,
-           lastAccess: RP
- ... (1 more removed lines; see GitHub link above)
+     class Ut {
+       constructor(tt, pt) {
+         this.version = "0.7.0";
+         var ht = Object.assign({}, new bt, pt || {});
+         this.element = tt || document, this.Ctt = !!ht.Ctt, this.stopPropagation = !!ht.stopPropagation, this.jtt = !!ht.jtt, this.disabled = !!ht.disabled, this.filterEvents = (tt, pt) => !0, this.ignoreEvent = tt => !1, this.down = new Lt.EventEmitter, this.up = new Lt.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           WRt: 0,
+           uRt: 0,
+           PRt: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? et(this) : document.addEventListener("DOMContentLoaded", (tt => {
+           et(this)
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L295-L296` → after: `L39-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L39-L44) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       bind(tt) {
+         for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
+         ht.forEach((pt => {
+           var ht = this._keyBindmap[pt] || [];
+           ht.includes(tt) || (ht.push(tt), this._keyBindmap[pt] = ht)
+         })), this.state[tt] = !!this.state[tt], this.pressCount[tt] = this.pressCount[tt] || 0, this.releaseCount[tt] = this.releaseCount[tt] || 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L298-L483` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L46-L50) · [Before (L298-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L298-L483)

```diff
-     };
-     const bR = "Mobile",
-       VR = "Android",
-       ER = "Tablet",
-       uR = "Android Tablet",
-       PA = "iPad",
-       JA = "Apple Watch",
-       RA = "Safari",
-       AA = "BlackBerry",
-       fA = "Samsung Internet",
-       sA = "Chrome",
-       SA = "Chrome iOS",
-       GA = "Internet Explorer",
-       lA = "Internet Explorer Mobile",
-       wA = "Opera",
-       IA = "Microsoft Edge",
- ... (170 more removed lines; see GitHub link above)
+       unbind(tt) {
+         for (var pt in this._keyBindmap) {
+           var ht = this._keyBindmap[pt],
+             Lt = ht.indexOf(tt);
+           Lt > -1 && ht.splice(Lt, 1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L486-L502` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L53-L58) · [Before (L486-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L486-L502)

```diff
-       return JP
-     }
- 
-     function ff(PP, JP) {
-       if (!JP) return PP;
-       let RP = [];
-       try {
-         RP = Object.keys(JP)
-       } catch (PP) {
-         RP = []
-       }
-       for (const AP of RP) {
-         let RP;
-         try {
-           RP = JP[AP]
-         } catch (PP) {
- ... (1 more removed lines; see GitHub link above)
+       getBindings() {
+         var tt = {};
+         for (var pt in this._keyBindmap) {
+           this._keyBindmap[pt].forEach((ht => {
+             tt[ht] = tt[ht] || [], tt[ht].push(pt)
+           }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L504-L536` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L60) · [Before (L504-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L504-L536)

```diff
-         Object.defineProperty(PP, AP, {
-           value: RP,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return PP
-     }
-     Date, Date;
-     const sf = 3e5;
-     var Sf = class {
-       record(PP) {
-         if ("too-large" === PP.kind) return;
-         if ("retry-later" !== PP.kind) return void this.reset();
-         if (!PP.retryAfterMs) return;
- ... (17 more removed lines; see GitHub link above)
+         return tt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L538-L539` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L62-L63) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       Pm() {
+         Gt(this.Xtt), Gt(this.pressCount), Gt(this.releaseCount)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L563` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L68) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L563)

```diff
-       return PP ? PP.split("#")[0] : PP
+       for (var pt in tt) tt[pt] = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L567-L571` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L72-L78) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L567-L571)

```diff
-       try {
-         return PP()
-       } catch (PP) {
-         return
-       }
+       window.addEventListener("keydown", Kt.bind(null, tt, !0), !1), window.addEventListener("keyup", Kt.bind(null, tt, !1), !1);
+       var pt = {
+         passive: !0
+       };
+       tt.element.addEventListener("touchstart", Ot.bind(void 0, tt), {
+         passive: !1
+       }), tt.element.addEventListener("touchend", ft.bind(void 0, tt), pt), tt.element.addEventListener("mousedown", it.bind(null, tt, !0), pt), window.document.addEventListener("mouseup", it.bind(null, tt, !1), pt), tt.element.addEventListener("touchmove", qt.bind(null, tt), pt) … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L575-L599` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L85) · [Before (L575-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L575-L599)

```diff
-       const RP = setTimeout(PP, JP);
-       return null != RP && RP.unref && (null == RP || RP.unref()), RP
-     }
- 
-     function vf(PP, JP, RP) {
-       return yf.apply(this, arguments)
-     }
- 
-     function yf() {
-       return (yf = BR((function*(PP, JP, RP) {
-         let AP;
-         try {
-           return yield Promise.race([PP, new Promise(((PP, fP) => {
-             AP = jf((() => {
-               try {
-                 null == RP || RP(), PP()
- ... (9 more removed lines; see GitHub link above)
+       pt.preventDefault(), rt(pt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L603-L628` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L89-L97) · [Before (L603-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L603-L628)

```diff
-       return zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
-         return typeof PP
-       } : function(PP) {
-         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
-       }, zf(PP)
-     }
- 
-     function pf(PP, JP, RP) {
-       return (JP = function(PP) {
-         var JP = function(PP) {
-           if ("object" != zf(PP) || !PP) return PP;
-           var JP = PP[Symbol.toPrimitive];
-           if (void 0 !== JP) {
-             var RP = JP.call(PP, "string");
-             if ("object" != zf(RP)) return RP;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
- ... (10 more removed lines; see GitHub link above)
+       let pt = !1;
+       for (let ht = 0; ht < tt.touches.length; ++ht)
+         if (tt.touches[ht].identifier === Tt) {
+           pt = !0;
+           break
+         } if (!pt) {
+         const pt = tt.changedTouches[0];
+         kt = pt.clientX, mt = pt.clientY, Tt = pt.identifier
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L632-L639` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L101) · [Before (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L632-L639)

```diff
-       var RP = Object.keys(PP);
-       if (Object.getOwnPropertySymbols) {
-         var AP = Object.getOwnPropertySymbols(PP);
-         JP && (AP = AP.filter((function(JP) {
-           return Object.getOwnPropertyDescriptor(PP, JP).enumerable
-         }))), RP.push.apply(RP, AP)
-       }
-       return RP
+       for (var ht = pt.changedTouches, Lt = 0; Lt < ht.length; ++Lt) ht[Lt].identifier === Tt && (Tt = null)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L642-L649` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L104-L108) · [Before (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L642-L649)

```diff
-     function Lf(PP) {
-       for (var JP = 1; arguments.length > JP; JP++) {
-         var RP = null != arguments[JP] ? arguments[JP] : {};
-         JP % 2 ? xf(Object(RP), !0).forEach((function(JP) {
-           pf(PP, JP, RP[JP])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : xf(Object(RP)).forEach((function(JP) {
-           Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
-         }))
+     function Kt(tt, pt, ht) {
+       if (!tt.ignoreEvent(ht)) try {
+         Dt(tt, ht), pt && ht.isTrusted && !ht.repeat && tt._keyStates[ht.code] && jt(tt, ht.code)
+       } finally {
+         lt(ht.code, pt, tt, ht)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L688-L885` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L113-L126) · [Before (L688-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L688-L885)

```diff
-       return PP && RP ? JP.length === Object.keys(RP).length && JP.every((JP => PP[JP] === RP[JP])) : PP === RP
-     }
-     var af = class {
-       constructor(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = PP, this.stackParser = JP, this.modifiers = RP
-       }
-       buildFromUnknown(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const RP = JP && JP.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           AP = this.buildCoercingContext(RP, JP, 0).apply(PP),
-           fP = this.buildParsingContext(JP),
-           sP = this.parseStacktrace(AP, fP);
- ... (182 more removed lines; see GitHub link above)
+       if (!tt.ignoreEvent(ht)) try {
+         Dt(tt, ht), Ct(tt, ht, ht.button, pt)
+       } finally {
+         ! function(tt, pt, ht) {
+           if ("pointerId" in ht)
+             if (pt) {
+               if (null !== tt._touches.currID) return;
+               tt._touches.currID = ht.pointerId
+             } else {
+               if (tt._touches.currID !== ht.pointerId) return;
+               tt._touches.currID = null
+             } var Lt = "button" in ht ? ht.button + 1 : 1;
+           lt("Mouse" + Lt, pt, tt, ht)
+         }(tt, pt, ht)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L947-L965` → after: `L131-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L131-L143) · [Before (L947-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L947-L965)

```diff
-       return PP.filename === JP.filename && PP.function === JP.function && PP.module === JP.module && PP.lineno === JP.lineno && PP.colno === JP.colno
-     }
- 
-     function Bf(PP) {
-       for (let JP = 1; 10 >= JP; JP++) {
-         const RP = PP.length - 2 * JP;
-         if (0 > RP) break;
-         let AP = !0;
-         for (let fP = 0; JP > fP; fP++)
-           if (!Kf(PP[RP + fP], PP[RP + JP + fP])) {
-             AP = !1;
-             break
-           } if (AP) {
-           for (let AP = 0; JP > AP; AP++) PP[RP + AP] = PP[RP + JP + AP];
-           return PP.length = RP + JP, {
-             start: RP,
- ... (3 more removed lines; see GitHub link above)
+       var ht = pt.movementX || pt.mozMovementX || 0,
+         Lt = pt.movementY || pt.mozMovementY || 0;
+       if (pt.touches && 0 === (ht | Lt)) {
+         var Rt = function(tt) {
+           rt(tt);
+           for (let pt = 0; pt < tt.changedTouches.length; ++pt)
+             if (tt.changedTouches[pt].identifier == Tt) {
+               const ht = tt.changedTouches[pt],
+                 Lt = [ht.clientX - kt, ht.clientY - mt];
+               return kt = ht.clientX, mt = ht.clientY, Lt
+             } return console.error(`Did not find touch id ${Tt}`), [0, 0]
+         }(pt);
+         ht = Rt[0], Lt = Rt[1]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L970-L972` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L149-L161) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L970-L972)

```diff
-       const RP = JP.start + JP.length,
-         AP = Mf(PP, JP);
-       AP && PP.splice(RP + AP === PP.length ? RP : JP.start, AP)
+       Dt(tt, pt), Ct(tt, pt, -1, !1);
+       var ht = 1;
+       switch (pt.deltaMode) {
+         case 0:
+           ht = 1;
+           break;
+         case 1:
+           ht = 12;
+           break;
+         case 2:
+           ht = tt.element.clientHeight || window.innerHeight
+       }
+       tt.Xtt.WRt += (pt.deltaX || 0) * ht, tt.Xtt.uRt += (pt.deltaY || 0) * ht, tt.Xtt.PRt += (pt.deltaZ || 0) * ht
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L976-L978` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L165) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L976-L978)

```diff
-       let RP = JP.start;
-       for (; RP > 0 && Kf(PP[RP - 1], PP[RP - 1 + JP.length]);) RP--;
-       return JP.start - RP
+       if (!tt.jtt) return pt.preventDefault(), !1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L982-L985` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L179) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L982-L985)

```diff
-       const RP = JP.start + JP.length;
-       let AP = RP;
-       for (; PP.length > AP && Kf(PP[AP], PP[AP - JP.length]);) AP++;
-       return AP - RP
+       return !!tt[Qt[pt]] || ("AltRight" === pt || "ControlLeft" === pt) && "function" === typeof tt.getModifierState && !0 === tt.getModifierState("AltGraph")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L989-L1236` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L183-L188) · [Before (L989-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L989-L1236)

```diff
-       const RP = JP[0];
-       let AP = PP.length - (RP ? Cf(PP, RP) : 0);
-       for (const fP of JP) AP -= Mf(PP, fP);
-       return AP
-     }
- 
-     function tf(PP, JP, RP) {
-       for (let AP = 0; PP.length > AP; AP++) {
-         const fP = PP[(JP + AP) % PP.length],
-           sP = PP[(RP + AP) % PP.length];
-         if (fP !== sP) return sP > fP
-       }
-       return !1
-     }
-     var bf = class {
-         match(PP) {
- ... (232 more removed lines; see GitHub link above)
+       for (var ht in tt._modifiersHeldThroughBlur = {}, Qt) tt._keyStates[ht] && (tt._modifiersHeldThroughBlur[ht] = !0);
+       pt && pt.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (tt) {
+           return !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1238-L1252` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L190-L193) · [Before (L1238-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1238-L1252)

```diff
-       };
-     const ls = "$message",
-       ws = "$timestamp",
-       Is = new Set([ls, ws]),
-       gs = {
-         enabled: !0,
-         max_bytes: 32768
-       };
- 
-     function vs(PP) {
-       var JP;
-       return PP ? {
-         enabled: null !== (JP = PP.enabled) && void 0 !== JP ? JP : gs.enabled,
-         max_bytes: zs(PP.max_bytes, gs.max_bytes)
-       } : Lf({}, gs)
+       }() && (clearTimeout(tt._blurRelease), tt._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var pt in tt._modifiersHeldThroughBlur = {}, tt._keyStates) tt._keyStates[pt] && !/^Mouse\d/.test(pt) && jt(tt, pt)
+       }), 160))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1316-L1330` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L197-L199) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1316-L1330)

```diff
-       if (!WR(PP) || 1 / 0 === PP || -1 / 0 === PP) return JP;
-       const RP = Math.floor(PP);
-       return 0 > RP ? JP : RP
-     }
-     const ps = PP => {
-       if ("string" != typeof PP) return PP;
-       try {
-         return JSON.parse(PP)
-       } catch (fP) {
-         return PP
-       }
-     };
- 
-     function xs(PP) {
-       return "string" == typeof PP || PP
+       var ht = tt._modifiersHeldThroughBlur;
+       if (ht && pt.isTrusted && document.hasFocus())
+         for (var Lt in ht) delete ht[Lt], tt._keyStates[Lt] && Lt !== pt.code && (Yt(pt, Lt) || jt(tt, Lt))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1334` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L203) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1334)

```diff
-       return "string" == typeof PP ? PP : void 0
+       return 1 === tt ? 4 : 2 === tt ? 2 : 1 << tt
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1372-L1393` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L206-L212) · [Before (L1372-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1372-L1393)

```diff
-     function Ws() {
-       return Ws = BR((function*(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           RP = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const JP = (new TextEncoder).encode(PP),
-             RP = new globalThis.CompressionStream("gzip"),
-             fP = RP.writable.getWriter(),
-             sP = fP.write(JP).then((() => fP.close())).catch((AP = BR((function*(PP) {
-               try {
-                 yield fP.abort(PP)
-               } catch (PP) {}
-               throw PP
-             })), function(PP) {
-               return AP.apply(this, arguments)
-             })),
- ... (6 more removed lines; see GitHub link above)
+     function Ct(tt, pt, ht, Lt) {
+       var Rt = pt.isTrusted && "number" === typeof pt.buttons,
+         At = tt._maskedPresses || (tt._maskedPresses = {});
+       if (Lt && (At["Mouse" + (ht + 1)] = Rt && 0 !== (pt.buttons & Mt(ht))), Rt && (-1 === ht && 0 !== pt.buttons && (tt._wheelButtonsReported = !0), -1 !== ht || tt._wheelButtonsReported))
+         for (var bt = 0; bt < 5; bt++) {
+           var Ut = "Mouse" + (bt + 1);
+           bt === ht || !At[Ut] || !tt._keyStates[Ut] || pt.buttons & Mt(bt) || (At[Ut] = !1, jt(tt, Ut))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1400-L1412` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L217-L227) · [Before (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1400-L1412)

```diff
-       if (null == PP) return {};
-       var RP, AP, fP = function(PP, JP) {
-         if (null == PP) return {};
-         var RP = {};
-         for (var AP in PP)
-           if ({}.hasOwnProperty.call(PP, AP)) {
-             if (JP.includes(AP)) continue;
-             RP[AP] = PP[AP]
-           } return RP
-       }(PP, JP);
-       if (Object.getOwnPropertySymbols) {
-         var sP = Object.getOwnPropertySymbols(PP);
-         for (AP = 0; sP.length > AP; AP++) JP.includes(RP = sP[AP]) || {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
+       const ht = {
+           code: pt,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         Lt = Rt;
+       Rt = ht;
+       try {
+         lt(pt, !1, tt, ht)
+       } finally {
+         Rt = Lt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1442-L1445` → after: `L231-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L231-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L231-L247) · [Before (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1442-L1445)

```diff
-     function AS(PP) {
-       return function(PP) {
-         return ks.test(PP)
-       }(PP) || Cs.test(PP) || Ms.test(PP)
+     function lt(tt, pt, ht, Lt) {
+       var Rt = ht._keyBindmap[tt];
+       Rt && (Xt(ht._keyStates[tt], pt) && (ht._keyStates[tt] = pt, Rt.forEach((tt => {
+         (!ht.filterEvents || ht.filterEvents(Lt, tt)) && function(tt, pt, ht, Lt) {
+           var Rt = pt ? ht.pressCount : ht.releaseCount;
+           Rt[tt] = (Rt[tt] || 0) + 1;
+           var At = ht._bindPressCount[tt] || 0;
+           (At += pt ? 1 : -1) < 0 && (At = 0);
+           ht._bindPressCount[tt] = At;
+           var bt = ht.state[tt];
+           if (Xt(bt, At)) {
+             ht.state[tt] = At > 0;
+             var Ut = pt ? ht.down : ht.up;
+             ht.disabled || Ut.emit(tt, Lt)
+           }
+         }(tt, pt, ht, Lt)
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1448-L1449` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L250-L251) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1448-L1449)

```diff
-     function fS(PP) {
-       return PP.split("&", 129).length > 128
+     function Xt(tt, pt) {
+       return tt ? !pt : pt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1451-L1458` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L253-L261) · [Before (L1451-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1451-L1458)

```diff
- 
-     function sS(PP, JP, RP) {
-       return AS(PP) || JP.includes(";") && function(PP) {
-         return PP.split(";").some((PP => AS(PP.split("=", 1)[0])))
-       }(JP) ? Os : ds.test(JP) ? RP ? gS(JP, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Os : JP
+   },
+   43322: (tt, pt, ht) => {
+     function Lt(tt, pt, ht, Lt, Rt) {
+       var At = {};
+       return Object.keys(Lt).forEach((function(tt) {
+         At[tt] = Lt[tt]
+       })), At.enumerable = !!At.enumerable, At.configurable = !!At.configurable, ("value" in At || At.initializer) && (At.writable = !0), At = ht.slice().reverse().reduce((function(ht, Lt) {
+         return Lt(tt, pt, ht) || ht
+       }), At), Rt && void 0 !== At.initializer && (At.value = At.initializer ? At.initializer.call(Rt) : void 0, At.initializer = void 0), void 0 === At.initializer && (Object.defineProperty(tt, pt, At), At = null), At
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1460-L2436` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L263-L267) · [Before (L1460-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L1460-L2436)

```diff
- 
-     function SS(PP, JP) {
-       const RP = new URLSearchParams;
-       let AP = !1,
-         fP = !1;
-       for (const [sP, SP] of new URLSearchParams(PP)) {
-         const PP = jS(sP),
-           GP = jS(SP);
-         AP || (AP = PP !== sP || GP !== SP);
-         const lP = sS(PP, GP, JP);
-         AP || (AP = lP !== GP), fP = AS(PP) || lP !== GP, RP.append(PP, lP)
-       }
-       return {
-         changed: AP,
-         lastFieldSensitive: fP,
-         serialized: RP.toString()
- ... (961 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       b: () => Lt
+     })
+   },
+   43320: (tt, pt, ht) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2438-L2444` → after: `L269-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L269-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L269-L273) · [Before (L2438-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L2438-L2444)

```diff
-       const {
-         capture: fP = !1,
-         passive: sP = !0
-       } = null != AP ? AP : {};
-       null == PP || PP.addEventListener(JP, RP, {
-         capture: fP,
-         passive: sP
+       ht && Object.defineProperty(tt, pt, {
+         enumerable: ht.enumerable,
+         configurable: ht.configurable,
+         writable: ht.writable,
+         value: ht.initializer ? ht.initializer.call(Lt) : void 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L2447-L12783` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/319.js#L276-L278) · [Before (L2447-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/319.js#L2447-L12783)

```diff
- 
-     function uS(PP) {
-       return "ph_toolbar_internal" === PP.name
-     }
-     const PG = PP => {
-       if (uJ) {
-         try {
-           const JP = PP + "=",
-             RP = uJ.cookie.split(";").filter((PP => PP.length));
-           for (let PP = 0; RP.length > PP; PP++) {
-             let AP = RP[PP];
-             for (;
-               " " == AP.charAt(0);) AP = AP.substring(1, AP.length);
-             if (0 === AP.indexOf(JP)) return decodeURIComponent(AP.substring(JP.length, AP.length))
-           }
-         } catch (PP) {}
- ... (10321 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       c: () => Lt
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L91) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/320.js#L4)

```diff
-   44360: (PP, JP, RP) => {
+   45667: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ot,
+       c: () => et,
+       g: () => mt
+     });
+     var Lt = ht(43344),
+       Rt = ht(2395),
+       At = ht(1518),
+       bt = ht(45445),
+       Ut = ht(45451),
+       Gt = ht(45463);
+     const et = new Lt.e;
+     let kt = {};
+ 
+     function mt(tt) {
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/320.js#L93) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/320.js#L6)

```diff
-       playDocsSound: () => lP
+       packetTapSource: () => Tt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L29` → after: `L95-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L95-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/320.js#L95-L148) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L29)

```diff
-     var AP = RP(6921),
-       fP = RP(40004),
-       sP = RP(1453),
-       SP = RP(40009);
-     const GP = new Map;
- 
-     function lP(PP, JP, RP, lP, wP) {
-       let IP, gP = 0;
-       if (JP) IP = new AP.Howl({
-         src: [`${sP.clientSideServerUrls.staticUrl}/sounds/music/${PP}.mp3`],
-         html5: !0,
-         volume: RP
-       });
-       else {
-         const JP = (0, fP.w)(PP);
-         gP = JP.ms / 1e3, IP = GP.get(PP), IP || (IP = new AP.Howl({
- ... (6 more removed lines; see GitHub link above)
+     var Lt = ht(2419),
+       Rt = ht(45426),
+       At = ht(7131),
+       bt = ht(45667),
+       Ut = ht(40094),
+       Gt = ht(22),
+       et = ht(7139);
+ 
+     function kt(tt) {
+       const pt = tt.host(),
+         ht = [],
+         Lt = [NaN, NaN, NaN];
+       let At = Number.MAX_SAFE_INTEGER,
+         bt = !1;
+       if (null !== pt && void 0 !== pt && pt.isCoreRunning)
+         if (pt.api.readPosition(pt.api.localId, Lt)) {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L31-L48` → after: `L150-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L150-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/320.js#L150-L234) · [Before (L31-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/320.js#L31-L48)

```diff
-         const PP = IP.duration();
-         return JP || PP > 0 ? PP : gP
-       };
-       let yP = !1;
-       const zP = PP => {
-           yP || (yP = !0, IP.off("play", pP, jP), IP.off("end", xP, jP), IP.off("loaderror", HP), IP.off("playerror", LP, jP), JP && IP.unload(), wP.onEnd(PP))
-         },
-         pP = () => {
-           wP.onPlay(vP())
-         },
-         xP = () => {
-           zP(!1)
-         },
-         LP = (JP, RP) => {
-           console.error(`Could not play docs sound ${PP}`, RP), zP(!0)
-         },
- ... (2 more removed lines; see GitHub link above)
+           const tt = (0, Ut.k)();
+           return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
+         },
+         ht = [0, 0, 0];
+       return {
+         loadState: () => {
+           const ht = kt({
+               host: Ut.k,
+               ...tt
+             }),
+             Lt = pt(),
+             [At, bt, Gt] = ht.playerPosition;
+           let et = 0;
+           if (Lt && Number.isFinite(At) && Number.isFinite(bt) && Number.isFinite(Gt))
+             for (const [tt, pt, Ut] of mt) Lt.chunks.isLoaded(At + tt * Rt.L, bt + pt * Rt.L, Gt + Ut * Rt.L) || et++;
+           else et = 1;
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L50-L71` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/320.js#L236-L249) · [Before (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/320.js#L50-L71)

```diff
-       return IP.on("play", pP, jP), IP.once("end", xP, jP), IP.once("loaderror", HP), IP.once("playerror", LP, jP), {
-         pause: () => {
-           IP.pause(jP)
-         },
-         resume: () => {
-           IP.play(jP)
-         },
-         seek: PP => {
-           const JP = vP(),
-             RP = Math.max(PP, 0);
-           IP.seek(JP > 0 ? Math.min(RP, JP) : RP, jP)
-         },
-         YH: () => {
-           const PP = IP.seek(jP);
-           return "number" === typeof PP ? Math.max(0, PP) : 0
-         },
- ... (6 more removed lines; see GitHub link above)
+         for (const Lt of tt.NA) {
+           let tt = this.members.get(Lt.wA);
+           if (tt || (tt = {
+               name: null,
+               settings: {}
+             }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
+             const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
+             Object.assign(tt.settings, ht);
+             for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
+             pt.settingChanges.push({
+               playerId: Lt.wA,
+               settings: ht
+             })
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L7)

```diff
-   44764: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => pP,
-       g: () => HP
+   44129: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Hp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L614` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L29) · [Before (L9-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L614)

```diff
-     var AP = RP(44547),
-       fP = RP(44553),
-       sP = RP(44662),
-       SP = RP(40997),
-       GP = RP(40968),
-       lP = RP(44769),
-       wP = RP(42702),
-       IP = RP(41014),
-       gP = RP(44430),
-       jP = RP(42036),
-       vP = RP(41681),
-       yP = RP(44512),
-       zP = RP(44574);
-     let pP = (() => {
-       var PP;
-       let JP, RP, IP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP = lP.e,
- ... (590 more removed lines; see GitHub link above)
+     let Lt = function(tt) {
+       return tt[tt.Info = 0] = "Info", tt[tt.Own = 1] = "Own", tt[tt.Present = 2] = "Present", tt[tt.Urgent = 3] = "Urgent", tt
+     }({});
+     const Rt = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
+       At = 2.5,
+       bt = 1500,
+       Ut = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var Gt = ht(64),
+       et = ht(3981),
+       kt = ht(43968),
+       mt = ht(43974),
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L617-L630` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L32-L36) · [Before (L617-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L617-L630)

```diff
-       const RP = PP.type,
-         AP = pP.GetConstructorFromName(RP, PP.name, JP, PP.interaxial_distance, PP.isStereoscopicSideBySide),
-         fP = zP.d.Parse(AP, PP, JP);
-       if (void 0 !== PP.parentId && (fP._waitingParentId = PP.parentId), void 0 !== PP.parentInstanceIndex && (fP._waitingParentInstanceIndex = PP.parentInstanceIndex), fP.inputs && (fP.inputs.parse(PP), fP._setupInputs()), PP.upVector && (fP.upVector = GP.s.FromArray(PP.upVector … [truncated]
-         const JP = PP.interaxial_distance ? {
-           interaxialDistance: PP.interaxial_distance
-         } : {};
-         fP.setCameraRigMode(PP.cameraRigMode, JP)
-       }
-       if (PP.animations) {
-         for (let JP = 0; JP < PP.animations.length; JP++) {
-           const RP = PP.animations[JP],
-             AP = (0, IP.c)("BABYLON.Animation");
-           AP && fP.animations.push(AP.Parse(RP))
+       (0, Gt.useLayoutEffect)((() => {
+         if (!pt) return;
+         const ht = document.documentElement.classList;
+         return ht.add(tt), () => {
+           ht.remove(tt)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L632-L634` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L38) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L632-L634)

```diff
-         lP.e.ParseAnimationRanges(fP, PP, JP)
-       }
-       return PP.autoAnimate && JP.beginAnimation(fP, PP.autoAnimateFrom, PP.autoAnimateTo, PP.autoAnimateLoop, PP.autoAnimateSpeed || 1), void 0 !== PP.isEnabled && fP.lD(PP.isEnabled), fP
+       }), [tt, pt])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L636` → after: `L40-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L40-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L40-L51) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L636)

```diff
-     let LP = !1;
+     var ot = ht(40803),
+       It = ht(26),
+       Qt = ht(39),
+       Yt = ht(43669);
+     const Bt = 180,
+       Dt = {
+         big: null,
+         lastBigAt: -1 / 0,
+         plate: null,
+         plateShownAt: 0,
+         waiting: []
+       };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L638-L854` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L53-L55) · [Before (L638-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L638-L854)

```diff
-     function HP() {
-       LP || (LP = !0, pP.Parse = xP)
-     }
-   },
-   44779: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP
-     });
-     var AP = RP(40968);
-     class fP {
-       constructor(PP, JP, RP) {
-         this._cameraPosition = JP, this._behavior = RP, this.activeInput = !1, this.speed = 1, this.oPP = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const PP = this._scene.Ky().getDeltaTime(),
-           JP = this._getEffectiveDeltaMs(PP);
- ... (201 more removed lines; see GitHub link above)
+     function Mt(tt, pt, ht) {
+       const [, , ...Lt] = tt;
+       return [pt, ht, ...Lt]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1070-L1071` → after: `L58-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L58-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L58-L78) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1070-L1071)

```diff
-     function xP() {
-       pP || (pP = !0, wP.e.AddNodeConstructor("TargetCamera", ((PP, JP) => () => new zP(PP, SP.s.Zero(), JP))))
+     function Ct(tt, pt, ht) {
+       const Lt = JSON.stringify(pt.wire[1]),
+         Rt = tt.waiting.filter((tt => JSON.stringify(tt.wire[1]) !== Lt)),
+         At = pt.wire[5],
+         bt = Rt.findIndex((tt => tt.wire[5] < At)),
+         Ut = -1 === bt ? [...Rt, pt] : [...Rt.slice(0, bt), pt, ...Rt.slice(bt)];
+       if (Ut.length > 4) {
+         const tt = Ut[Ut.length - 1].wire[5];
+         Ut.splice(Ut.findIndex((pt => pt.wire[5] === tt)), 1)
+       }
+       const {
+         plate: Gt
+       } = tt, et = null !== Gt && Gt.until > ht ? {
+         ...Gt,
+         until: Math.max(ht, Math.min(Gt.until, tt.plateShownAt + 1800))
+       } : Gt;
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1081-L1096` → after: `L81-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L81-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L81-L102) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1081-L1096)

```diff
-     function sP() {
-       fP || (fP = !0, AP.d.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, AP.d.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, AP.d.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, AP.d.prototype.getAspectRatio = function(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const RP = PP.viewport;
-         return this.getRenderWidth(JP) * RP.width / (this.getRenderHeight(JP) * RP.height)
-       }, AP.d.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, AP.d.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function jt(tt, pt) {
+       let ht = tt;
+       if (ht.big && pt >= ht.big.until + Bt && (ht = {
+           ...ht,
+           big: null
+         }), ht.plate && pt < ht.plate.until + Bt) return ht;
+       const Lt = ht.waiting.filter((tt => pt - tt.at < 8e3));
+       if (0 === Lt.length) return null === ht.plate && 0 === ht.waiting.length ? ht : {
+         ...ht,
+         plate: null,
+         waiting: []
+       };
+       const [Rt, ...At] = Lt, bt = At.length > 0 ? Math.min(Rt.wire[3], 1800) : Rt.wire[3];
+       return {
+         ...ht,
+         plate: {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1098-L1121` → after: `L104-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L104-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L104-L114) · [Before (L1098-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1098-L1121)

```diff
-   },
-   44588: (PP, JP, RP) => {
-     var AP = RP(44448),
-       fP = RP(44591);
-     let sP = !1;
-     sP || (sP = !0, (0, fP.v)(), AP.d.prototype._loadFileAsync = async function(PP, JP, RP) {
-       return await new Promise(((AP, fP) => {
-         this._loadFile(PP, (PP => {
-           AP(PP)
-         }), void 0, JP, RP, ((PP, JP) => {
-           fP(JP)
-         }))
-       }))
-     })
-   },
-   44585: (PP, JP, RP) => {
- ... (8 more removed lines; see GitHub link above)
+     const lt = "fortsRoundChanged",
+       Xt = "fortsSelfChanged",
+       st = "fortsToastChanged",
+       dt = "fortsMarkersChanged",
+       Wt = "fortsRoundEndChanged",
+       ut = "fortsFrozenByChanged",
+       Pt = "fortsItemChanged",
+       gt = "fortsBoardChanged",
+       Ft = "fortsIntroChanged",
+       nt = ["", !1, 0, 0, []],
+       vt = "snowballFortsHintsSeen";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1124-L1144` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L117-L118) · [Before (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1124-L1144)

```diff
-       fP || (fP = !0, AP.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, AP.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, AP.d.prototype.createRenderPassId = function(PP) {
-         const JP = ++AP.d._RenderPassIdCounter;
-         return this._renderPassNames[JP] = PP ?? "NONAME", JP
-       }, AP.d.prototype.releaseRenderPassId = function(PP) {
-         this._renderPassNames[PP] = void 0;
-         for (let JP = 0; JP < this.scenes.length; ++JP) {
-           const RP = this.scenes[JP];
-           for (let JP = 0; JP < RP.meshes.length; ++JP) {
-             const AP = RP.meshes[JP];
-             if (AP._releaseRenderPassId(PP), AP.wW)
-               for (let JP = 0; JP < AP.wW.length; ++JP) {
-                 AP.wW[JP]._removeDrawWrapper(PP)
- ... (5 more removed lines; see GitHub link above)
+       var tt;
+       return null !== (tt = Qt.g.getItem(vt)) && void 0 !== tt ? tt : []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1160-L1173` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L121-L124) · [Before (L1160-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1160-L1173)

```diff
-     function sP() {
-       fP || (fP = !0, AP.ThinEngine.prototype.setAlphaMode = function(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[RP] === PP) {
-           if (!JP) {
-             const JP = 0 === PP;
-             this.depthCullingState.depthMask !== JP && (this.depthCullingState.depthMask = JP)
-           }
-           return
-         }
-         const AP = 0 === PP;
-         this._alphaState.setAlphaBlend(!AP, RP), this._alphaState.setAlphaMode(PP, RP), JP || (this.depthCullingState.depthMask = AP), this._alphaMode[RP] = PP
-       })
+     function yt(tt) {
+       var pt;
+       const ht = tt[1][0];
+       return null !== (pt = Rt.find((tt => tt === ht))) && void 0 !== pt ? pt : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1175-L1195` → after: `L126-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L126-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L126-L251) · [Before (L1175-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1175-L1195)

```diff
-   },
-   44529: (PP, JP, RP) => {
-     var AP = RP(44389),
-       fP = RP(42702),
-       sP = RP(44395),
-       SP = RP(44533),
-       GP = RP(44489);
-     class lP extends SP.b {
-       setDepthStencilTexture(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(PP, JP), !PP) return;
-         const RP = this._engine,
-           AP = this._context,
-           fP = PP._hardwareTexture;
-         if (fP && PP._autoMSAAManagement && this._MSAAFramebuffer) {
-           const JP = RP._currentFramebuffer;
- ... (5 more removed lines; see GitHub link above)
+     class Nt {
+       constructor() {
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0
+         }, this.toasts = Dt, this.intro = {
+           map: "",
+           isNew: !1,
+           modifier: "",
+ ... (110 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1197-L1199` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L253-L254) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1197-L1199)

```diff
-       _cloneRenderTargetWrapper() {
-         let PP;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (PP = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), PP.texture.isReady = !0) : PP = super._cloneRenderTargetWrapper(), PP
+       dispose() {
+         window.clearTimeout(this.toastTimer)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1201-L1202` → after: `L256-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L256-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L256-L273) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1201-L1202)

```diff
-       _swapRenderTargetWrapper(PP) {
-         super._swapRenderTargetWrapper(PP), PP._framebuffer = this._framebuffer, PP._depthStencilBuffer = this._depthStencilBuffer, PP._MSAAFramebuffer = this._MSAAFramebuffer, PP._colorTextureArray = this._colorTextureArray, PP._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       setToasts(tt) {
+         var pt;
+         window.clearTimeout(this.toastTimer);
+         const {
+           plate: ht
+         } = tt;
+         ht && ht.key !== (null === (pt = this.toasts.plate) || void 0 === pt ? void 0 : pt.key) && function(tt) {
+           const pt = yt(tt),
+             ht = Zt();
+           pt && !ht.includes(pt) && Qt.g.setItem(vt, [...ht, pt])
+         }(ht.wire), tt !== this.toasts && (this.toasts = tt, It.m.bm(st, this.toasts, !0));
+         const Lt = function(tt) {
+           const pt = [tt.big, tt.plate].filter((tt => null !== tt)).map((tt => tt.until + Bt));
+           return pt.length > 0 ? Math.min(...pt) : null
+         }(tt);
+         null !== Lt && (this.toastTimer = window.setTimeout((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1204-L1215` → after: `L275-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L275-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L275-L297) · [Before (L1204-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1204-L1215)

```diff
-       createDepthStencilTexture() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           sP = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const PP = this._engine,
-             JP = PP._currentFramebuffer,
-             RP = this._context;
-           PP._bindUnboundFramebuffer(this._framebuffer), RP.framebufferRenderbuffer(RP.FRAMEBUFFER, RP.DEPTH_STENCIL_ATTACHMENT, RP.RENDERBUFFER, null), RP.framebufferRenderbuffer(RP.FRAMEBUFFER, RP.DEPTH_ATTACHMENT, RP.RENDERBUFFER, null), RP.framebufferRenderbuffer(RP.FRAMEBUFF … [truncated]
+     }
+     const wt = {
+         Ice: "snowballFortsHud:teamIce",
+         Snow: "snowballFortsHud:teamSnow"
+       },
+       xt = {
+         jingle: "snowballFortsHud:itemJingle",
+         reindeer: "snowballFortsHud:itemReindeer",
+         mistletoe: "snowballFortsHud:itemMistletoe",
+         scatter: "snowballFortsHud:itemScatter"
+       },
+       Ht = {
+         elfSpeed: {
+           name: "snowballFortsHud:modifierElfSpeed",
+           detail: "snowballFortsHud:modifierElfSpeedDetail"
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1217-L1306` → after: `L299-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L299-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L299-L367) · [Before (L1217-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1217-L1306)

```diff
-         return super.createDepthStencilTexture(PP, JP, RP, AP, fP, sP)
-       }
-       shareDepth(PP) {
-         super.shareDepth(PP);
-         const JP = this._context,
-           RP = this._depthStencilBuffer,
-           AP = PP._MSAAFramebuffer || PP._framebuffer,
-           fP = this._engine;
-         PP._depthStencilBuffer && PP._depthStencilBuffer !== RP && JP.deleteRenderbuffer(PP._depthStencilBuffer), PP._depthStencilBuffer = RP;
-         const sP = PP._generateStencilBuffer ? JP.DEPTH_STENCIL_ATTACHMENT : JP.DEPTH_ATTACHMENT;
-         fP._bindUnboundFramebuffer(AP), JP.framebufferRenderbuffer(JP.FRAMEBUFFER, sP, JP.RENDERBUFFER, RP), fP._bindUnboundFramebuffer(null)
-       }
-       _bindTextureRenderTarget(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           RP = arguments.length > 2 ? arguments[2] : void 0,
-           AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
- ... (74 more removed lines; see GitHub link above)
+       },
+       Vt = {
+         snowdrift: {
+           title: "snowballFortsHud:momentSnowdrift",
+           detail: "snowballFortsHud:momentSnowdriftDetail"
+         },
+         crumble: {
+           title: "snowballFortsHud:momentCrumble",
+           detail: "snowballFortsHud:momentCrumbleDetail"
+         },
+         avalanche: {
+           title: "snowballFortsHud:momentAvalanche",
+           detail: "snowballFortsHud:momentAvalancheDetail"
+         },
+         sleighRun: {
+           title: "snowballFortsHud:momentSleighRun",
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1308-L1322` → after: `L369-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L369-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L369-L398) · [Before (L1308-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1308-L1322)

```diff
-       } else this.updateRenderTargetTextureSampleCount(RP, lP);
-       return RP
-     }, sP.ThinEngine.prototype._createDepthStencilTexture = function(PP, JP, RP) {
-       const sP = this._gl,
-         SP = PP.layers || 0,
-         lP = PP.depth || 0;
-       let wP = sP.TEXTURE_2D;
-       0 !== SP ? wP = sP.TEXTURE_2D_ARRAY : 0 !== lP && (wP = sP.TEXTURE_3D);
-       const IP = new AP.d(this, 12);
-       if (IP.label = JP.label, !this._caps.depthTextureExtension) return fP.e.Error("Depth texture is not supported by your browser or hardware."), IP;
-       const gP = {
-         bilinearFiltering: !1,
-         comparisonFunction: 0,
-         generateStencil: !1,
-         ...JP
+       },
+       ct = {
+         throw: ["snowballFortsHud:toastThrow", ""],
+         blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
+         suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
+         buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
+         hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
+         cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
+         buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
+         friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
+         warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
+         fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
+         lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
+         mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
+         teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
+         warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1324-L1387` → after: `L400-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L400-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L400-L432) · [Before (L1324-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1324-L1387)

```diff
-       if (this._bindTextureDirectly(wP, IP, !0), this._setupDepthStencilTexture(IP, PP, 0 !== gP.comparisonFunction && gP.bilinearFiltering, gP.comparisonFunction, gP.samples), void 0 !== gP.depthTextureFormat) {
-         if (15 !== gP.depthTextureFormat && 16 !== gP.depthTextureFormat && 17 !== gP.depthTextureFormat && 13 !== gP.depthTextureFormat && 14 !== gP.depthTextureFormat && 18 !== gP.depthTextureFormat) return fP.e.Error(`Depth texture ${gP.depthTextureFormat} format is not suppor … [truncated]
-         IP.format = gP.depthTextureFormat
-       } else IP.format = gP.generateStencil ? 13 : 16;
-       const jP = (0, GP.b)(IP.format),
-         vP = this._getWebGLTextureTypeFromDepthTextureFormat(IP.format),
-         yP = jP ? sP.DEPTH_STENCIL : sP.DEPTH_COMPONENT,
-         zP = this._getInternalFormatFromDepthTextureFormat(IP.format, !0, jP);
-       return IP.is2DArray ? sP.texImage3D(wP, 0, zP, IP.width, IP.height, SP, 0, yP, vP, null) : IP.is3D ? sP.texImage3D(wP, 0, zP, IP.width, IP.height, lP, 0, yP, vP, null) : sP.texImage2D(wP, 0, zP, IP.width, IP.height, 0, yP, vP, null), this._bindTextureDirectly(wP, null), thi … [truncated]
-     }, sP.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(PP, JP) {
-       if (this.Zz < 2 || !PP) return 1;
-       if (PP.samples === JP) return JP;
-       const RP = this._gl;
-       JP = Math.min(JP, this.getCaps().maxMSAASamples), PP._depthStencilBuffer && (RP.deleteRenderbuffer(PP._depthStencilBuffer), PP._depthStencilBuffer = null), PP._MSAAFramebuffer && (RP.deleteFramebuffer(PP._MSAAFramebuffer), PP._MSAAFramebuffer = null);
-       const AP = PP.texture?._hardwareTexture;
-       if (AP?.releaseMSAARenderBuffers(), PP.texture && JP > 1 && "function" === typeof RP.renderbufferStorageMultisample) {
- ... (48 more removed lines; see GitHub link above)
+ 
+     function St(tt) {
+       return tt.length > 12 ? `${tt.slice(0,12)}\u2026` : tt
+     }
+     var Jt = ht(1504);
+ 
+     function tp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsx)("svg", {
+         className: pt,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, Jt.jsx)("g", {
+           stroke: "currentColor",
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1389-L1405` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L434) · [Before (L1389-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1389-L1405)

```diff
-     }();
-     var SP = RP(44389),
-       GP = RP(42702),
-       lP = RP(44483);
-     let wP = !1;
-     ! function() {
-       function PP(PP, JP, RP, AP) {
-         let fP, sP = 1;
-         1 === AP ? fP = new Float32Array(JP * RP * 4) : 2 === AP ? (fP = new Uint16Array(JP * RP * 4), sP = 15360) : fP = 7 === AP ? new Uint32Array(JP * RP * 4) : new Uint8Array(JP * RP * 4);
-         for (let SP = 0; SP < JP; SP++)
-           for (let AP = 0; AP < RP; AP++) {
-             const RP = 3 * (AP * JP + SP),
-               GP = 4 * (AP * JP + SP);
-             fP[GP + 0] = PP[RP + 0], fP[GP + 1] = PP[RP + 1], fP[GP + 2] = PP[RP + 2], fP[GP + 3] = sP
-           }
-         return fP
- ... (1 more removed lines; see GitHub link above)
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1407-L1418` → after: `L436-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L436-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L436-L481) · [Before (L1407-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1407-L1418)

```diff
-       function JP(PP) {
-         return function(JP, RP, AP, fP, sP, GP, lP, wP) {
-           let IP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const jP = PP ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             vP = PP ? 10 : 11,
-             yP = new SP.d(this, vP);
-           yP.baseWidth = RP, yP.baseHeight = AP, yP.baseDepth = fP, yP.width = RP, yP.height = AP, yP.depth = fP, yP.format = sP, yP.type = gP, yP.generateMipMaps = GP, yP.samplingMode = wP, PP ? yP.is3D = !0 : yP.is2DArray = !0, this._doNotHandleContextLost || (yP._bufferView =  … [truncated]
-           const zP = this._getSamplingParameters(wP, GP);
-           return this._gl.texParameteri(jP, this._gl.TEXTURE_MAG_FILTER, zP.mag), this._gl.texParameteri(jP, this._gl.TEXTURE_MIN_FILTER, zP.min), GP && this._gl.generateMipmap(jP), this._bindTextureDirectly(jP, null), this._internalTexturesCache.push(yP), yP
-         }
-       }
+     function pp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsxs)("svg", {
+         className: pt,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, Jt.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+         }), (0, Jt.jsx)("circle", {
+           cx: "12",
+           cy: "8.5",
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1420-L1465` → after: `L483-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L483-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L483-L545) · [Before (L1420-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1420-L1465)

```diff
-       function RP(PP) {
-         return function(JP, RP, AP, fP) {
-           let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const GP = PP ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             lP = this._getWebGLTextureType(SP),
-             wP = this._getInternalFormat(AP),
-             IP = this._getRGBABufferInternalSizedFormat(SP, AP);
-           this._bindTextureDirectly(GP, JP, !0), this._unpackFlipY(void 0 === fP || !!fP), this._doNotHandleContextLost || (JP._bufferView = RP, JP.format = AP, JP.invertY = fP, JP._compression = sP), JP.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), sP && … [truncated]
-         }
-       }
-       wP || (wP = !0, fP.ThinEngine.prototype.updateRawTexture = function(PP, JP, RP, AP) {
-         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!PP) return;
- ... (30 more removed lines; see GitHub link above)
+     function hp(tt) {
+       let {
+         className: pt
+       } = tt;
+       return (0, Jt.jsxs)("svg", {
+         className: pt,
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: [(0, Jt.jsx)("rect", {
+           x: "3",
+           y: "9",
+           width: "18",
+           height: "13",
+           fill: "#d7263d"
+         }), (0, Jt.jsx)("rect", {
+           x: "2",
+ ... (47 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1467-L1512` → after: `L547-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L547-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L547-L580) · [Before (L1467-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1467-L1512)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, jP, !0), PP && fP && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const xP = this._getSamplingParameters(wP, fP);
-         return gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_MAG_FILTER, xP.mag), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_MIN_FILTER, xP.min), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_WRAP_S, gP.CLAMP_TO_EDGE), gP.texParameteri(gP.TEXTURE_CUBE_MAP, gP.TEXTURE_ … [truncated]
-       }, fP.ThinEngine.prototype.updateRawCubeTexture = function(JP, RP, AP, fP, sP) {
-         let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         JP._bufferViewArray = RP, JP.format = AP, JP.type = fP, JP.invertY = sP, JP._compression = SP;
-         const wP = this._gl,
-           IP = this._getWebGLTextureType(fP);
-         let gP = this._getInternalFormat(AP);
-         const jP = this._getRGBABufferInternalSizedFormat(fP);
-         let vP = !1;
-         gP === wP.RGB && (gP = wP.RGBA, vP = !0), this._bindTextureDirectly(wP.TEXTURE_CUBE_MAP, JP, !0), this._unpackFlipY(void 0 === sP || !!sP), JP.width % 4 !== 0 && wP.pixelStorei(wP.UNPACK_ALIGNMENT, 1);
-         for (let lP = 0; lP < 6; lP++) {
-           let AP = RP[lP];
-           SP ? wP.compressedTexImage2D(wP.TEXTURE_CUBE_MAP_POSITIVE_X + lP, GP, this.getCaps().s3tc[SP], JP.width, JP.height, 0, AP) : (vP && (AP = PP(AP, JP.width, JP.height, fP)), wP.texImage2D(wP.TEXTURE_CUBE_MAP_POSITIVE_X + lP, GP, jP, JP.width, JP.height, 0, gP, IP, AP))
- ... (30 more removed lines; see GitHub link above)
+       },
+       bp = (0, Gt.memo)((function(tt) {
+         let {
+           store: pt
+         } = tt;
+         const {
+           t: ht
+         } = (0, ft.A)(), Lt = (0, it.i)(Wt, pt.roundEnd), Rt = Math.max(0, Math.ceil((0, ot.i)(Lt.closesAt))), At = "roundEnd" === Lt.wire[0];
+         if (qt("FortsStateRoundOver", At), !At) return null;
+         const [, bt, Ut, Gt, et, kt, , mt, Tt, rt] = Lt.wire;
+         return (0, Jt.jsxs)("div", {
+           className: Ot()("FortsRoundEnd", `Result-${bt}`, Ut && `Winner-${Ut}`),
+           children: [(0, Jt.jsx)("div", {
+             className: "FortsRibbonWrap",
+             children: (0, Jt.jsx)("div", {
+               className: "FortsRibbon",
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1514-L1564` → after: `L582-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L582-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L582-L674) · [Before (L1514-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1514-L1564)

```diff
-               }
-               this._bindTextureDirectly(vP.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(yP, SP, fP, sP, jP);
-             yP.isReady = !0, RP?.removePendingData(yP), yP.onLoadedObservable.notifyObservers(yP), yP.onLoadedObservable.clear(), wP && wP()
-           };
-         return this._loadFile(JP, (PP => {
-           pP(PP).catch((PP => {
-             zP(void 0, PP)
-           }))
-         }), void 0, RP?.offlineProvider, !0, zP), yP
-       }, fP.ThinEngine.prototype.createRawTexture2DArray = JP(!1), fP.ThinEngine.prototype.createRawTexture3D = JP(!0), fP.ThinEngine.prototype.updateRawTexture2DArray = RP(!1), fP.ThinEngine.prototype.updateRawTexture3D = RP(!0))
-     }();
-     var IP = RP(44422);
-     let gP = !1;
-     gP || (gP = !0, fP.ThinEngine.prototype._readTexturePixelsSync = function(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
- ... (35 more removed lines; see GitHub link above)
+               }), (0, Jt.jsx)("b", {
+                 style: {
+                   left: Gt / et * 100 + "%"
+                 }
+               })]
+             }), (0, Jt.jsx)(pp, {
+               className: "FortsRoundEndCrest Snow"
+             })]
+           }), (0, Jt.jsx)("div", {
+             className: "FortsRoundEndYou",
+             children: ht("snowballFortsHud:youStats", {
+               freezes: Tt,
+               thaws: rt
+             })
+           }), kt.length > 0 && (0, Jt.jsx)("div", {
+             className: "FortsAwards",
+ ... (77 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1566-L1709` → after: `L676-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L676-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L676-L747) · [Before (L1566-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1566-L1709)

```diff
-         fP = this._gl;
-       this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, RP, !0), this._setupDepthStencilTexture(RP, PP, AP.bilinearFiltering, AP.comparisonFunction);
-       for (let sP = 0; sP < 6; sP++) AP.generateStencil ? fP.texImage2D(fP.TEXTURE_CUBE_MAP_POSITIVE_X + sP, 0, fP.DEPTH24_STENCIL8, PP, PP, 0, fP.DEPTH_STENCIL, fP.UNSIGNED_INT_24_8, null) : fP.texImage2D(fP.TEXTURE_CUBE_MAP_POSITIVE_X + sP, 0, fP.DEPTH_COMPONENT24, PP, PP, 0, f … [truncated]
-       return this._bindTextureDirectly(fP.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(RP), RP
-     }, fP.ThinEngine.prototype._setCubeMapTextureParams = function(PP, JP, RP) {
-       const AP = this._gl;
-       AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_MAG_FILTER, AP.LINEAR), AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_MIN_FILTER, JP ? AP.LINEAR_MIPMAP_LINEAR : AP.LINEAR), AP.texParameteri(AP.TEXTURE_CUBE_MAP, AP.TEXTURE_WRAP_S, AP.CLAMP_TO_EDGE), AP.texParameteri(AP.T … [truncated]
-     }, fP.ThinEngine.prototype.createCubeTexture = function(PP, JP, RP, AP) {
-       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         SP = arguments.length > 6 ? arguments[6] : void 0,
-         wP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         IP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         gP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-         jP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
-         vP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
- ... (128 more removed lines; see GitHub link above)
+         fill: "Gold"
+       },
+       jingle: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
+               fill: "#ffcc4d",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+ ... (56 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1711-L1712` → after: `L749-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L749-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L749-L796) · [Before (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1711-L1712)

```diff
-       set: function(PP) {
-         this._loadingScreen = PP
+       reindeer: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsxs)("g", {
+               stroke: "#b9773e",
+               strokeWidth: "2.2",
+               strokeLinecap: "round",
+               fill: "none",
+               children: [(0, Jt.jsx)("path", {
+                 d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
+ ... (32 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1714-L1718` → after: `L798-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L798-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L798-L847) · [Before (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1714-L1718)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(nP.d.prototype, "loadingUIText", {
-       set: function(PP) {
-         this.loadingScreen.loadingUIText = PP
+       mistletoe: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 2 L12 8",
+               stroke: "#c8102e",
+               strokeWidth: "2",
+               strokeLinecap: "round"
+             }), (0, Jt.jsx)("path", {
+               d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1720-L1724` → after: `L849-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L849-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L849-L870) · [Before (L1720-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1720-L1724)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(nP.d.prototype, "loadingUIBackgroundColor", {
-       set: function(PP) {
-         this.loadingScreen.loadingUIBackgroundColor = PP
+       warm: {
+         Icon: function(tt) {
+           let {
+             className: pt
+           } = tt;
+           return (0, Jt.jsxs)("svg", {
+             className: pt,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, Jt.jsx)("path", {
+               d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
+               fill: "#ff7a1a",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+               strokeLinejoin: "round"
+             }), (0, Jt.jsx)("path", {
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1726-L1882` → after: `L872-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L872-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L872-L908) · [Before (L1726-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1726-L1882)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), (0, RP(44503).c)();
-     let TP = !1;
-     TP || (TP = !0, nP.d.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, nP.d.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, nP.d.prototype.setDepthFunction = function(PP) {
-       this._depthCullingState.depthFunc = PP
-     }, nP.d.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, nP.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, nP.d.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (141 more removed lines; see GitHub link above)
+       snowflake: {
+         Icon: tp,
+         fill: "Ice"
+       },
+       snowman: {
+         Icon: pp,
+         fill: "Ice"
+       },
+       star: {
+         Icon: Lp,
+         fill: "Pine"
+       },
+       wall: {
+         Icon: function(tt) {
+           let {
+             className: pt
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1885-L1910` → after: `L927-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L927-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L927-L963) · [Before (L1885-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1885-L1910)

```diff
-     class lP {
-       constructor(PP) {
-         this._samples = new Array(PP), this.reset()
-       }
-       add(PP) {
-         let JP;
-         if (this.isSaturated()) {
-           const PP = this._samples[this._pos];
-           JP = PP - this.average, this.average -= JP / (this._sampleCount - 1), this._m2 -= JP * (PP - this.average)
-         } else this._sampleCount++;
-         JP = PP - this.average, this.average += JP / this._sampleCount, this._m2 += JP * (PP - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = PP, this._pos++, this._pos %= this._samples.length
-       }
-       history(PP) {
-         if (PP >= this._sampleCount || PP >= this._samples.length) return 0;
-         const JP = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(JP - PP)]
- ... (10 more removed lines; see GitHub link above)
+     const mp = "snowballFortsIntroShown";
+ 
+     function Tp(tt) {
+       var pt;
+       const ht = (0, it.i)(Ft, tt.intro),
+         [Lt, Rt] = (0, Gt.useState)(null);
+       (0, Gt.useEffect)((() => {
+         var tt;
+         const pt = performance.now();
+         if (ht.until <= pt) return;
+         const Lt = null !== (tt = Qt.g.getItem(mp)) && void 0 !== tt ? tt : 0;
+         Qt.g.setItem(mp, Lt + 1);
+         const At = Lt < 3;
+         Rt({
+           view: ht,
+           card: At,
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1920-L1977` → after: `L968-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L968-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L968-L979) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1920-L1977)

```diff
-       const JP = function(PP) {
-         if (!(0, vP.f)() || !document.body) return null;
-         const JP = document.createElement("span");
-         JP.textContent = "Hg", JP.style.font = PP;
-         const RP = document.createElement("div");
-         RP.style.display = "inline-block", RP.style.width = "1px", RP.style.height = "0px", RP.style.verticalAlign = "bottom";
-         const AP = document.createElement("div");
-         let fP, sP;
-         AP.style.whiteSpace = "nowrap", AP.appendChild(JP), AP.appendChild(RP), document.body.appendChild(AP);
-         try {
-           sP = RP.getBoundingClientRect().top - JP.getBoundingClientRect().top, RP.style.verticalAlign = "baseline", fP = RP.getBoundingClientRect().top - JP.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(AP)
-         }
-         const SP = {
-           ascent: fP,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         view: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)();
+       return (0, Jt.jsxs)(Jt.Fragment, {
+         children: [pt.map, pt.isNew && (0, Jt.jsx)("span", {
+           className: "FortsNewMap",
+           children: ht("clientGameLobby:new")
+         }), pt.modifier && `${pt.map?" \xb7 ":""}${ht(Ht[pt.modifier].name)}`]
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1981` → after: `L983-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L983-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L983-L1048) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1981)

```diff
-       return Number.isFinite(PP.ascent) && Number.isFinite(PP.height) && Number.isFinite(PP.descent) && PP.height > 0
+       var pt, ht;
+       let {
+         shown: Lt,
+         team: Rt,
+         close: At
+       } = tt;
+       const {
+         t: bt
+       } = (0, ft.A)(), {
+         isTouchScreen: Ut
+       } = (0, Up.l)(["isTouchScreen"]), et = (0, Gp.v)(), [kt, mt] = (0, Gt.useState)(null), {
+         top: Tt
+       } = (0, Kt.r)(kt), rt = null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.card) && void 0 !== pt && pt;
+       qt("FortsStateIntro", rt);
+       const it = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.closableAt) && void 0 !== ht ? ht : 0;
+       if ((0, Gt.useEffect)((() => {
+ ... (50 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1985-L1990` → after: `L1052-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1052-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1052-L1074) · [Before (L1985-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1985-L1990)

```diff
-       if (PP.requestPointerLock) {
-         const JP = PP.requestPointerLock();
-         JP instanceof Promise ? JP.then((() => {
-           PP.focus()
-         })).catch((() => {})) : PP.focus()
-       }
+       let {
+         shown: pt,
+         team: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)();
+       if (!pt || pt.card) return null;
+       const Rt = Boolean(pt.view.map || pt.view.modifier);
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsTeamChip", `Team-${ht}`),
+         children: ["Ice" === ht ? (0, Jt.jsx)(tp, {
+           className: "FortsTeamChipCrest"
+         }) : (0, Jt.jsx)(pp, {
+           className: "FortsTeamChipCrest"
+         }), (0, Jt.jsx)("b", {
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1992-L2277` → after: `L1076-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1076-L1090) · [Before (L1992-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L1992-L2277)

```diff
-     var xP = RP(44498),
-       LP = RP(44446),
-       HP = RP(44503),
-       ZP = RP(44512);
-     class nP extends sP.ThinEngine {
-       static get NpmPackage() {
-         return jP.d.NpmPackage
-       }
-       static get Version() {
-         return jP.d.Version
-       }
-       static get Instances() {
-         return fP.b.Instances
-       }
-       static get LastCreatedEngine() {
-         return fP.b.LastCreatedEngine
- ... (270 more removed lines; see GitHub link above)
+ 
+     function Kp(tt) {
+       let {
+         icon: pt,
+         text: ht
+       } = tt;
+       return (0, Jt.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, Jt.jsx)(kp, {
+           icon: pt,
+           className: "FortsStepBadge"
+         }), (0, Jt.jsx)("span", {
+           children: ht
+         })]
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2279-L6324` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1092-L1093) · [Before (L2279-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L2279-L6324)

```diff
-     nP.ALPHA_DISABLE = 0, nP.ALPHA_ADD = 1, nP.ALPHA_COMBINE = 2, nP.ALPHA_SUBTRACT = 3, nP.ALPHA_MULTIPLY = 4, nP.ALPHA_MAXIMIZED = 5, nP.ALPHA_ONEONE = 6, nP.ALPHA_PREMULTIPLIED = 7, nP.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, nP.ALPHA_INTERPOLATE = 9, nP.ALPHA_SCREENMODE = 10, nP.D … [truncated]
-   },
-   44533: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => fP
-     });
-     var AP = RP(44489);
-     class fP {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(PP) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = PP, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, P … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (4030 more removed lines; see GitHub link above)
+     var ip = ht(43674),
+       qp = ht(43677);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6326-L6874` → after: `L1095-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1095-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1095-L1120) · [Before (L6326-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6326-L6874)

```diff
-     function uP() {
-       EP || (EP = !0, (0, qP.f)("BABYLON.Mesh", VP))
-     }(AP = VP.prototype).VV ?? (AP.VV = (0, eP.j)("Mesh", "VV")), (fP = VP.prototype).simplify ?? (fP.simplify = (0, eP.j)("Mesh", "simplify")), (sP = VP.prototype).thinInstanceAdd ?? (sP.thinInstanceAdd = (0, eP.j)("Mesh", "thinInstanceAdd")), (SP = VP.prototype).thinInstanceAdd … [truncated]
-   },
-   44969: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => yP
-     });
-     var AP = RP(44547),
-       fP = RP(40968),
-       sP = RP(44680),
-       SP = RP(44430),
-       GP = RP(41088),
-       lP = RP(42702),
-       wP = RP(44553),
-       IP = RP(44964),
- ... (533 more removed lines; see GitHub link above)
+     function op(tt) {
+       let {
+         store: pt,
+         roundOver: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)(), {
+         wire: Rt,
+         startsAt: At
+       } = (0, it.i)(gt, pt.board), [bt, Ut, , Gt] = Rt, et = Gt > 0;
+       return !bt || ht && !et ? null : (0, Jt.jsx)(ip.e, {
+         status: (0, Jt.jsx)(qp.j, {
+           waiting: et,
+           waitingFor: Gt,
+           startsAt: At,
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6877-L6878` → after: `L1123-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1123-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1123-L1152) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6877-L6878)

```diff
-       const JP = PP.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return JP instanceof Float32Array || JP instanceof Uint16Array
+       let {
+         store: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = (0, it.i)(gt, pt.board).wire[4];
+       return 0 === Lt.length ? null : (0, Jt.jsxs)("div", {
+         className: "FortsStarBoard",
+         children: [(0, Jt.jsxs)("div", {
+           className: "FortsStarBoardTitle",
+           children: [(0, Jt.jsx)(Lp, {
+             className: "FortsStarBoardIcon"
+           }), ht("snowballFortsHud:starBoard")]
+         }), Lt.map(((tt, pt) => {
+           let [ht, Lt] = tt;
+           return (0, Jt.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6881-L6888` → after: `L1161-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1161-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1161-L1202) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6881-L6888)

```diff
-     function IP(PP, JP, RP, AP) {
-       RP.BRP(Number.POSITIVE_INFINITY), AP.BRP(Number.NEGATIVE_INFINITY);
-       for (let fP = 0; fP < 3 * JP; fP += 3) {
-         const JP = PP[fP],
-           sP = PP[fP + 1],
-           SP = PP[fP + 2];
-         JP < RP.x && (RP.x = JP), sP < RP.y && (RP.y = sP), SP < RP.z && (RP.z = SP), JP > AP.x && (AP.x = JP), sP > AP.y && (AP.y = sP), SP > AP.z && (AP.z = SP)
-       }
+     function Yp(tt) {
+       let {
+         store: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = (0, it.i)(Pt, pt.item), Rt = (0, ot.i)(Lt.endsAt);
+       if (!Lt.item || Rt <= 0) return null;
+       const At = Ut[Lt.item];
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsItemChip", `Item-${Lt.item}`),
+         children: [(0, Jt.jsx)(kp, {
+           icon: Lt.item,
+           className: "FortsItemBadge"
+         }), (0, Jt.jsxs)("div", {
+           className: "FortsItemBody",
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6891-L6892` → after: `L1230-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1230-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1230-L1280) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6891-L6892)

```diff
-     function gP(PP, JP, RP) {
-       RP && (PP.x -= PP.x * RP.x + RP.y, PP.y -= PP.y * RP.x + RP.y, PP.z -= PP.z * RP.x + RP.y, JP.x += JP.x * RP.x + RP.y, JP.y += JP.y * RP.x + RP.y, JP.z += JP.z * RP.x + RP.y)
+     function Cp(tt) {
+       let {
+         store: pt,
+         reticle: ht,
+         markers: Lt
+       } = tt;
+       const Rt = (0, it.i)(lt, pt.round),
+         At = (0, it.i)(Xt, pt.self),
+         bt = (0, it.i)(st, pt.toasts),
+         Ut = (0, it.i)(dt, pt.markers),
+         Gt = (0, it.i)(ut, pt.frozenBy),
+         et = "roundEnd" === (0, it.i)(Wt, pt.roundEnd).wire[0],
+         kt = "round" === Rt.wire[0] ? Rt.wire[1] : null,
+         mt = Tp(pt);
+       return (0, Jt.jsxs)(Jt.Fragment, {
+         children: [(0, Jt.jsx)(dp, {
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6895-L6900` → after: `L1356-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1356-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1356-L1381) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6895-L6900)

```diff
-     function jP(PP, JP, RP, fP, sP) {
-       const SP = AP.m.Cy[7],
-         GP = AP.m.Cy[8];
-       for (let lP = 0; lP < 2; ++lP)
-         for (let wP = 0; wP < 2; ++wP)
-           for (let IP = 0; IP < 2; ++IP) SP.set(lP ? JP.x : PP.x, wP ? JP.y : PP.y, IP ? JP.z : PP.z), AP.s.TransformCoordinatesToRef(SP, RP, GP), fP.minimizeInPlace(GP), sP.maximizeInPlace(GP)
+     function lp(tt) {
+       let {
+         round: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ft.A)(), Lt = Math.max(0, Math.ceil((0, ot.i)(pt.endsAt)));
+       if ("round" !== pt.wire[0]) return null;
+       const Rt = pt.wire[5],
+         At = "starting" === Rt ? Math.ceil(pt.wire[4] / 1e3) : Lt,
+         bt = "starting" !== Rt && Lt <= 10;
+       return (0, Jt.jsxs)("div", {
+         className: Ot()("FortsClock", {
+           Urgent: bt
+         }),
+         children: ["blizzard" === Rt && (0, Jt.jsx)("span", {
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6903-L6905` → after: `L1414-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1414-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1414-L1467) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6903-L6905)

```diff
-     function vP(PP, JP, RP, fP, sP) {
-       const SP = AP.m.Cy[7];
-       for (let GP = 0; GP < 3 * JP; GP += 3) AP.s.TransformCoordinatesFromFloatsToRef(PP[GP], PP[GP + 1], PP[GP + 2], RP, SP), fP.minimizeInPlace(SP), sP.maximizeInPlace(SP)
+     function sp(tt) {
+       let {
+         self: pt,
+         frozenByName: ht,
+         markers: Lt
+       } = tt;
+       const {
+         t: Rt
+       } = (0, ft.A)(), At = (0, ot.i)(pt.frozenEndsAt), bt = 0 !== pt.frozenEndsAt && At > 0, Ut = (0, ot.i)(pt.protectedEndsAt) > 0 && 0 !== pt.protectedEndsAt;
+       return qt("FortsStateFrozen", bt), bt ? (0, Jt.jsxs)("div", {
+         className: Ot()("FortsFrozen", {
+           Thawing: pt.thawing
+         }),
+         children: [(0, Jt.jsx)("div", {
+           className: "FortsFrost"
+         }), (0, Jt.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6907-L7065` → after: `L1469-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1469-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1469-L1564) · [Before (L6907-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L6907-L7065)

```diff
-     let yP = !1;
-     yP || (yP = !0, SP.c.prototype.thinInstanceAdd = function(PP) {
-       let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.YM().Ky().getCaps().instancedArrays) return fP.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(PP) ? PP.length : 1);
-       const RP = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(PP))
-         for (let AP = 0; AP < PP.length; ++AP) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, PP[AP], AP === PP.length - 1 && JP);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, PP, JP);
-       return RP
-     }, SP.c.prototype.thinInstanceAddSelf = function() {
-       let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(AP.d.IdentityReadOnly, PP)
-     }, SP.c.prototype.thinInstanceRegisterAttribute = function(PP, JP) {
-       PP === GP.k.ColorKind && (PP = GP.k.ColorInstanceKind), this.removeVerticesData(PP), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[PP] = JP, this._userThinInstanceBuffersStorage.sizes[PP] = JP * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, SP.c.prototype.thinInstanceSetMatrixAt = function(PP, JP) {
- ... (143 more removed lines; see GitHub link above)
+     const dp = (0, Gt.memo)((function(tt) {
+       let {
+         wire: pt,
+         markers: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)();
+       return (0, Jt.jsxs)("div", {
+         ref: ht.bindRoot,
+         className: "FortsMarkers",
+         children: [(0, Jt.jsxs)("div", {
+           ref: ht.bindThawBar,
+           className: "FortsThawBar",
+           children: [(0, Jt.jsx)("span", {
+             children: Lt("snowballFortsHud:thawingFriend")
+ ... (80 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7067-L7409` → after: `L1566-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1566-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1566-L1583) · [Before (L7067-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7067-L7409)

```diff
-     }, SP.c.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
-   },
-   44993: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => LP,
-       g: () => zP
-     });
-     var AP, fP, sP, SP, GP = RP(44547),
-       lP = RP(44553),
-       wP = RP(44574),
-       IP = RP(40997),
-       gP = RP(40968),
-       jP = RP(44769),
-       vP = RP(41014),
- ... (327 more removed lines; see GitHub link above)
+     }));
+ 
+     function Wp(tt) {
+       let {
+         toast: pt,
+         className: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ft.A)(), Rt = function(tt) {
+         const [, pt] = (0, Gt.useState)(0);
+         (0, Gt.useEffect)((() => {
+           if (!tt) return;
+           const ht = [tt.until, tt.until + Bt].map((tt => window.setTimeout((() => {
+             pt((tt => tt + 1))
+           }), Math.max(0, tt - performance.now()))));
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7411-L7478` → after: `L1585-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1585-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1585-L1616) · [Before (L7411-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7411-L7478)

```diff
-           if (SP.nAP(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
-             if (this._rotationQuaternion._isDirty = !1, GP = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
-               this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(gP.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.nAP(0, 0, 0))
-             }
-           } else GP = PP._TmpRotation, gP.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, GP);
-           if (this._usePivotMatrix) {
-             const PP = gP.m.Matrix[1];
-             gP.d.ScalingToRef(SP.x, SP.y, SP.z, PP);
-             const JP = gP.m.Matrix[0];
-             GP.toRotationMatrix(JP), this._pivotMatrix.multiplyToRef(PP, gP.m.Matrix[4]), gP.m.Matrix[4].multiplyToRef(JP, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else gP.d.ComposeToRef(SP, GP, lP, this._localMatrix);
-           if (sP && sP.getWorldMatrix) {
-             if (JP && sP.computeWorldMatrix(JP), this.billboardMode) {
-               if (this._transformToBoneReferal) {
-                 const PP = this.parent;
-                 PP.getSkeleton().prepare(), PP.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), gP.m.Matrix[7])
- ... (52 more removed lines; see GitHub link above)
+         }), [tt]);
+         const ht = performance.now();
+         if (!tt || ht >= tt.until + Bt) return "hidden";
+         return ht >= tt.until ? "leaving" : "shown"
+       }(pt);
+       if ("hidden" === Rt || !pt) return null;
+       const [, At, bt, , Ut] = pt.wire, {
+         title: et,
+         detail: kt
+       } = function(tt, pt) {
+         switch (pt[0]) {
+           case "countdown":
+             return {
+               title: String(pt[1]), detail: ""
+             };
+           case "momentSoon":
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7481-L7504` → after: `L1619-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1619-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1619-L1709) · [Before (L7481-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7481-L7504)

```diff
-           this.rg.nAP(1, 1, 1), this.position.nAP(0, 0, 0), this.rotation.nAP(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = gP.g.Identity()), this._worldMatrix = gP.d.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(PP) {
-           return this.onAfterWorldMatrixUpdateObservable.add(PP), this
-         }
-         unregisterAfterWorldMatrixUpdate(PP) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(PP), this
-         }
-         getPositionInCameraSpace() {
-           let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return PP || (PP = this.YM().activeCamera), gP.s.TransformCoordinates(this.getAbsolutePosition(), PP.getViewMatrix())
-         }
-         getDistanceToCamera() {
-           let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return PP || (PP = this.YM().activeCamera), this.getAbsolutePosition().subtract(PP.globalPosition).length()
- ... (8 more removed lines; see GitHub link above)
+           case "streakLost":
+           case "streakStopped":
+             return {
+               title: tt("streakLost" === pt[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: tt("snowballFortsHud:toastStreakEnded", {
+                 by: St(pt[1]),
+                 name: St(pt[2]),
+                 rows: pt[3]
+               })
+             };
+           case "streakYou":
+             return {
+               title: tt("snowballFortsHud:toastStreakYou", {
+                 count: pt[1]
+               }), detail: tt("snowballFortsHud:toastStreakYouDetail")
+             };
+           case "streakEnemy":
+ ... (75 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7507-L7662` → after: `L1712-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1712-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1712-L1806) · [Before (L7507-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7507-L7662)

```diff
-           return fP
-         }
-         serialize(PP) {
-           const JP = wP.d.Serialize(this, PP);
-           return JP.type = this.getClassName(), JP.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(JP), JP.localMatrix = this.getPivotMatrix().sGP(), JP.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (JP.KU = !0), wP.d.AppendSerializedAnimation … [truncated]
-         }
-         getChildTransformNodes(JP, RP) {
-           const AP = [];
-           return this._getDescendants(AP, JP, (JP => (!RP || RP(JP)) && JP instanceof PP)), AP
-         }
-         dispose(PP) {
-           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.YM().stopAnimation(this), this.YM().removeTransformNode(this), this._parentContainer) {
-             const PP = this._parentContainer.transformNodes.indexOf(this);
-             PP > -1 && this._parentContainer.transformNodes.splice(PP, 1), this._parentContainer = null
-           }
- ... (140 more removed lines; see GitHub link above)
+           default: {
+             const [ht, Lt] = ct[pt[0]];
+             return {
+               title: tt(ht),
+               detail: Lt ? tt(Lt) : ""
+             }
+           }
+         }
+       }(Lt, At), mt = (0, Jt.jsxs)("div", {
+         className: Ot()(ht, `Tone-${bt}`, {
+           Leaving: "leaving" === Rt,
+           HasIcon: !!Ut
+         }),
+         children: [(0, Jt.jsx)(kp, {
+           icon: Ut,
+           className: `${ht}Badge`
+ ... (79 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7664-L7669` → after: `L1808-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1808-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1808-L1884) · [Before (L7664-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7664-L7669)

```diff
-           metadata: wP
-         }, oP, NP), wP && Object.defineProperty(PP, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: wP
+           Lt = this.api.checkValid(this.localPlayerId) ? this.api.EY(this.localPlayerId) : null,
+           Rt = performance.now(),
+           bt = this.store.self.frozenEndsAt > Rt;
+         this.root && bt !== this.shownSelfFrozen && (this.shownSelfFrozen = bt, this.root.classList.toggle("SelfFrozen", bt)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((tt => {
+           let [pt] = tt;
+           return "frozenFriend" === pt
+         })).length));
+         let Ut = -1;
+         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
+         const Gt = (this.touch ? 3 : 2.5) * this.rootFontPx,
+           et = this.store.markers.map(((tt, pt) => pt)).sort(((tt, pt) => {
+             var ht, Lt;
+             return (null !== (ht = Fp[this.store.markers[tt][0]]) && void 0 !== ht ? ht : 9) - (null !== (Lt = Fp[this.store.markers[pt][0]]) && void 0 !== Lt ? Lt : 9)
+           }));
+         for (const kt of et) {
+           const [pt, et, mt, Tt, Ot, rt] = this.store.markers[kt], ft = this.markers.get(kt);
+ ... (61 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7671-L7680` → after: `L1886-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1886-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1886-L1929) · [Before (L7671-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7671-L7680)

```diff
-       })(), PP.BILLBOARDMODE_NONE = 0, PP.BILLBOARDMODE_X = 1, PP.BILLBOARDMODE_Y = 2, PP.BILLBOARDMODE_Z = 4, PP.BILLBOARDMODE_ALL = 7, PP.BILLBOARDMODE_USE_POSITION = 128, PP.BillboardUseParentOrientation = !1, PP._TmpRotation = gP.g.Zero(), PP._TmpScaling = gP.s.Zero(), PP._Tm … [truncated]
-     })();
- 
-     function pP(PP, JP, RP) {
-       const AP = wP.d.Parse((() => new zP(PP.name, JP)), PP, JP, RP);
-       if (PP.localMatrix ? AP.setPreTransformMatrix(gP.d.FromArray(PP.localMatrix)) : PP.pivotMatrix && AP.setPivotMatrix(gP.d.FromArray(PP.pivotMatrix)), AP.lD(PP.isEnabled), AP._waitingParsedUniqueId = PP.uniqueId, void 0 !== PP.parentId && (AP._waitingParentId = PP.parentId),  … [truncated]
-         for (let JP = 0; JP < PP.animations.length; JP++) {
-           const RP = PP.animations[JP],
-             fP = (0, vP.c)("BABYLON.Animation");
-           fP && AP.animations.push(fP.Parse(RP))
+       }
+       spreadOnEdge(tt) {
+         const {
+           width: pt,
+           height: ht
+         } = this.viewport, Lt = Math.abs(tt.x - 50) / 100 >= Math.abs(tt.y - 50) / 100 - .001 && (tt.x < 10 || tt.x > 90);
+         for (let Rt = 0; Rt < 6; Rt++) {
+           if (!this.edgePlaced.some((Lt => Math.hypot((Lt.x - tt.x) / 100 * pt, (Lt.y - tt.y) / 100 * ht) < 48))) break;
+           Lt ? tt.y = Math.min(90, tt.y + 48 / ht * 100) : tt.x = Math.min(90, tt.x + 48 / pt * 100)
+         }
+         this.edgePlaced.push({
+           x: tt.x,
+           y: tt.y
+         })
+       }
+       showBar(tt) {
+ ... (28 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7682` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1931-L1939) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7682)

```diff
-         jP.e.ParseAnimationRanges(AP, PP, JP)
+         if ((null === (Ut = Gt.paths[0]) || void 0 === Ut ? void 0 : Ut.getAttribute("d")) !== kt)
+           for (const At of Gt.paths) At.setAttribute("d", kt)
+       }
+       turnArrow(tt) {
+         const [pt, ht, Lt] = this.store.frozenBy;
+         if (!this.arrow || !pt || !this.api.checkValid(this.localPlayerId)) return;
+         const Rt = this.api.EY(this.localPlayerId),
+           At = Math.round(180 * (Math.atan2(ht - Rt[0], Lt - Rt[2]) - tt) / Math.PI);
+         At !== this.shownArrowDeg && (this.shownArrowDeg = At, this.arrow.style.transform = `rotate(${At}deg)`)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7686-L7700` → after: `L1942-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1942-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1942-L1985) · [Before (L7686-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7686-L7700)

```diff
-     let xP = !1;
- 
-     function LP() {
-       xP || (xP = !0, zP.Parse = pP)
-     }(AP = zP.prototype).R7 ?? (AP.R7 = (0, yP.j)("TransformNode", "R7")), (fP = zP.prototype).applyImpulse ?? (fP.applyImpulse = (0, yP.j)("TransformNode", "applyImpulse")), (sP = zP.prototype).applyAngularImpulse ?? (sP.applyAngularImpulse = (0, yP.j)("TransformNode", "applyAng … [truncated]
-   },
-   44964: (PP, JP, RP) => {
-     function AP(PP, JP, RP) {
-       try {
-         const AP = PP.next();
-         AP.done ? JP(AP) : AP.value ? AP.value.then((() => {
-           AP.value = void 0, JP(AP)
-         }), RP) : JP(AP)
-       } catch (AP) {
-         RP(AP)
+     const vp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       Zp = tt => `${Math.max(0,(100-tt)/100*1.5).toFixed(1)}s`,
+       yp = "FortsHudActive";
+     class Np {
+       constructor(tt, pt, ht) {
+         this.api = tt, this.localPlayerId = pt, this.store = ht, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = tt => {
+           this.element = tt, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, document.body.classList.add(yp)
+       }
+       frame() {
+         const tt = this.element;
+         if (!tt) return;
+         const pt = performance.now(),
+           {
+             reloadEndsAt: ht,
+             reloadMs: Lt,
+ ... (28 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7703-L7706` → after: `L1988-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1988-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L1988-L2008) · [Before (L7703-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7703-L7706)

```diff
- 
-     function fP() {
-       let PP, JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (RP, fP, sP) => {
+     class wp {
+       constructor(tt) {
+         this.api = tt, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
+       }
+       add(tt, pt) {
+         const ht = document.createElement("div");
+         ht.className = "FortsSplat Froze", ht.hidden = !0;
+         for (let Rt = 0; Rt < 8; Rt++) {
+           const tt = document.createElement("i");
+           tt.style.rotate = 45 * Rt + "deg", ht.append(tt)
+         }
+         const Lt = document.createElement("b");
+         Lt.textContent = "FROZEN!", ht.append(Lt), this.root.append(ht), this.splats.push({
+           element: ht,
+           victimId: tt,
+           feet: pt,
+ ... (5 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7708-L7710` → after: `L2010-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2010-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L2010-L2020) · [Before (L7708-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7708-L7710)

```diff
-         void 0 === PP || SP - PP > JP ? (PP = SP, setTimeout((() => {
-           AP(RP, fP, sP)
-         }), 0)) : AP(RP, fP, sP)
+         this.splats = this.splats.filter((ht => {
+           var Lt;
+           if (pt >= ht.until) return ht.element.remove(), !1;
+           const Rt = null !== (Lt = this.api.getPositionView(ht.victimId)) && void 0 !== Lt ? Lt : ht.feet;
+           this.target[0] = Rt[0], this.target[1] = Rt[1] + 1.1, this.target[2] = Rt[2];
+           const At = tt.projectWorldPosToViewport(this.target);
+           return (0, Pp.f)(ht.element, !At), At && (0, Pp.d)(ht.element, At.x, At.y), !0
+         }))
+       }
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L7713-L7741` → after: `L2023-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2023-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/321.js#L2023-L2103) · [Before (L7713-L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/321.js#L7713-L7741)

```diff
- 
-     function sP(PP, JP, RP, AP, fP) {
-       const sP = () => {
-         let SP;
-         const GP = PP => {
-           PP.done ? RP(PP.value) : void 0 === SP ? SP = !0 : sP()
-         };
-         do {
-           SP = void 0, fP && fP.aborted ? AP(new Error("Aborted")) : JP(PP, GP, AP), void 0 === SP && (SP = !1)
-         } while (SP)
-       };
-       sP()
-     }
- 
-     function SP(PP, JP) {
-       let RP;
- ... (13 more removed lines; see GitHub link above)
+     const xp = {
+       ...mt.h,
+       desktop: {
+         capacity: 1400,
+         perS: 120
+       },
+       touch: {
+         capacity: 600,
+         perS: 50
+       },
+       roofThickness: 1
+     };
+     const Hp = function(tt, pt, ht, Lt) {
+       let {
+         localPlayerId: Rt
+       } = Lt;
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   44680: (PP, JP, RP) => {
+   44351: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L9)

```diff
-       c: () => GP,
-       e: () => zP,
-       h: () => wP,
-       k: () => lP
+       b: () => et
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L14` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L40) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L11-L14)

```diff
-     var AP = RP(44479),
-       fP = RP(42702),
-       sP = RP(44616),
-       SP = RP(44523);
+     var Lt = ht(6686);
+     const Rt = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function At(tt) {
+       return new Promise(((pt, ht) => {
+         tt.onsuccess = () => {
+           pt(tt.result)
+         }, tt.onerror = () => {
+           ht(tt.error)
+         }
+       }))
+     }
+ 
+     function bt(tt) {
+       return new Promise(((pt, ht) => {
+         tt.oncomplete = () => {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16-L45` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L42-L43) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L16-L45)

```diff
-       get qm() {
-         return this._isDisposed
-       }
-       constructor(PP, JP, RP) {
-         let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           lP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           wP = arguments.length > 7 ? arguments[7] : void 0,
-           IP = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, SP.e)(), PP && PP.YM ? this._engine = PP.YM().Ky() : this._engine = PP, this._updatable = RP, this._instanced = GP, this._divisor = wP || 1, this._label = IP, JP instanceof AP.d ? (this._data = null, this._buffer = JP) … [truncated]
-       }
-       createVertexBuffer(PP, JP, RP, AP, fP) {
-         let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           SP = arguments.length > 6 ? arguments[6] : void 0;
-         const GP = sP ? JP : JP * Float32Array.BYTES_PER_ELEMENT,
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L47-L49` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L45-L46) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L47-L49)

```diff
-       create() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !PP && this._buffer || (PP = PP || this._data, PP && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP), this._data = PP) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(PP, this._label), this._data = PP … [truncated]
+       get working() {
+         return !this.failed
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L51-L56` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L48-L52) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L51-L56)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           fP.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L59-L70` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L55-L58) · [Before (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L59-L70)

```diff
-       update(PP) {
-         this.create(PP)
-       }
-       updateDirectly(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, PP, AP ? JP : JP * Float32Array.BYTES_PER_ELEMENT, RP ? RP * this.byteStride : void 0), this._data = 0 === JP && void 0 === RP ? PP : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       putRecording(tt) {
+         this.write(["recordings"], (pt => {
+           pt.objectStore("recordings").put(tt)
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L75` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L60-L67) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L72-L75)

```diff
-     }
-     class lP {
-       get qm() {
-         return this._isDisposed
+       putVideoSequence(tt, pt, ht) {
+         this.write(["recordings", "videoSequences"], (Lt => {
+           Lt.objectStore("recordings").put(tt), Lt.objectStore("videoSequences").put({
+             recordingId: tt.recordingId,
+             segmentId: pt,
+             sequence: ht
+           })
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L77-L78` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L69-L74) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L77-L78)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       appendVideo(tt, pt) {
+         this.write(["videoHeaders", "videoChunks"], (ht => {
+           ht.objectStore("videoHeaders").put(tt);
+           const Lt = ht.objectStore("videoChunks");
+           for (const tt of pt) Lt.put(tt)
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L80-L82` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L76-L85) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L80-L82)

```diff
-       set instanceDivisor(PP) {
-         const JP = 0 != PP;
-         this._instanceDivisor = PP, JP !== this._instanced && (this._instanced = JP, this._computeHashCode())
+       putVideoProgress(tt, pt) {
+         this.write(["videoProgress", "videoChunks"], (ht => {
+           if (ht.objectStore("videoProgress").put(tt), pt > 0) {
+             const {
+               recordingId: Lt,
+               segmentId: Rt
+             } = tt;
+             ht.objectStore("videoChunks").delete(IDBKeyRange.bound([Lt, Rt, 0], [Lt, Rt, pt], !1, !0))
+           }
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L84-L86` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L87-L90) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const PP = this.getData();
-         return PP ? Array.isArray(PP) ? PP.length / (this.byteStride / 4) - this.byteOffset / 4 : (PP.byteLength - this.byteOffset) / this.byteStride : 0
+       removeVideoChunks(tt, pt) {
+         this.write(["videoChunks"], (ht => {
+           ht.objectStore("videoChunks").delete(Gt(tt, pt))
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L88-L98` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L92-L95) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L88-L98)

```diff
-       constructor(PP, JP, RP, AP, fP, SP, gP, jP, vP, yP) {
-         let zP, pP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           xP = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           LP = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           HP = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = PP, "object" === typeof AP && null !== AP ? (zP = AP.updatable ?? !1, fP = AP.postponeInternalCreation, SP = AP.stride, gP = AP.instanced, jP = AP.offset, vP = AP.size, yP = AP.type, pP = AP.normalized ?? !1, xP = AP.useBytes ?? !1 … [truncated]
-           const PP = this.getData();
-           this.type = PP ? IP(PP) : lP.FLOAT
-         } else this.type = yP;
-         const ZP = (0, sP.t)(this.type);
-         xP ? (this._size = vP || (SP ? SP / ZP : wP(RP)), this.byteStride = SP || this._buffer.byteStride || this._size * ZP, this.byteOffset = jP || 0) : (this._size = vP || SP || wP(RP), this.byteStride = SP ? SP * ZP : this._buffer.byteStride || this._size * ZP, this.byteOffse … [truncated]
+       removeVideo(tt, pt) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ht => {
+           ht.objectStore("videoHeaders").delete([tt, pt]), ht.objectStore("videoChunks").delete(Gt(tt, pt)), ht.objectStore("videoSequences").delete([tt, pt]), ht.objectStore("videoProgress").delete([tt, pt])
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L100-L120` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L97-L100) · [Before (L100-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L100-L120)

```diff
-       static _GetTypeHashIndex(PP) {
-         switch (PP) {
-           case lP.BYTE:
-             return 0;
-           case lP.UNSIGNED_BYTE:
-             return 1;
-           case lP.SHORT:
-             return 2;
-           case lP.UNSIGNED_SHORT:
-             return 3;
-           case lP.INT:
-             return 4;
-           case lP.UNSIGNED_INT:
-             return 5;
-           case lP.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       putTelemetry(tt) {
+         this.write(["telemetry"], (pt => {
+           pt.objectStore("telemetry").put(tt)
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L122-L123` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L102-L105) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (lP._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       removeTelemetry(tt, pt) {
+         this.write(["telemetry"], (ht => {
+           ht.objectStore("telemetry").delete([tt, pt])
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L125-L126` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L107-L110) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       putDom(tt) {
+         this.write(["dom"], (pt => {
+           pt.objectStore("dom").put(tt)
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L128-L129` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L112-L119) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       queueDom(tt, pt, ht) {
+         this.write(["recordings", "dom", "domTail"], (Lt => {
+           Lt.objectStore("recordings").put(tt), Lt.objectStore("dom").put(pt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
+         }), (Lt => {
+           console.warn(`Session replay couldn't journal page recording chunk ${pt.sequence}; a closing tab may lose it.`, Lt), this.write(["recordings", "domTail"], (Lt => {
+             Lt.objectStore("recordings").put(tt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
+           }))
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L131-L132` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L121-L124) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       putDomTail(tt) {
+         this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (pt => {
+           pt.objectStore("domTail").put(tt)
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L134-L135` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L126-L129) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       removeDomTail(tt, pt) {
+         this.write(["domTail"], (ht => {
+           ht.objectStore("domTail").delete(Gt(tt, pt))
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L137-L139` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L131-L134) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L137-L139)

```diff
-       getFloatData(PP, JP) {
-         const RP = this.getData();
-         return RP ? (0, sP.q)(RP, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, PP, JP) : null
+       removeDom(tt, pt) {
+         this.write(["dom"], (ht => {
+           ht.objectStore("dom").delete([tt, pt])
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L142` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L136-L139) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       putTimeline(tt) {
+         this.write(["timeline"], (pt => {
+           pt.objectStore("timeline").put(tt)
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L144-L145` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       removeTimeline(tt, pt) {
+         0 !== pt.length && this.write(["timeline"], (ht => {
+           const Lt = ht.objectStore("timeline");
+           for (const Rt of pt) Lt.delete([tt, Rt])
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L147-L148` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L147-L149) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, sP.t)(this.type)
+       async listRecordings() {
+         const tt = await this.open();
+         return await At(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L150-L151` → after: `L151-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L151-L171) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L150-L151)

```diff
-       CsP() {
-         return this.byteOffset / (0, sP.t)(this.type)
+       async read(tt) {
+         const pt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           ht = Ut(tt.recordingId),
+           Lt = tt => At(pt.objectStore(tt).getAll(ht)),
+           [Rt, bt, Gt, et, kt, mt, Tt, Ot] = await Promise.all([Lt("videoHeaders"), Lt("videoChunks"), Lt("videoSequences"), Lt("videoProgress"), Lt("telemetry"), Lt("dom"), Lt("domTail"), Lt("timeline")]);
+         return {
+           recording: tt,
+           telemetry: kt,
+           dom: mt,
+           domTails: Tt,
+           timeline: Ot,
+           video: Rt.map((tt => {
+             var pt, ht, Lt;
+             return {
+               header: tt,
+               sequence: null !== (pt = null === (ht = Gt.find((pt => pt.segmentId === tt.segmentId))) || void 0 === ht ? void 0 : ht.sequence) && void 0 !== pt ? pt : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L153-L154` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L173-L177) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, sP.t)(this.type) : this._size
+       async deleteRecording(tt) {
+         const pt = (await this.open()).transaction([...Rt], "readwrite");
+         pt.objectStore("recordings").delete(tt);
+         for (const ht of Rt.slice(1)) pt.objectStore(ht).delete(Ut(tt));
+         await bt(pt)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L156-L157` → after: `L179-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L179-L208) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       async forgetSent(tt, pt) {
+         const ht = (await this.open()).transaction([...Rt], "readwrite"),
+           {
+             recordingId: Lt
+           } = tt;
+         ht.objectStore("recordings").put(tt);
+         for (const Rt of pt.videoSegmentIds) ht.objectStore("videoHeaders").delete([Lt, Rt]), ht.objectStore("videoChunks").delete(Gt(Lt, Rt)), ht.objectStore("videoSequences").delete([Lt, Rt]), ht.objectStore("videoProgress").delete([Lt, Rt]);
+         for (const Rt of pt.telemetrySequences) ht.objectStore("telemetry").delete([Lt, Rt]);
+         for (const Rt of pt.domSequences) ht.objectStore("dom").delete([Lt, Rt]);
+         for (const Rt of pt.domTailChunks) ht.objectStore("domTail").delete(Gt(Lt, Rt));
+         for (const Rt of pt.timelineUuids) ht.objectStore("timeline").delete([Lt, Rt]);
+         await bt(ht)
+       }
+       write(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
+           this.fail(tt)
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L159-L160` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L210-L211) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       fail(tt) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", tt), this.dropTails())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L162-L163` → after: `L213-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L213-L224) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L162-L163)

```diff
-       create(PP) {
-         this._buffer.create(PP), this._alignBuffer()
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const tt = tt => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", tt)
+         };
+         try {
+           const pt = this.db.transaction(["domTail"], "readwrite");
+           for (const tt of this.tailRecordings) pt.objectStore("domTail").delete(Ut(tt));
+           bt(pt).catch(tt)
+         } catch (pt) {
+           tt(pt)
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L165-L166` → after: `L226-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L226-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L226-L262) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L165-L166)

```diff
-       update(PP) {
-         this._buffer.update(PP), this._alignBuffer()
+       open() {
+         return this.opening ??= new Promise(((tt, pt) => {
+           const ht = indexedDB.open(Lt.m, 5);
+           ht.onupgradeneeded = tt => {
+             const pt = ht.result;
+             tt.oldVersion < 1 && (pt.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), pt.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pt.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), pt.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pt.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), tt.oldVersion < 2 && pt.createObjectStore("videoProgress", {
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L168-L170` → after: `L264-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L264-L309) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L168-L170)

```diff
-       updateDirectly(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(PP, JP, void 0, RP), this._alignBuffer()
+     }
+   },
+   44321: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Gt,
+       c: () => At,
+       e: () => Ut
+     });
+     var Lt = ht(44301);
+     const Rt = new TextEncoder;
+ 
+     function At(tt, pt) {
+       return new Blob([Rt.encode(`${JSON.stringify(tt)}\n`), pt], {
+         type: "text/plain"
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L172-L173` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L311-L318) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       beacon(tt, pt, ht, Lt) {
+         if (this.goesDirect(pt, ht)) return null;
+         const Rt = At({
+           token: this.token,
+           contentType: ht,
+           target: tt
+         }, pt);
+         return Lt.sendUploadBeacon(this.relay.url, Rt, Rt.size)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L175-L178` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L320-L321) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L175-L178)

```diff
-       forEach(PP, JP) {
-         (0, sP.m)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, PP, this.normalized, ((PP, RP) => {
-           for (let AP = 0; AP < this._size; AP++) JP(PP[AP], RP + AP)
-         }))
+       goesDirect(tt, pt) {
+         return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === pt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L184-L204` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L326-L334) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L184-L204)

```diff
-       switch (PP) {
-         case lP.UVKind:
-         case lP.UV2Kind:
-         case lP.UV3Kind:
-         case lP.UV4Kind:
-         case lP.UV5Kind:
-         case lP.UV6Kind:
-           return 2;
-         case lP.NormalKind:
-         case lP.PositionKind:
-           return 3;
-         case lP.ColorKind:
-         case lP.ColorInstanceKind:
-         case lP.MatricesIndicesKind:
-         case lP.MatricesIndicesExtraKind:
-         case lP.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === (null === tt || void 0 === tt ? void 0 : tt.relay) ? null : new bt(tt.token, tt.relay)
+     }
+     class Gt {
+       constructor() {
+         this.relays = new Map
+       }
+       for (tt) {
+         let pt = this.relays.get(tt.recordingId);
+         return void 0 === pt && (pt = Ut(tt.partJoiner), this.relays.set(tt.recordingId, pt)), pt
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L209` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/322.js#L350) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/322.js#L209)

```diff
-       return PP instanceof Int8Array ? lP.BYTE : PP instanceof Uint8Array ? lP.UNSIGNED_BYTE : PP instanceof Int16Array ? lP.SHORT : PP instanceof Uint16Array ? lP.UNSIGNED_SHORT : PP instanceof Int32Array ? lP.INT : PP instanceof Uint32Array ? lP.UNSIGNED_INT : lP.FLOAT
+       return 6e4 + Math.ceil(tt / 16384 * 1e3)
```
