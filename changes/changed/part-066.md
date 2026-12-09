# Changed — Bundle Modifications Report (Part 066 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `66 / 133` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 24. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L392-L393` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L116-L118) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L392-L393)

```diff
-       static CreateNew(PP, JP, RP, AP, fP, sP, SP) {
-         return gP.Zero().update(PP, JP, RP, AP, fP, sP, SP)
+       static FromPoints(tt, pt, ht) {
+         const Lt = new Rt(0, 0, 0, 0);
+         return Lt.copyFromPoints(tt, pt, ht), Lt
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L395-L398` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L120-L122) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L395-L398)

```diff
-       static CreateNewFromTo(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.d.IdentityReadOnly;
-         const AP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
-         return gP.CreateFromToToRef(PP, JP, AP, RP)
+       static FromPositionAndNormal(tt, pt) {
+         const ht = new Rt(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(tt, pt, ht)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L400-L405` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L124-L125) · [Before (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L400-L405)

```diff
-       static CreateFromToToRef(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.d.IdentityReadOnly;
-         RP.origin.Wk(PP);
-         const sP = JP.subtractToRef(PP, RP.direction),
-           SP = Math.sqrt(sP.x * sP.x + sP.y * sP.y + sP.z * sP.z);
-         return RP.length = SP, RP.direction.normalize(), gP.TransformToRef(RP, AP, RP)
+       static FromPositionAndNormalToRef(tt, pt, ht) {
+         return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L407-L409` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L127-L129) · [Before (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L407-L409)

```diff
-       static Transform(PP, JP) {
-         const RP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
-         return gP.TransformToRef(PP, JP, RP), RP
+       static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
+         const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
+         return Lt.s.Dot(ht, pt) + Rt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L610-L904` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L132) · [Before (L610-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L610-L904)

```diff
- 
-     function YP(PP, JP, RP, AP, fP, sP) {
-       return DP(PP, (AP => jP(PP, JP, RP, AP, fP || null)), AP, sP)
-     }
- 
-     function iP(PP, JP, RP, AP) {
-       return DP(PP, (RP => (PP._pickWithRayInverseMatrix || (PP._pickWithRayInverseMatrix = fP.d.Identity()), RP.invertToRef(PP._pickWithRayInverseMatrix), PP._cachedRayForTransform || (PP._cachedRayForTransform = gP.Zero()), gP.TransformToRef(JP, PP._pickWithRayInverseMatrix, PP … [truncated]
-     }
- 
-     function WP(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         AP = arguments.length > 3 ? arguments[3] : void 0,
-         sP = arguments.length > 4 ? arguments[4] : void 0;
-       AP || (AP = PP.getWorldMatrix()), JP.length = RP, sP ? JP.origin.Wk(sP) : JP.origin.Wk(PP.position);
-       const SP = fP.m.Cy[2];
-       SP.set(0, 0, PP._scene.useRightHandedSystem ? -1 : 1);
- ... (279 more removed lines; see GitHub link above)
+     Rt._TmpMatrix = Lt.c.Identity()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L906` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L134) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L906)

```diff
-   42743: (PP, JP, RP) => {
+   42956: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L908-L911` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L136) · [Before (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L908-L911)

```diff
-       e: () => fP,
-       i: () => sP,
-       j: () => SP,
-       k: () => GP
+       b: () => At
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L913-L934` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L138-L141) · [Before (L913-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L913-L934)

```diff
-     var AP = RP(41088);
-     class fP {
-       constructor(PP, JP, RP) {
-         this.gradient = PP, this.color1 = JP, this.color2 = RP
-       }
-       getColorToRef(PP) {
-         this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
-       }
-     }
-     class sP {
-       constructor(PP, JP) {
-         this.gradient = PP, this.color = JP
-       }
-     }
-     class SP {
-       constructor(PP, JP, RP) {
- ... (6 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
+       ...tt
+     } : null : tt.clone(pt) : null;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L936-L938` → after: `L143-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L143-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L143-L156) · [Before (L936-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L936-L938)

```diff
-       static GetCurrentGradient(PP, JP, RP) {
-         if (JP[0].gradient > PP) return void RP(JP[0], JP[0], 1);
-         for (let fP = 0; fP < JP.length - 1; fP++) {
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
+           if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
+           if (et.endsWith("Observable")) continue;
+           if (ht && -1 !== ht.indexOf(et)) continue;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L940-L942` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L158-L171) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L940-L942)

```diff
-             sP = JP[fP + 1];
-           if (PP >= AP.gradient && PP <= sP.gradient) {
-             return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
+             kt = typeof Ut;
+           if ("function" !== kt) try {
+             if ("object" === kt)
+               if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
+               else if (Ut instanceof Array) {
+               if (pt[et] = [], Ut.length > 0)
+                 if ("object" == typeof Ut[0])
+                   for (let tt = 0; tt < Ut.length; tt++) {
+                     const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
+                   } else pt[et] = Ut.slice(0)
+             } else pt[et] = Rt(Ut, pt, bt);
+             else pt[et] = Ut
+           } catch (Gt) {
+             Lt.c.Warn(Gt.message)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L950-L997` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L177-L182) · [Before (L950-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L950-L997)

```diff
-   42752: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
-     });
-     var AP = RP(40968),
-       fP = RP(41003),
-       sP = RP(42694);
-     class SP {
-       constructor() {
-         this.direction1 = new AP.s(0, 1, 0), this.direction2 = new AP.s(0, 1, 0), this.minEmitBox = new AP.s(-.5, -.5, -.5), this.maxEmitBox = new AP.s(.5, .5, .5)
-       }
-       startDirectionFunction(PP, JP, RP, sP) {
-         const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
-           GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
-           lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
-         if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
- ... (32 more removed lines; see GitHub link above)
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1004-L1093` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L186) · [Before (L1004-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L1004-L1093)

```diff
-     });
-     var AP = RP(40968),
-       fP = RP(41003),
-       sP = RP(42694);
-     class SP {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
-       }
-       startDirectionFunction(PP, JP, RP, sP, SP) {
-         RP.position.subtractToRef(PP.getTranslation(), this._tempVector), this._tempVector.normalize(), AP.s.TransformNormalToRef(this._tempVector, SP, this._tempVector);
-         const GP = (0, fP.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let lP = Math.atan2(this._tempVector.x, this._tempVector.z);
- ... (74 more removed lines; see GitHub link above)
+     })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1095` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L188) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L1095)

```diff
-   57635: (PP, JP, RP) => {
+   42964: (tt, pt, ht) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1282-L1297` → after: `L193-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L193-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L193-L216) · [Before (L1282-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L1282-L1297)

```diff
-       get radius() {
-         return this._radius
-       }
-       set radius(PP) {
-         this._radius = PP, this._buildHeight()
-       }
-       get angle() {
-         return this._angle
-       }
-       set angle(PP) {
-         this._angle = PP, this._buildHeight()
-       }
-       _buildHeight() {
-         0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
-       }
-       constructor() {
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
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L1299-L4594` → after: `L218-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L218-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L218-L257) · [Before (L1299-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L1299-L4594)

```diff
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.directionRandomizer = RP, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = JP, this.radius = PP
-       }
-       startDirectionFunction(PP, JP, RP, AP) {
-         const fP = RP.position.subtract(PP.getTranslation()).normalize(),
-           SP = (0, vP.RandomRange)(0, this.directionRandomizer),
-           GP = (0, vP.RandomRange)(0, this.directionRandomizer),
-           lP = (0, vP.RandomRange)(0, this.directionRandomizer);
-         fP.x += SP, fP.y += GP, fP.z += lP, fP.normalize(), AP ? JP.Wk(fP) : sP.s.TransformNormalFromFloatsToRef(fP.x, fP.y, fP.z, PP, JP)
-       }
-       startPositionFunction(PP, JP, RP, AP) {
-         const fP = (0, vP.RandomRange)(0, 2 * Math.PI);
-         let SP;
-         this.emitFromSpawnPointOnly ? SP = 1e-4 : (SP = (0, vP.RandomRange)(0, this.heightRange), SP = 1 - SP * SP);
-         let GP = this._radius - (0, vP.RandomRange)(0, this._radius * this.radiusRange);
- ... (3280 more removed lines; see GitHub link above)
+           pt = arguments.length > 1 ? arguments[1] : void 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         const Rt = Array.isArray(pt) ? pt[0] : pt;
+         if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
+         const At = Lt._FormatMessage(Rt),
+           bt = this._Levels[tt],
+           Ut = Array.isArray(pt) ? pt.slice(1) : [];
+         bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
+         Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
+       }
+       static get LogCache() {
+         return Lt._LogCache
+       }
+       static ClearLogCache() {
+         Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L2)

```diff
- export const ids = [312];
+ export const ids = [311, 312];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L163` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L84) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L163)

```diff
-   45603: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP,
-       f: () => IP,
-       g: () => wP
-     });
-     var AP, fP = RP(41003),
-       sP = RP(40968);
-     ! function(PP) {
-       PP[PP.CW = 0] = "CW", PP[PP.CCW = 1] = "CCW"
-     }(AP || (AP = {}));
-     class SP {
-       static Interpolate(PP, JP, RP, AP, fP) {
-         if (0 === PP) return 0;
-         const sP = 1 - 3 * AP + 3 * JP,
-           SP = 3 * AP - 6 * JP,
- ... (144 more removed lines; see GitHub link above)
+   68405: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       RegisterShaderMaterial: () => Lt.d,
+       ShaderMaterial: () => Lt.o,
+       ShaderMaterialCreateFromSnippetAsync: () => Lt.f,
+       ShaderMaterialParse: () => Lt.m,
+       ShaderMaterialParseFromFileAsync: () => Lt.i,
+       ShaderMaterialParseFromSnippetAsync: () => Lt.j
+     });
+     var Lt = ht(45312);
+     (0, Lt.d)()
+   },
+   41955: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L165-L296` → after: `L86-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L86-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L86-L146) · [Before (L165-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L165-L296)

```diff
-         for (let RP = PP - 1, AP = 0; AP < PP; RP = AP++) JP += this._points[RP].x * this._points[AP].y - this._points[AP].x * this._points[RP].y;
-         return .5 * JP
-       }
-       getPoints() {
-         return this._points
-       }
-       getPointAtLengthPosition(PP) {
-         if (PP < 0 || PP > 1) return sP.o.Zero();
-         const JP = PP * this.length();
-         let RP = 0;
-         for (let AP = 0; AP < this._points.length; AP++) {
-           const PP = (AP + 1) % this._points.length,
-             fP = this._points[AP],
-             SP = this._points[PP].subtract(fP),
-             GP = SP.length() + RP;
-           if (JP >= RP && JP <= GP) {
- ... (116 more removed lines; see GitHub link above)
+         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
+       }
+       transform(tt) {
+         const pt = Rt._TmpMatrix;
+         tt.invertToRef(pt);
+         const ht = pt.m,
+           Lt = this.normal.x,
+           At = this.normal.y,
+           bt = this.normal.z,
+           Ut = this.d,
+           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
+           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
+           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
+           mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
+         return new Rt(Gt, et, kt, mt)
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L300` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L150) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L300)

```diff
-     var AP = RP(42702);
+     var Lt = ht(42964);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L333` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L183) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L333)

```diff
-             AP.e.Warn(lP.message)
+             Lt.c.Warn(Gt.message)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L339` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L189-L195) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L339)

```diff
-   42702: (PP, JP, RP) => {
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L362` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L223) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L362)

```diff
-         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
+         const pt = tt => tt < 10 ? "0" + tt : "" + tt,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L377` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/312.js#L238) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/312.js#L377)

```diff
-         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L18` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L10) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L18)

```diff
-   42851: (PP, JP, RP) => {
-     var AP = {
-       "./cape_cow_cream.png": 30397,
-       "./cape_cow_normal.png": 30401,
-       "./cape_creator_level1.png": 30408,
-       "./cape_creator_level2.png": 30415,
-       "./cape_creator_level3.png": 30424,
-       "./cape_gift.png": 30430,
-       "./cape_none.png": 30435,
-       "./cape_pig.png": 30442,
-       "./cape_sheep.png": 30451,
-       "./cape_super.png": 30459,
-       "./cape_super_inverted.png": 30464,
-       "./cape_youtuber.png": 30470
-     };
+   45643: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt,
+       d: () => At
+     });
+     var Lt = ht(2707),
+       Rt = ht(741);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L20-L22` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L12-L13) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L20-L22)

```diff
-     function fP(PP) {
-       var JP = sP(PP);
-       return RP(JP)
+     function At(tt, pt) {
+       return null !== tt.gameSource && (0, Lt.o)(pt, tt.gameSource)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L25-L30` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L16-L19) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L25-L30)

```diff
-     function sP(PP) {
-       if (!RP.o(AP, PP)) {
-         var JP = new Error("Cannot find module '" + PP + "'");
-         throw JP.code = "MODULE_NOT_FOUND", JP
-       }
-       return AP[PP]
+     function bt(tt, pt) {
+       if (null === tt.gameSource || "" === tt.gameSource || null === pt) return !0;
+       const ht = (0, Rt.j)(pt) ? (0, Rt.o)(pt) : null;
+       return null !== ht && At(tt, ht)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L36-L62` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L22) · [Before (L36-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L36-L62)

```diff
-   43232: (PP, JP, RP) => {
-     function AP(PP) {
-       return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
-     }
- 
-     function fP(PP) {
-       const JP = PP.particles;
-       return {
-         opts: {
-           texture: JP.texture,
-           capacity: JP.capacity,
-           minLifeTime: JP.minLifeTime,
-           maxLifeTime: JP.maxLifeTime,
-           minSize: JP.minSize,
-           maxSize: JP.maxSize,
-           minEmitPower: JP.minEmitPower,
- ... (11 more removed lines; see GitHub link above)
+   45621: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L72-L224` → after: `L26-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L26-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L26-L80) · [Before (L72-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L72-L224)

```diff
-     const AP = 130,
-       fP = {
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
- ... (137 more removed lines; see GitHub link above)
+     var Lt = ht(709),
+       Rt = ht(45626),
+       At = ht(40167);
+     async function bt(tt) {
+       const pt = await (0, Rt.m)({
+         Helmet: ht(42170),
+         Chestplate: ht(42176),
+         Gauntlets: ht(42192),
+         Leggings: ht(42178),
+         Boots: ht(42186)
+       } [Lt.d[tt]]);
+       try {
+         return (0, At.r)(pt)
+       } finally {
+         pt.close()
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L228` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L95) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L228)

```diff
-   43220: (PP, JP, RP) => {
+   45616: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L230-L233` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L97-L101) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L230-L233)

```diff
-       d: () => GP,
-       g: () => wP,
-       h: () => lP,
-       i: () => gP
+       b: () => bt,
+       f: () => Kt,
+       i: () => kt,
+       l: () => mt,
+       o: () => ft
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L235-L238` → after: `L103-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L103-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L103-L146) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L235-L238)

```diff
-     var AP = RP(151),
-       fP = RP(2951),
-       sP = RP(43223);
-     const SP = ["hat", "head"];
+     var Lt = ht(40156),
+       Rt = ht(45621),
+       At = ht(45626);
+     const bt = 396,
+       Ut = 1,
+       Gt = 2,
+       et = 3,
+       kt = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L240-L249` → after: `L148-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L148-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L148-L166) · [Before (L240-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L240-L249)

```diff
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = PP, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.Yp = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       constructor(tt, pt) {
+         var ht, bt, Ut, Gt;
+         let et = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = tt, this.onFailure = pt, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, At.v)(this, tt)
+         }, this.fetchFile = null !== (Ut = et.fetchFile) && void 0 !== Ut ? Ut : tt => (0, Lt.g)(tt), this.greyscaleArmour = null !== (Gt = et.greyscaleArmour) && void 0 !== Gt ? Gt : Rt.e
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+       }
+       glbWritten(tt, pt) {
+         this.glbWrittenImages.set(tt, Bt(pt))
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L251` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L168) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L251)

```diff
-       step(PP) {
+       setGlbImages(tt, pt) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L253-L264` → after: `L170-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L170-L181) · [Before (L253-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L253-L264)

```diff
-         const {
-           feet: RP,
-           heading: AP,
-           tuning: fP
-         } = PP, sP = Math.min(Math.max(PP.dt, 0), .1), {
-           pose: SP,
-           Yp: GP,
-           target: wP
-         } = this;
-         if (this.started && sP > 0) {
-           const PP = Math.hypot(RP[0] - this.lastFeet[0], RP[1] - this.lastFeet[1], RP[2] - this.lastFeet[2]);
-           this.speed += (PP / sP - this.speed) * Math.min(sP / .15, 1)
+         this.glbTakenCount.set(tt, (null !== (ht = this.glbTakenCount.get(tt)) && void 0 !== ht ? ht : 0) + 1), void 0 === pt ? this.glbImages.delete(tt) : this.glbImages.set(tt, pt);
+         const Lt = [];
+         for (const {
+             key: Rt
+           }
+           of this.loading.values()) Rt.kind === kt.Glb && Rt.word === tt && Lt.push(Rt);
+         for (let Rt = this.ready.length - 1; Rt >= 0; Rt--) {
+           const {
+             key: pt,
+             id: ht
+           } = this.ready[Rt];
+           pt.kind === kt.Glb && pt.word === tt && (this.ready.splice(Rt, 1), null !== ht && (this.answered.delete(ht), this.release(ht)), Lt.push(pt))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L266-L280` → after: `L183-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L183-L200) · [Before (L266-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L266-L280)

```diff
-         this.lastFeet[0] = RP[0], this.lastFeet[1] = RP[1], this.lastFeet[2] = RP[2];
-         const IP = this.speed > .3;
-         this.stillS = IP ? 0 : this.stillS + sP;
-         const jP = this.stillS >= .6 && !this.tricking(fP) ? "perched" : "flying";
-         "flying" === jP && "perched" === SP.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += sP, this.stepTrick(fP, "flying" === jP && IP && this.sinceTakeOffS >= .4, sP), SP.mode = jP, SP.moving = IP;
-         const vP = Math.sin(AP),
-           yP = Math.cos(AP);
-         "perched" === jP ? (gP(wP, RP, fP.perchOffset, vP, yP), wP[1] += PP.headTopY - RP[1]) : (gP(wP, RP, fP.followOffset, vP, yP), wP[1] += lP(fP, PP.timeS));
-         const {
-           pos: zP
-         } = SP, pP = Math.hypot(wP[0] - zP[0], wP[1] - zP[1], wP[2] - zP[2]);
-         if (!this.started || pP > 8 || "perched" === jP && (this.perchLocked || pP < .05)) this.perchLocked = this.started && "perched" === jP, zP[0] = wP[0], zP[1] = wP[1], zP[2] = wP[2], GP[0] = GP[1] = GP[2] = 0;
-         else {
-           const PP = fP.followStiffness;
-           for (let JP = 0; JP < 3; JP++) GP[JP] += (PP * PP * (wP[JP] - zP[JP]) - 2 * PP * GP[JP]) * sP, zP[JP] += GP[JP] * sP
+         this.loadAgain(Lt)
+       }
+       onEvent(tt) {
+         if (this.Wr) return;
+         const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+         for (let ht = 0; ht + 8 <= tt.byteLength; ht += 8) {
+           const tt = pt.getUint8(ht),
+             Lt = pt.getUint32(ht + 4, !0);
+           if (tt === et) {
+             this.answered.delete(Lt), this.release(Lt);
+             continue
+           }
+           const Rt = {
+             kind: pt.getUint8(ht + 1),
+             index: pt.getUint8(ht + 2),
+             word: Lt
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L286-L287` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L203-L210) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L286-L287)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       reload(tt, pt) {
+         const ht = ht => tt.includes(ht.kind) && (void 0 === pt || pt(ht)),
+           Lt = new Map;
+         for (const Rt of this.answered.values()) ht(Rt) && Lt.set(it(Rt), Rt);
+         for (const [Rt, {
+             key: At
+           }] of this.loading) ht(At) && Lt.set(Rt, At);
+         this.loadAgain(Lt.values())
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L289-L290` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L213) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L289-L290)

```diff
-       tricking(PP) {
-         return void 0 !== PP.trick && this.trickS < PP.trick.lengthS
+       loadAgain(tt) {
+         for (const pt of tt) this.loading.delete(it(pt)), this.want(pt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L292-L298` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L215-L220) · [Before (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L292-L298)

```diff
-       stepTrick(PP, JP, RP) {
-         var AP;
-         this.trickS += RP;
-         const {
-           trick: fP
-         } = PP;
-         fP && void 0 !== (null === (AP = PP.clips) || void 0 === AP ? void 0 : AP.trick) && JP && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(fP)), this.untilTrickS -= RP, this.untilTrickS <= 0 && !this.tricking(PP) && (this.trickS = 0, this.untilTrickS = … [truncated]
+       drain(tt) {
+         if (null !== tt)
+           for (; this.ready.length > 0;) {
+             if (!tt(bt, 0, this.ready[0].record)) return;
+             this.ready.shift()
+           }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L300-L305` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L225) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L300-L305)

```diff
-       trickGap(PP) {
-         let {
-           minGapS: JP,
-           maxGapS: RP
-         } = PP;
-         return JP + (RP - JP) * this.random()
+       dispose() {
+         this.Wr = !0, this.loading.clear(), this.ready.length = 0;
+         for (const tt of this.answered.keys()) this.release(tt);
+         this.answered.clear()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L307-L308` → after: `L227-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L227-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L227-L300) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L307-L308)

```diff
-       xP(PP, JP) {
-         return "perched" === PP ? this.perchLocked ? "perch" : "land" : this.tricking(JP) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       want(tt) {
+         const pt = it(tt);
+         if (this.loading.has(pt)) return;
+         const ht = {
+           key: tt
+         };
+         this.loading.set(pt, ht), this.loadKey(tt).then((Lt => {
+           this.Wr || this.loading.get(pt) !== ht ? this.release(Lt.id) : (this.loading.delete(pt), this.answered.set(Lt.id, tt), this.ready.push({
+             record: ot(tt, Tt, Lt),
+             key: tt,
+             id: Lt.id
+           }))
+         }), (Lt => {
+           if (this.Wr || this.loading.get(pt) !== ht) return;
+           this.loading.delete(pt), this.onFailure({
+             key: tt,
+ ... (58 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L312-L324` → after: `L304-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L304-L310) · [Before (L312-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L312-L324)

```diff
-     function lP(PP, JP) {
-       return PP.bobAmplitude * Math.sin(2 * Math.PI * PP.bobHz * JP)
-     }
- 
-     function wP(PP, JP) {
-       let RP = sP.h;
-       for (const GP of SP) {
-         const SP = PP[GP];
-         if (void 0 === SP) continue;
-         const lP = (0, AP.b)(sP.e[GP], SP);
-         void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
-       }
-       return (RP - sP.h) / 64
+     function it(tt) {
+       let {
+         kind: pt,
+         index: ht,
+         word: Lt
+       } = tt;
+       return `${pt}:${ht}:${Lt}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L328-L333` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L314-L317) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L328-L333)

```diff
-       var RP;
-       const AP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.attachments) && void 0 !== RP ? RP : [];
-       return AP.length > 0 && AP.every((PP => {
-         var RP, AP;
-         return null !== (RP = null === (AP = PP.hideOnArmourPartsEquip) || void 0 === AP ? void 0 : AP.some(JP)) && void 0 !== RP && RP
-       }))
+       if (null === tt) throw new At.e("fetch", `no URL for image ${it(pt)}`, {
+         cause: null
+       });
+       return tt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L336-L338` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L320-L324) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L336-L338)

```diff
-     function gP(PP, JP, RP, AP, fP) {
-       const [sP, SP, GP] = RP;
-       PP[0] = JP[0] + sP * fP + GP * AP, PP[1] = JP[1] + SP, PP[2] = JP[2] - sP * AP + GP * fP
+     function ot(tt, pt, ht) {
+       var Lt, Rt, At;
+       const bt = new Uint8Array(16),
+         Ut = new DataView(bt.buffer);
+       return Ut.setUint8(0, tt.kind), Ut.setUint8(1, tt.index), Ut.setUint8(2, pt), Ut.setUint32(4, tt.word, !0), Ut.setUint32(8, null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== Lt ? Lt : 0, !0), Ut.setUint16(12, Math.min(null !== (Rt = null === ht ||  … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L340-L347` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L326-L328) · [Before (L340-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L340-L347)

```diff
-   },
-   42917: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
-     });
-     var AP = RP(467),
-       fP = RP.n(AP);
-     const sP = [0, 0, 0];
+     const It = 1179937895,
+       Qt = 1313821514,
+       Yt = 5130562;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L349-L351` → after: `L330-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L330-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L330-L351) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L349-L351)

```diff
-     function SP(PP, JP, RP, AP, SP, GP) {
-       const lP = AP ? PP.cameraRotationOffset : fP().ZERO;
-       fP().set(sP, SP[0], SP[1], 0), fP().zp(sP, sP, fP().ZERO, PP.ng + PP.Zp[2] + lP[2]), fP().fp(sP, sP, fP().ZERO, RP + PP.Zp[0] + lP[0]), fP().gp(sP, sP, fP().ZERO, JP + PP.Zp[1] + lP[1]), fP().add(GP, GP, sP)
+     function Bt(tt) {
+       var pt;
+       const ht = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+       if (tt.byteLength < 20 || ht.getUint32(0, !0) !== It || ht.getUint32(16, !0) !== Qt) return [];
+       let Lt, Rt = 20 + ht.getUint32(12, !0);
+       try {
+         Lt = JSON.parse((new TextDecoder).decode(tt.subarray(20, Rt)))
+       } catch {
+         return []
+       }
+       for (; Rt + 8 <= tt.byteLength && ht.getUint32(Rt + 4, !0) !== Yt;) Rt += 8 + ht.getUint32(Rt, !0);
+       const At = null !== (pt = Lt.images) && void 0 !== pt ? pt : [];
+       if (0 === At.length || Rt + 8 > tt.byteLength) return At.map((() => null));
+       const bt = tt.subarray(Rt + 8, Math.min(tt.byteLength, Rt + 8 + ht.getUint32(Rt, !0)));
+       return At.map((tt => {
+         var pt, ht, Rt;
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L354)

```diff
-   43205: (PP, JP, RP) => {
+   45524: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L358-L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L358-L359)

```diff
-     var AP = RP(40965),
-       fP = RP(41791);
+     var Lt = ht(39684),
+       Rt = ht(2795);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L361-L366` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L361-L362) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L361-L366)

```diff
-     function sP(PP, JP) {
-       var RP;
-       PP.blendMode = JP.blendMode, PP.minLifeTime = JP.minLifeTime, PP.maxLifeTime = JP.maxLifeTime, PP.minSize = JP.minSize, PP.maxSize = JP.maxSize, PP.minEmitPower = JP.minEmitPower, PP.maxEmitPower = JP.maxEmitPower;
-       const sP = null !== (RP = JP.gravity) && void 0 !== RP ? RP : [0, 0, 0];
-       PP.gravity = new AP.Cy(sP[0], sP[1], sP[2]);
-       for (const AP of JP.colorGradients) PP.addColorGradient(AP.timeFraction, (0, fP.h)(AP.minColor), AP.maxColor ? (0, fP.h)(AP.maxColor) : void 0)
+     function At() {
+       (0, Rt.e)() && (0, Lt.j)()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L369` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L365) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L369)

```diff
-   42771: (PP, JP, RP) => {
+   45628: (tt, pt, ht) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L371-L376` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L367-L370) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L371-L376)

```diff
-       e: () => ZP,
-       h: () => TP,
-       k: () => DP,
-       l: () => aP,
-       o: () => YP,
-       q: () => HP
+       b: () => kt,
+       c: () => At,
+       g: () => mt,
+       i: () => bt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L378-L395` → after: `L372-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L372-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L372-L429) · [Before (L378-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L378-L395)

```diff
-     var AP = RP(445),
-       fP = RP(42790),
-       sP = RP(4968),
-       SP = RP(4977),
-       GP = RP(42776),
-       lP = RP(42782),
-       wP = RP(16),
-       IP = RP(127),
-       gP = RP(5123),
-       jP = RP(115),
-       vP = RP(825),
-       yP = RP(36),
-       zP = RP(1020),
-       pP = RP(5724),
-       xP = RP(814);
-     const LP = {
- ... (2 more removed lines; see GitHub link above)
+     var Lt = ht(45616),
+       Rt = ht(40156);
+     const At = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(tt) {
+         this.change((() => {
+           this.page = tt
+         }))
+       }
+       setSessionFiles(tt) {
+         const pt = void 0 !== this.session && void 0 === tt;
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L398-L448` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L432-L433) · [Before (L398-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L398-L448)

```diff
-     function HP(PP) {
-       var JP;
-       const RP = null !== (JP = IP.currentUrl.getSearchParam(PP)) && void 0 !== JP ? JP : yP.h.getItem(PP);
-       return null === RP || void 0 === RP || "" === RP ? null : "0" !== RP && "false" !== RP && !1 !== RP && 0 !== RP
-     }
-     async function ZP(PP, JP) {
-       (0, sP.y)(null);
-       const RP = (0, SP.r)((0, SP.o)(JP.useWebGpu, !0));
-       (0, jP.setWebGpuRequested)("lite" === RP.requested && (0, jP.getWebGpuSupported)());
-       const GP = (0, SP.i)(RP.source);
-       null !== GP && console.info(`Renderer: ${RP.requested} from ${GP}`), null !== RP.fallbackReason && console.warn(`Renderer: ${RP.fallbackReason}`);
-       let IP = RP.fallbackReason;
-       if ("webgl2" !== RP.choice) {
-         const GP = await async function(PP, JP, RP, SP) {
-           const GP = await (0, jP.probeWebGpuAdapter)();
-           if ("usable" !== GP) return (0, jP.setWebGpuFallbackReason)(GP), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
- ... (35 more removed lines; see GitHub link above)
+     function bt(tt, pt) {
+       return {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L450-L453` → after: `L435-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L435-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L435-L448) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L450-L453)

```diff
-         choice: "webgl2",
-         fallbackReason: IP
-       }), wP.e.followGameGpu(null), {
-         lite: null
+         armourAtlasUrl: () => {
+           var ht, Lt;
+           return null !== (ht = null === (Lt = pt()) || void 0 === Lt ? void 0 : Lt.armourAtlasUrl()) && void 0 !== ht ? ht : tt.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: ht => Gt(pt(), (tt => tt.LIFEFORM_ATLAS_PATHS[ht]), (() => tt.lifeformAtlasUrl(ht))),
+         groupAtlasUrl: ht => Gt(pt(), (tt => tt.GROUP_ATLAS_PATHS[ht]), (() => tt.groupAtlasUrl(ht))),
+         particleItemUrl: Lt => et(pt(), (async () => {
+           const tt = await ht.e(49).then((() => ht(58824))).catch((() => null));
+           return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(Lt)) || null
+         }), (() => tt.particleItemUrl(Lt))),
+         blockImageUrl: ht => et(pt(), (async () => {
+           var tt, pt;
+           return null !== (tt = null === (pt = await Ut()) || void 0 === pt ? void 0 : pt.blockImageName(ht)) && void 0 !== tt ? tt : null
+         }), (() => tt.blockImageUrl(ht)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L458-L468` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L453) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L458-L468)

```diff
-       return Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57595)))
-     }
-     async function DP() {
-       return (await nP()).createSceneParticleSystem
-     }
-     async function TP() {
-       Promise.all([RP.e(324), RP.e(666)]).then((() => RP(57685))).then((PP => {
-         PP.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [PP, JP] = await Promise.all([nP(), Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57694))), Promise.all([RP.e(324), RP.e(3 … [truncated]
-       return (0, GP.d)(JP.SkyMaterial), PP.default
+       return (0, Rt.n)().catch((() => null))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L471-L478` → after: `L456-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L456-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L456-L471) · [Before (L471-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L471-L478)

```diff
-     function hP(PP) {
-       return "lite" === (0, SP.r)((0, SP.o)(PP, !1)).choice && (0, jP.getWebGpuSupported)() && !yP.h.getItem(xP.G)
-     }
- 
-     function aP(PP) {
-       hP(PP) || TP().catch((PP => {
-         console.warn("Failed to prefetch noa's Babylon backend.", PP)
-       }))
+     function Gt(tt, pt, ht) {
+       return et(tt, (async () => {
+         var tt;
+         const ht = await Ut(),
+           Lt = null === ht ? null : pt(ht),
+           Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.slice(Lt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
+         return "Player_Atlas" === Rt ? null : Rt
+       }), ht)
+     }
+     async function et(tt, pt, ht) {
+       if (null !== tt) {
+         const ht = await pt(),
+           Lt = null === ht ? null : tt.textureUrl(ht);
+         if (null !== Lt) return Lt
+       }
+       return ht()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L482-L485` → after: `L476-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L476-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L476-L485) · [Before (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L482-L485)

```diff
-       (0, pP.i)((() => {
-         hP(PP) ? (0, sP.l)().load().catch((PP => {
-           console.warn("Failed to prefetch the Lite renderer.", PP)
-         })) : aP(PP)
+       const pt = [Lt.i.ArmourAtlas, Lt.i.LifeformAtlas, Lt.i.GroupAtlas, Lt.i.BlockImage, Lt.i.Particle];
+       tt.reload(pt, (tt => {
+         switch (tt.kind) {
+           case Lt.i.Particle:
+             return tt.index === Lt.l.Item;
+           case Lt.i.LifeformAtlas:
+             return tt.word !== kt;
+           default:
+             return !0
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L489)

```diff
-   42782: (PP, JP, RP) => {
+   45546: (tt, pt, ht) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L492` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L492-L494) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L492)

```diff
-       e: () => SP
+       f: () => Ut,
+       g: () => Rt,
+       i: () => At
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L494-L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L496) · [Before (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L494-L496)

```diff
-     var AP = RP(16),
-       fP = RP(37023),
-       sP = RP(5123);
+     const Lt = 1e3;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L498-L500` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L498-L501) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L498-L500)

```diff
-     function SP(PP) {
-       var JP;
-       return null !== (JP = PP.parentElement) && void 0 !== JP ? JP : PP
+     function Rt() {
+       Gt((() => {
+         window.location.reload()
+       }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L503-L507` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L504-L505) · [Before (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L503-L507)

```diff
-     function GP(PP, JP) {
-       if (PP.clientWidth <= 0 || PP.clientHeight <= 0 || fP.d.isHeld()) return null;
-       const RP = (0, sP.n)(),
-         [SP, GP] = JP.size(RP);
-       return (0, sP.t)(SP, GP, RP, AP.e.get("clientEscMenuOptions").pixelScale)
+     function At() {
+       return new Promise((() => {}))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L518-L519` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L509-L511) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L518-L519)

```diff
-       let JP = 0;
-       return PP > 5 && (JP = .12 * Math.min(PP - 5, 15), PP > 20 && (JP += .01 * (PP - 20))), 1.4 + JP
+       Gt((() => {
+         window.location.replace(tt(window.location.href))
+       }))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L542-L550` → after: `L515-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L515-L522) · [Before (L542-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L542-L550)

```diff
-       return !1 !== PP && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
-     }
- 
-     function IP(PP, JP) {
-       return null !== PP && void 0 !== PP ? PP : JP
-     }
- 
-     function gP(PP, JP, RP) {
-       return JP && !RP ? Math.max(1, PP / lP) : 1
+       Promise.resolve().then((() => ht(111))).then((pt => {
+         let {
+           currentUrl: ht
+         } = pt;
+         bt((() => ht.mergeSearchParamsInto(tt)))
+       }), (() => {
+         bt((() => tt))
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L556-L617` → after: `L526-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L526-L538) · [Before (L556-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L556-L617)

```diff
-       const JP = PP.camera,
-         RP = Math.min(JP.ePP, JP.VPP),
-         AP = 0 !== RP ? JP.AJP() : PP.pY.FPP(JP.NPP).sJP,
-         fP = RP * PP.bloxd.GJP(PP.gM),
-         SP = JP.xJP();
-       for (let sP = 0; sP < 3; sP++) vP[sP] = AP[sP] - SP[sP] * fP;
-       return (0, sP.b)(JP, JP.heading, JP.pitch, 0 !== RP, PP.og.iJP().WJP, vP), vP
-     }
- 
-     function zP(PP, JP, RP, fP) {
-       const sP = PP.pY.tfP(RP),
-         SP = sP.offset;
-       SP[0] = SP[1] = SP[2] = 0;
-       const GP = PP.pY.tfP(JP);
-       if (fP || !GP || !sP.mesh.isEnabled() || !sP.mesh.isVisible) return 1;
-       const lP = PP.pY.FPP(RP).sJP,
- ... (46 more removed lines; see GitHub link above)
+       null !== window.onbeforeunload ? Promise.resolve().then((() => ht(2169))).then((pt => {
+         let {
+           prepareForUnloadWithoutConfirmation: ht
+         } = pt;
+         try {
+           ht()
+         } catch (Lt) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Lt), window.onbeforeunload = null
+         }
+         tt()
+       }), (() => {
+         window.onbeforeunload = null, tt()
+       })) : tt()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L620` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L541) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L620)

```diff
-   42845: (PP, JP, RP) => {
+   45518: (tt, pt, ht) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L622` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L543-L544) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L622)

```diff
-       b: () => jP
+       c: () => et,
+       f: () => kt
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L624-L648` → after: `L546-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L546-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L546-L556) · [Before (L624-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L624-L648)

```diff
-     var AP = RP(41101),
-       fP = RP(41215),
-       sP = RP(41199),
-       SP = RP(41113),
-       GP = RP(41104);
- 
-     function lP(PP) {
-       return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, GP.C)(PP, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, GP.C)(PP, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
- ... (9 more removed lines; see GitHub link above)
+     var Lt = ht(39718),
+       Rt = ht(45494),
+       At = ht(6240),
+       bt = ht(969),
+       Ut = ht(39987),
+       Gt = ht(45524);
+     async function et(tt, pt) {
+       return await Promise.all([(0, At.g)(void 0, !0), (0, bt.j)()]), (0, Gt.e)(), (0, Lt.n)(tt, Rt.f, {
+         ...pt,
+         memoryMaximumBytes: (0, Ut.p)()
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L650-L652` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L558-L559) · [Before (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L650-L652)

```diff
- 
-     function IP(PP) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     async function kt() {
+       return await (0, At.g)(void 0, !0), (0, Lt.q)((0, Ut.p)())
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L697` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L562) · [Before (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L697)

```diff
-   42717: (PP, JP, RP) => {
+   45558: (tt, pt, ht) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L700` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L565-L569) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L700)

```diff
-       i: () => gP
+       g: () => Tt,
+       j: () => ot,
+       k: () => Qt,
+       m: () => It,
+       n: () => Bt
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L702-L731` → after: `L571-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L571-L584) · [Before (L702-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L702-L731)

```diff
-     var AP = RP(41101),
-       fP = RP(41199),
-       sP = RP(41104),
-       SP = RP(41113);
-     const GP = "bloxdTextLodBias",
-       lP = [{
-         name: GP,
-         type: "float"
-       }],
-       wP = "bloxdTextSample",
-       IP = {
-         planes: -.5,
-         boards: -.5
-       },
-       gP = {
-         name: "TextSampler",
- ... (14 more removed lines; see GitHub link above)
+     var Lt = ht(833),
+       Rt = ht(22),
+       At = ht(26),
+       bt = ht(5336),
+       Ut = ht(1526),
+       Gt = ht(37345),
+       et = ht(938),
+       kt = ht(97),
+       mt = ht(826);
+ 
+     function Tt() {
+       var tt;
+       const pt = (0, bt.N)(),
+         ht = function(tt, pt) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L733-L734` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L586-L588) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L733-L734)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${RP} {\n\t\t\t\t\t${(0,sP.C)(JP,"vec4","texel",AP)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,sP … [truncated]
-             [(0, sP.F)(JP)]: `baseColor = ${SP};`
+             sampleCount: tt.antiAliasing ? 4 : 1,
+             n: (0, bt.D)(tt.pixelScale, pt),
+             pixelated: (0, bt.z)(tt.pixelSmoothing)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L736-L747` → after: `L590-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L590-L594) · [Before (L736-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L736-L747)

```diff
-         }
-       };
-     (0, SP.l)(gP)
-   },
-   42776: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => wP,
-       d: () => GP,
-       f: () => lP
-     });
-     var AP = RP(41252),
-       fP = RP(41131);
+         }(Rt.b.get("clientEscMenuOptions"), pt);
+       return ht.sampleCount > 1 && (0, Gt.d)() && (ht.sampleCount = 1), ht.n = null !== (tt = (0, Gt.t)()) && void 0 !== tt ? tt : ht.n, Lt.f.includes((0, kt.getSoftwareRenderer)()) && (ht.sampleCount = 1, ht.n = Math.max(ht.n, (0, bt.D)(mt.o.pixelScale, pt))), ht
+     }
+     let Ot = null,
+       rt = null;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L751-L898` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L598-L599) · [Before (L751-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L751-L898)

```diff
-     function GP(PP) {
-       SP = PP
-     }
- 
-     function lP(PP) {
-       if (!SP) throw new Error("No SkyMaterial: WebGL2's backend installs it");
-       return new SP("sky", PP)
-     }
- 
-     function wP(PP, JP, RP) {
-       if (!(0, AP.f)(PP)) return void PP.material.forceCompilation(PP, JP);
-       const SP = () => {
-         if (PP.qm()) return void sP.delete(PP);
-         const AP = (0, fP.eb)(PP.material);
-         if (![null === AP || void 0 === AP ? void 0 : AP.diffuseTexture, null === AP || void 0 === AP ? void 0 : AP.opacityTexture, null === AP || void 0 === AP ? void 0 : AP.emissiveTexture, null === AP || void 0 === AP ? void 0 : AP.reflectionTexture].every((PP => !PP || RP.pre … [truncated]
-         sP.delete(PP), JP()
- ... (132 more removed lines; see GitHub link above)
+     function it() {
+       for (const tt of ft) tt()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L901-L905` → after: `L602-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L602-L605) · [Before (L901-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L901-L905)

```diff
-     function CP(PP) {
-       const JP = Object.keys(PP).length;
-       return {
-         width: dP.EFFECT_ICON_SIZE * JP,
-         height: JP > 0 ? dP.EFFECT_ICON_SIZE : 0
+     function qt() {
+       if (null === Ot) {
+         const tt = document.createElement("div");
+         tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), rt = tt, Ot = new bt.e(tt, it)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L910-L918` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L611-L613) · [Before (L910-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L910-L918)

```diff
-       return PP && void 0 !== PP.str
-     }
- 
-     function UP(PP) {
-       return PP && "object" === typeof PP && "icon" in PP && !("mainRGB" in PP)
-     }
- 
-     function tP(PP) {
-       return PP && "object" === typeof PP && "mainRGB" in PP
+       const pt = (0, bt.n)(),
+         [ht, Lt] = qt().size(pt);
+       return (0, bt.i)(ht, Lt, pt, tt.n)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L922-L924` → after: `L617-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L617-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L617-L622) · [Before (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L922-L924)

```diff
-       var JP, RP;
-       const AP = null !== (JP = MP(PP) ? null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize : void 0) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
-       return KP.text(Number(AP.replace("px", "")))
+       var pt, ht, Lt, Rt;
+       const At = (0, bt.n)(),
+         [Gt, et] = qt().size(At);
+       if (Gt <= 0 || et <= 0) return null;
+       const kt = (0, bt.i)(Gt, et, At, Tt().n);
+       return (0, bt.h)(tt, kt), tt.style.left = `${null!==(pt=null===(ht=Kt)||void 0===ht?void 0:ht.rect.left)&&void 0!==pt?pt:0}px`, tt.style.top = `${null!==(Lt=null===(Rt=Kt)||void 0===Rt?void 0:Rt.rect.top)&&void 0!==Lt?Lt:0}px`, (0, Ut.Y)(tt.style, Kt), kt
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L928-L930` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L626) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L928-L930)

```diff
-       var JP;
-       const RP = null !== (JP = Object.hasOwn(kP.b, PP) ? kP.b[PP] : null) && void 0 !== JP ? JP : (0, lP.b)(PP, (0, lP.j)(PP));
-       return RP || console.warn(`Unknown rank icon "${PP}" \u2014 not in the bundled Font Awesome subset.`), RP
+       Kt = tt, qt(), (0, Ut.P)(rt.style, tt, ""), it()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L933-L934` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L629-L630) · [Before (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L933-L934)

```diff
-     function EP(PP) {
-       return tP(PP) ? "" : uP(PP)
+     function Yt(tt, pt) {
+       tt.style.imageRendering = (0, bt.O)(pt.pixelated)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L937-L943` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L633-L640) · [Before (L937-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L937-L943)

```diff
-     function uP(PP) {
-       if (!MP(PP)) return "";
-       if ("string" === typeof PP.str) return PP.str;
-       if ("translationKey" in PP.str) {
-         const JP = fP.g.get().getCurrentLanguageCode(),
-           RP = (0, AP.q)(PP.str.params, aP.b.shown);
-         return (0, AP.x)(JP, PP.str.translationKey, RP)
+     function Bt(tt, pt) {
+       const ht = (0, At.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Yt(tt, Tt()), pt()
+         })),
+         Lt = (0, Gt.G)(pt),
+         Rt = (0, et.l)(pt);
+       return qt(), ft.add(pt), () => {
+         ht(), Lt(), Rt(), ft.delete(pt)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L947-L957` → after: `L643-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L643-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L643-L654) · [Before (L947-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L947-L957)

```diff
- 
-     function PJ(PP, JP) {
-       if ((0, TP.J)(PP) || 0 === PP.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let RP = 0;
-       for (const SP of PP) {
-         const PP = gJ(SP);
-         RP = Math.max(RP, PP)
+   },
+   45635: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At
+     });
+     var Lt = ht(45643),
+       Rt = ht(45628);
+     const At = new class {
+       constructor(tt) {
+         this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
+           this.release()
+         }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L959-L969` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L656-L661) · [Before (L959-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L959-L969)

```diff
-       const AP = RP + dP.VERTICAL_PADDING,
-         fP = [];
-       let sP = 0;
-       sP += AJ(void 0, PP[0]);
-       for (let SP = 0; SP < PP.length; SP++) {
-         const RP = PP[SP],
-           AP = {
-             x: sP,
-             width: 0
-           };
-         sP += JJ(RP, JP), sP += AJ(RP, PP[SP + 1]), AP.width = sP - AP.x, fP.push(AP)
+       setGame(tt) {
+         if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const pt = this.inGame();
+         if (this.game = tt, this.update(), this.inGame() !== pt)
+           for (const ht of this.gameListeners) ht()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L971-L974` → after: `L663-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L663-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L663-L712) · [Before (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L971-L974)

```diff
-       return {
-         width: sP,
-         height: AP,
-         sizeCache: fP
+       inGame() {
+         return void 0 !== this.game
+       }
+       onGameChange(tt) {
+         return this.gameListeners.add(tt), () => {
+           this.gameListeners.delete(tt)
+         }
+       }
+       unwantedLeave(tt) {
+         tt && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
+       }
+       rejoinHold() {
+         return this.hold
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L977-L1004` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L715-L718) · [Before (L977-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L977-L1004)

```diff
- 
-     function JJ(PP, JP) {
-       if (UP(PP)) return gJ(PP);
-       if (tP(PP)) return PP.icon === SP.j ? GP.e + dP.HORIZONTAL_PADDING : function(PP) {
-         const JP = VP(PP);
-         if (!JP) return BP;
-         const [RP, AP] = JP.icon;
-         return BP * (RP / AP)
-       }(PP.icon) + dP.HORIZONTAL_PADDING;
-       const RP = bP(PP);
-       return function(PP, JP, RP) {
-         return RP.font = JP, RP.measureText(PP).width
-       }(uP(PP), RP, JP)
-     }
- 
-     function RJ(PP) {
- ... (12 more removed lines; see GitHub link above)
+     async function Gt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.J,
+         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Tt(await et(tt, pt), "string" === typeof tt ? tt : null, ht)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1006-L1014` → after: `L720-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L720-L727) · [Before (L1006-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1006-L1014)

```diff
-     const SJ = () => 0;
- 
-     function GJ(PP, JP, RP, AP, fP) {
-       let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
-       JP += AJ(void 0, PP[0]);
-       for (let SP = 0; SP < PP.length; SP++) {
-         const GP = PP[SP],
-           lP = lJ(GP, JP, RP, AP, fP, void 0, sP);
-         JP += 0 === lP ? 0 : lP + AJ(GP, PP[SP + 1])
+     async function et(tt, pt) {
+       if ("string" !== typeof tt) return tt;
+       try {
+         return await pt(tt)
+       } catch (ht) {
+         throw new Ut("fetch", tt, {
+           cause: ht
+         })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1018-L1110` → after: `L732-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L732-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L732-L746) · [Before (L1018-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1018-L1110)

```diff
-     function lJ(PP, JP, RP, AP, fP, lP) {
-       var vP;
-       let yP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SJ;
-       if (UP(PP)) {
-         const AP = gJ(PP);
-         return function(PP, JP, RP, AP, fP) {
-           var SP;
-           let GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
-           const lP = (0, jP.h)(fP);
-           RP += dP.VERTICAL_PADDING / 2;
-           const vP = GP(),
-             yP = (0, OP.m)(PP.icon),
-             zP = (0, FP.i)(PP.icon);
-           if (zP) {
-             var pP;
-             const fP = null !== (pP = (0, sP.ic)(PP.style)) && void 0 !== pP ? pP : "white";
- ... (77 more removed lines; see GitHub link above)
+     function mt(tt) {
+       kt = tt
+     }
+     async function Tt(tt, pt, ht) {
+       const Lt = kt,
+         Rt = null === Lt ? 0 : performance.now();
+       let At, bt = 0;
+       try {
+         const pt = new Blob([tt.slice()], {
+             type: "image/png"
+           }),
+           Rt = createImageBitmap(pt, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: ht
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1112-L1115` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L748-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L748-L752) · [Before (L1112-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1112-L1115)

```diff
-           qP[PP.icon] = TP, TP.onload = () => {
-             xP(TP), (0, ZP.k)(fP)
-           }
-         }(PP, JP, RP, AP, fP, yP), AP
+         bt = null === Lt ? 0 : performance.now(), At = await Rt
+       } catch (Gt) {
+         throw new Ut("decode", null !== pt && void 0 !== pt ? pt : `${tt.byteLength} bytes`, {
+           cause: Gt
+         })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1117-L1140` → after: `L754-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L754-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L754-L765) · [Before (L1117-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1117-L1140)

```diff
-       const zP = (0, jP.h)(fP);
-       if (tP(PP)) {
-         const fP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP);
-         return function(PP, JP, RP, AP, fP, sP) {
-           var lP, wP;
-           if (PP.icon === SP.j) {
-             const PP = sP;
-             return void(0, GP.g)(PP, JP, RP, AP, fP, ((JP, RP, AP, fP, sP, SP) => {
-               NP(PP, JP, RP, AP, fP, sP, SP, dP.TEXT_SHADOW_WIDTH)
-             }))
-           }
-           sP.fillStyle = PP.mainRGB, sP.fillRect(JP, RP, AP, fP);
-           const IP = VP(PP.icon);
-           if (!IP) return;
-           const gP = (null === (lP = PP.nameTag) || void 0 === lP ? void 0 : lP.iconRGB) || "white",
-             jP = (null === (wP = PP.nameTag) || void 0 === wP ? void 0 : wP.iconShadowRGB) || "black",
- ... (8 more removed lines; see GitHub link above)
+       if (null !== Lt) try {
+         Lt({
+           url: pt,
+           bytes: tt.byteLength,
+           width: At.width,
+           height: At.height,
+           startMs: Rt,
+           returnedMs: bt,
+           resolvedMs: performance.now()
+         })
+       } catch (et) {
+         console.warn("an image decode listener threw", et)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1142-L1155` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L767) · [Before (L1142-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1142-L1155)

```diff
-       const pP = uP(PP);
-       if (0 === pP.length) return 0;
-       const xP = bP(PP);
-       zP.font = xP;
-       const LP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP),
-         HP = MP(PP) && null !== (vP = (0, sP.ic)(PP.style)) && void 0 !== vP ? vP : "white";
-       let nP = RP + AP;
-       return nP -= dP.VERTICAL_PADDING, nP += MP(PP) ? 5 : 0,
-         function(PP, JP, RP, AP, fP, sP, SP) {
-           let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : dP.TEXT_SHADOW_WIDTH;
-           for (const lP of [-1, 1])
-             for (const fP of [-1, 1]) wJ(SP, PP, JP + GP * lP, RP + GP * fP, AP, sP);
-           wJ(SP, PP, JP, RP, AP, fP)
-         }(pP, JP, nP, xP, HP, "black", zP), LP
+       return At
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1157-L1161` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L769-L775) · [Before (L1157-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1157-L1161)

```diff
- 
-     function wJ(PP, JP, RP, AP, fP, sP) {
-       PP.font = fP, PP.fillStyle = sP, PP.fillText(JP, RP, AP)
-     }
-     const IJ = ["Gun"];
+     let Ot = null;
+     const rt = new Map;
+     let ft = 1;
+     const Kt = new Map,
+       it = new Map,
+       qt = new Map;
+     let ot = null;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1164-L1167` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L778-L782) · [Before (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1164-L1167)

```diff
-       if (MP(PP) || UP(PP)) {
-         var JP, RP;
-         const AP = null !== (JP = null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
-         return Number(AP.replace("px", "")) || dP.DEFAULT_FONT_SIZE
+       var pt;
+       if (Ot = tt, null !== tt) {
+         null === (pt = tt.eUt) || void 0 === pt || pt.call(tt, Bt);
+         for (const [pt, ht] of rt) Qt(tt, pt, ht);
+         rt.clear()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1173-L1220` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L787) · [Before (L1173-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1173-L1220)

```diff
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const SP = PP.og.YM(),
-         GP = (0, ZP.f)(PP, `${RP}Tex`, AP, fP, {
-           mipped: vP.d.nearestLinearMipLinear,
-           unmipped: vP.d.nearestLinearMipNearest
-         }),
-         lP = (0, yP.o)(PP.og, RP, (0, zP.h)({
-           width: 1,
-           height: 1
-         }));
-       lP.metadata = new PP.og.Sp, lP.metadata[pP.G] = !0, lP.billboardMode = xP.d.BILLBOARDMODE_ALL, lP.renderingGroupId = LP.b;
-       const wP = PP.pY.add([0, 0, 0], 1, 1, lP, [0, 0, 0]);
-       let IP;
-       PP.pY.oV(wP, PP.pY.names.eT, {
- ... (32 more removed lines; see GitHub link above)
+       Kt.has(pt) && void 0 !== tt.OUt ? tt.OUt(pt, ht) : tt.kUt(pt, ht)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1224-L1252` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L791) · [Before (L1224-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1224-L1252)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const fP = (0, LP.k)(JP, RP, AP);
-       return PP.renderingGroupId = fP ? LP.b : LP.d, fP
-     }
-   },
-   42711: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => wP,
-       f: () => SP,
-       h: () => lP,
-       k: () => GP
-     });
-     var AP = RP(41148),
-       fP = RP(41131),
-       sP = RP(42717);
- ... (13 more removed lines; see GitHub link above)
+       Ot ? Qt(Ot, tt, pt) : rt.set(tt, pt)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1256` → after: `L795-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L795-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L795-L802) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1256)

```diff
-       (0, AP.M)(PP, !0, !PP.sampler.noMipmap)
+       const pt = Kt.get(tt);
+       void 0 === pt || pt.decoding || (pt.decoding = !0, Tt(pt.bytes, pt.url, pt.orientation).then((ht => {
+         pt.decoding = !1, Kt.get(tt) === pt ? (pt.failures = 0, Yt(tt, ht)) : ht.close()
+       }), (ht => {
+         pt.decoding = !1, pt.failures++, 1 === pt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, ht), setTimeout((() => {
+           Bt(tt)
+         }), Math.min(At * 2 ** (pt.failures - 1), bt))
+       })))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1260-L1266` → after: `L806-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L806-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L806-L864) · [Before (L1260-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1260-L1266)

```diff
-       return {
-         diffuseTexture: PP,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: fP.q.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: fP.e.premultiplied,
-         forceDepthWrite: !0
+       const pt = ft++;
+       return Yt(pt, tt), pt
+     }
+     async function Mt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.J,
+         Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (At && "string" === typeof pt && function() {
+           if (null === ot) {
+             if ("undefined" === typeof window) return !1;
+             let tt = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === tt) try {
+               tt = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             ot = "off" !== tt
+           }
+ ... (43 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1271-L1273` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L869-L870) · [Before (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1271-L1273)

```diff
-       PP.diffuseTexture.sampler.noMipmap || (0, fP.s)(PP, sP.i, {
-         lodBias: sP.e[JP]
-       })
+       const ht = qt.get(pt);
+       void 0 !== ht && (!ht.holders.delete(tt) || ht.holders.size > 0) || Xt(pt)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1275-L1280` → after: `L872-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L872-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L872-L875) · [Before (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1275-L1280)

```diff
-   },
-   42790: (PP, JP, RP) => {
-     function AP(PP, JP) {
-       return "object" === typeof PP && null !== PP ? Object.assign(PP, {
-         startStep: JP
-       }) : PP
+ 
+     function lt(tt) {
+       const pt = qt.get(tt);
+       void 0 !== pt && pt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : Xt(tt)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1284` → after: `L879-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L879-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L879-L884) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1284)

```diff
-       return "object" === typeof PP && null !== PP && "startStep" in PP ? PP.startStep : null
+       var pt;
+       const ht = qt.get(tt);
+       void 0 !== ht && (qt.delete(tt), it.get(ht.key) === ht && it.delete(ht.key)), Kt.delete(tt);
+       const Lt = rt.get(tt);
+       if (Lt) return Lt.close(), void rt.delete(tt);
+       null === (pt = Ot) || void 0 === pt || pt.rUt(tt)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1287-L1289` → after: `L910-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L910-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/313.js#L910-L924) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/313.js#L1287-L1289)

```diff
-       c: () => fP,
-       e: () => AP
-     })
+       b: () => Rt,
+       f: () => Lt
+     });
+     const Lt = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new ht.U(ht(45502))
+       }
+     };
+     const Rt = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new ht.U(ht(45509))
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (172 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L103) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   43800: (PP, JP, RP) => {
+   42736: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       f: () => bt,
+       g: () => Ut,
+       h: () => et,
+       j: () => mt,
+       m: () => Tt,
+       o: () => kt
+     });
+     const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Rt = [0, 1, 2, 0, 2, 3],
+       At = [4, 5];
+ 
+     function bt(tt, pt, ht, Lt, Rt) {
+       for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L22` → after: `L107-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L107-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L107-L13702) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L22)

```diff
-     const AP = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var fP = RP(71),
-       sP = RP(3902),
-       SP = RP(1337),
-       GP = RP.n(SP),
-       lP = RP(16),
-       wP = RP(1725),
-       IP = RP(36),
-       gP = RP(1442),
-       jP = RP(40220),
-       vP = RP(1781),
-       yP = RP(23);
-     var zP = RP(42472),
-       pP = RP(42465);
-     const xP = 2 * Math.PI * 17;
+     var Lt = ht(64);
+     const Rt = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (13580 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L24-L35` → after: `L13704-L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13704-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13704-L13705) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L24-L35)

```diff
-     function LP(PP, JP, RP) {
-       const {
-         santaMarketMinX: AP,
-         santaMarketMinZ: fP,
-         santaMarketSize: sP
-       } = PP;
-       return (0, pP.c)(JP, RP, {
-         mapMinX: AP,
-         mapMaxX: AP + sP,
-         mapMinZ: fP,
-         mapMaxZ: fP + sP
-       })
+     function Cr() {
+       return performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L40` → after: `L13709-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13709-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13709-L13713) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L40)

```diff
-       const JP = 100 / 3;
-       return [PP % 3 * JP, Math.floor(PP / 3) * JP]
+       const pt = tt.baf2RxNeed.map((tt => {
+         let [pt, ht] = tt;
+         return [pt, ht]
+       }));
+       return JSON.stringify([tt.baf2RxFormed, pt, tt.baf2RxBad, tt.baf2RxCells])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L43-L51` → after: `L13716-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13716-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13716-L13728) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L43-L51)

```diff
-     function ZP(PP, JP, RP) {
-       return function(PP, JP, RP, AP, fP) {
-         const sP = RP / 3,
-           SP = PP => Math.min(2, Math.max(0, Math.floor(PP / sP)));
-         return 3 * SP(fP - JP) + 2 - SP(AP - PP)
-       }(PP.santaMarketMinX, PP.santaMarketMinZ, PP.santaMarketSize, JP, RP)
-     }
-     const nP = "secretSantaDistrictEntered",
-       DP = "data-here";
+     function lr(tt, pt) {
+       const ht = 0 !== (pt & Wt),
+         Lt = 0 !== (tt.baf2RxFlags & Wt);
+       return !ht || Lt || "running" !== tt.baf2RxState && "idle" !== tt.baf2RxState ? !ht && Lt && "scram" === tt.baf2RxState && tt.baf2RxFuel > 0 ? "idle" : tt.baf2RxState : "scram"
+     }
+ 
+     function Xr(tt) {
+       return JSON.stringify([tt.baf2BatFormed, tt.baf2BatNeed, tt.baf2BatBad])
+     }
+ 
+     function sr(tt) {
+       return tt.join(",")
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L54` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13731) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L54)

```diff
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+         this.listeners = new Set
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L56-L57` → after: `L13733-L13736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13733-L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13733-L13736) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L56-L57)

```diff
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L59-L60` → after: `L13738-L13739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13738-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13738-L13739) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L59-L60)

```diff
-       unbind() {
-         this.drawnHere = -1, this.drawnCell = null
+       notify() {
+         for (const tt of this.listeners) tt()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L62-L63` → after: `L13741-L13742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13741-L13742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13741-L13742) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L62-L63)

```diff
-       getBanner() {
-         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       clear() {
+         this.listeners.clear()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L65-L86` → after: `L13744-L13766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13744-L13766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13744-L13766) · [Before (L65-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L65-L86)

```diff
-       update(PP, JP, RP, AP, fP) {
-         const sP = performance.now(),
-           SP = 100 / PP.santaMarketSize,
-           GP = 4 + .008 * Math.min(1e3, sP - this.lastAt),
-           lP = Math.hypot(JP - this.lastLeft, RP - this.lastTop) > GP * SP;
-         this.lastLeft = JP, this.lastTop = RP, this.lastAt = sP;
-         const wP = lP ? -1 : this.here,
-           IP = function(PP, JP, RP, AP, fP) {
-             if (PP >= 0) {
-               const JP = 100 / 3,
-                 [sP, SP] = HP(PP);
-               if (RP >= sP - fP && RP <= sP + JP + fP && AP >= SP - fP && AP <= SP + JP + fP) return PP
-             }
-             return JP
-           }(wP, AP, JP, RP, 1.5 * SP);
-         if (IP !== this.here) {
- ... (6 more removed lines; see GitHub link above)
+     }
+     class Wr {
+       constructor() {
+         this.lastAt = -1 / 0, this.lastUntil = -1 / 0
+       }
+       heard(tt, pt) {
+         this.lastAt = tt, this.lastUntil = tt + pt
+       }
+       answered(tt) {
+         return this.lastAt >= tt || tt < this.lastUntil
+       }
+     }
+     class ur {
+       constructor(tt, pt) {
+         this.send = tt, this.now = pt, this.hold = new Br, this.picked = null, this.notTaken = null
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L88` → after: `L13768-L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13768-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13768-L13769) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L88)

```diff
-           })) : (null === (jP = this.getBanner()) || void 0 === jP ? void 0 : jP.key) !== JP && this.setBanner(null)
+           } = this.picked;
+           this.picked = null, pt.unpredict(Lt), null === (ht = this.notTaken) || void 0 === ht || ht.call(this, tt, Rt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L90-L91` → after: `L13771-L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13771-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13771-L13853) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L90-L91)

```diff
-         var vP, yP;
-         this.here !== this.drawnHere && (null === (vP = this.drawnCell) || void 0 === vP || vP.removeAttribute(DP), this.drawnCell = fP.querySelector(`[data-district="${this.here}"]`), null === (yP = this.drawnCell) || void 0 === yP || yP.setAttribute(DP, ""), this.drawnHere = th … [truncated]
+         return pt
+       }
+       pendingFor(tt) {
+         return this.hold.pendingFor(tt)
+       }
+       BO(tt, pt, ht) {
+         tt.predictSize(pt, ht), this.picked = {
+           plans: tt,
+           ctrl: pt,
+           at: this.now()
+         }, this.send(dt(pt, "plan", ...ht)), this.hold.set(ht, new or(this.now))
+       }
+       clear() {
+         this.hold.clear(), this.picked = null
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L94` → after: `L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13856) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L94)

```diff
-         this.unbind(), this.reset()
+         this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L96-L97` → after: `L13858-L13906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13858-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13858-L13906) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L96-L97)

```diff
-       setBanner(PP) {
-         null === PP && null === this.banner || (this.banner = PP, yP.m.lg(nP, PP))
+       sendEchoed(tt) {
+         for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
+         return this.sendRequest(dt(this.raw.baf2RxAt, tt, ...ht)), new or(this.now)
+       }
+       bm(tt) {
+         var pt;
+         this.raw = tt;
+         const ht = this.flags.shown(tt.baf2RxFlags),
+           Lt = {
+             ...tt,
+             baf2RxFlags: ht,
+             baf2RxTarget: this.throttle.shown(tt.baf2RxTarget),
+             baf2RxState: lr(tt, ht)
+           },
+           Rt = this.size.shown(Lt.baf2RxDims),
+           At = this.throttle.pendingFor(),
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L100-L112` → after: `L13909-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR13909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L13909-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L13909-L14024) · [Before (L100-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L100-L112)

```diff
-     const hP = {
-         blend: "person-walking",
-         clues: "magnifying-glass",
-         bells: "bells",
-         tree: "tree-christmas",
-         coal: "coins",
-         caught: "eyes",
-         coaled: "user-secret",
-         give: "gift"
-       },
-       aP = ["blend", "clues", "bells", "tree", "coal"],
-       YP = "secretSantaGiftedTipNext";
-     const iP = "secretSantaTipChanged";
+     class gr {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cr;
+         this.plans = tt, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new dr, this.redraw = null, this.size = new ur(pt, ht), this.oneShots = new Mr(ht)
+       }
+       set(tt) {
+         !tt.baf2BatOpen && this.view && sr(this.view.status.baf2BatAt) === sr(tt.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(tt), this.bm(tt)
+       }
+       tap(tt, pt) {
+         if (!this.view) return;
+         const ht = Xr(this.view.status);
+         this.oneShots.tap(tt, (tt => Xr(tt) !== ht), pt) && this.bm(this.view.status)
+       }
+       get() {
+         return this.view
+       }
+ ... (100 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L115` → after: `L14027-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14027-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14027-L14030) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L115)

```diff
-         this.shown = null, this.count = 0, this.Xf = null, this.hideTimer = null
+         this.byReactor = new Map, this.snapshot = {
+           alarm: null,
+           boomAt: -1 / 0
+         }, this.listeners = new Set
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L118` → after: `L14033-L14038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14033-L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14033-L14038) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L118)

```diff
-         this.clearTimers(), this.Xf = setTimeout((() => {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         const ht = tt.baf2RxAlarmAt.join(",");
+         let Lt = this.snapshot.boomAt;
+         if (tt.baf2RxAlarmBoom) this.byReactor.delete(ht), Lt = pt;
+         else if (tt.baf2RxAlarmDamage <= 0) this.byReactor.delete(ht);
+         else {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L120-L136` → after: `L14040-L14047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14040-L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14040-L14047) · [Before (L120-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L120-L136)

```diff
-           this.Xf = null;
-           const {
-             tip: RP,
-             next: AP
-           } = function(PP, JP) {
-             if ("caught" === PP || "coaled" === PP) return {
-               tip: PP,
-               next: JP
-             };
-             const RP = JP % aP.length;
-             return {
-               tip: aP[RP],
-               next: RP + 1
-             }
-           }(PP, null !== (JP = IP.h.getItem(YP)) && void 0 !== JP ? JP : 0);
-           "gifted" === PP && IP.h.setItem(YP, AP), this.showNow(RP)
- ... (1 more removed lines; see GitHub link above)
+           this.byReactor.set(ht, {
+             damage: tt.baf2RxAlarmDamage,
+             secs: null !== (Rt = tt.baf2RxAlarmSecs) && void 0 !== Rt ? Rt : null,
+             hot: !0 === tt.baf2RxAlarmHot,
+             receivedAt: pt
+           })
+         }
+         this.bm(Lt)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L138-L139` → after: `L14049-L14052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14049-L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14049-L14052) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L138-L139)

```diff
-       show(PP) {
-         this.clearTimers(), this.showNow(PP)
+       retain(tt) {
+         let pt = !1;
+         for (const ht of [...this.byReactor.keys()]) tt.has(ht) || (this.byReactor.delete(ht), pt = !0);
+         pt && this.bm(this.snapshot.boomAt)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L141-L142` → after: `L14054-L14055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14054-L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14054-L14055) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L141-L142)

```diff
-       clear() {
-         this.clearTimers(), this.set(null)
+       has(tt) {
+         return this.byReactor.has(tt)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L150` → after: `L14057-L14058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14057-L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14057-L14058) · [Before (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L144-L150)

```diff
-       showNow(PP) {
-         this.set({
-           tip: PP,
-           id: ++this.count
-         }), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.set(null)
-         }), 6e3)
+       get() {
+         return this.snapshot
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L152-L153` → after: `L14060-L14063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14060-L14063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14060-L14063) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L152-L153)

```diff
-       getShown() {
-         return this.shown
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L155-L156` → after: `L14065-L14066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14065-L14066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14065-L14066) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L155-L156)

```diff
-       set(PP) {
-         PP !== this.shown && (this.shown = PP, yP.m.lg(iP, PP))
+       dispose() {
+         this.listeners.clear(), this.byReactor.clear()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L158-L159` → after: `L14068-L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14068-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14068-L14087) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L158-L159)

```diff
-       clearTimers() {
-         this.Xf && (clearTimeout(this.Xf), this.Xf = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+       bm(tt) {
+         let pt = null;
+         for (const ht of this.byReactor.values())(!pt || ht.damage > pt.damage) && (pt = ht);
+         this.snapshot = {
+           alarm: pt,
+           boomAt: tt
+         };
+         for (const ht of this.listeners) ht()
+       }
+     }
+     const yr = {
+       formed: {
+         colour: [1, 1, .85],
+         ms: 1200,
+         thick: .18
+       },
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L164-L168` → after: `L14100-L14113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14100-L14113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14100-L14113) · [Before (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L164-L168)

```diff
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = PP, this.minSpanMs = JP, this.element = null, this.animation = null
-       }
-       bind(PP, JP, RP) {
-         this.element = PP, this.run(JP, RP)
+         if (this.plans = tt, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
+             var tt;
+             return {
+               active: this.glows.flatMap((tt => {
+                 let {
+                   record: pt
+                 } = tt;
+                 return pt ? [pt] : []
+               })),
+               log: [...null !== (tt = this.devLog) && void 0 !== tt ? tt : []]
+             }
+           }, this.devLog && "undefined" !== typeof window) {
+           window.baf2Glows = this.devAccessor
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L170` → after: `L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14115) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L170)

```diff
-       run(PP) {
+       glowLog() {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L172-L179` → after: `L14117-L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14117-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14117-L14182) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L172-L179)

```diff
-         let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (JP = this.animation) || void 0 === JP || JP.cancel(), this.animation = null, !this.element || null === PP) return;
-         const AP = Math.max(1, RP, this.minSpanMs),
-           fP = AP - RP,
-           sP = PP => Math.max(0, Math.min(1, PP / AP));
-         this.animation = this.element.animate([this.at(sP(Math.max(0, PP) + fP)), this.at(sP(fP))], {
-           duration: Math.max(1, PP),
-           fill: "forwards"
+         return null !== (tt = this.devLog) && void 0 !== tt ? tt : []
+       }
+       check(tt, pt, ht) {
+         const Lt = new Set(pt.map((tt => wr(tt.box.ctrl))));
+         for (const bt of function(tt, pt) {
+             const ht = [],
+               Lt = new Map(tt);
+             tt.clear();
+             for (const Rt of pt) {
+               const pt = nO(Rt.box.ctrl),
+                 At = Rt.formed ? Rt.level : 0;
+               tt.set(pt, At), At > 0 && 0 === Lt.get(pt) && ht.push(Rt)
+             }
+             return ht
+           }(this.levels, this.plans.all())) Lt.has(wr(bt.box.ctrl)) && this.show(tt, bt, "on", ht);
+         const Rt = this.plans.lastFormed();
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L184-L187` → after: `L14217-L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14217-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14217-L14296) · [Before (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L184-L187)

```diff
-     function OP() {
-       return new mP((PP => ({
-         opacity: .5 + .5 * PP
-       })), 5e3)
+     function zr(tt) {
+       return {
+         colours: [tt, tt],
+         alpha: 1,
+         size: [.05, .08],
+         life: [.4, .7],
+         power: [.8, 1.4],
+         lift: -3,
+         spread: .6,
+         count: 2,
+         blendMode: mU.h.Add,
+         soft: !1
+       }
+     }
+     const ar = zr([150, 225, 255]),
+       Er = zr([185, 145, 255]),
+ ... (64 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L191` → after: `L14300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14300) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L191)

```diff
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+         this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L193-L199` → after: `L14302-L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14302-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14302-L14312) · [Before (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L193-L199)

```diff
-       press(PP, JP, RP) {
-         var AP, fP;
-         this.forgetOldRoundTrips(PP);
-         const sP = PP - this.lastPressAt;
-         if (this.lastPressAt = PP, sP < this.quietMs() || this.awaitingTimedOut(PP) || "idle" !== this.state || RP || PP < this.cooldownUntil || null === JP) return 0;
-         const SP = Math.max(0, JP.awaySpeed) * ((null !== (AP = this.averageRoundTrip) && void 0 !== AP ? AP : 300) / 1e3);
-         return JP.distance + SP > 5 ? 0 : (this.state = "predicted", this.predictedAt = PP, 500 + (null !== (fP = this.averageRoundTrip) && void 0 !== fP ? fP : 0))
+       index(tt) {
+         this.indexed = !0;
+         for (const pt of qp) {
+           const ht = Jr(pt);
+           for (let Lt = 1; Lt <= 4; Lt++) {
+             const Rt = tt.blockNameToBlockId(`${pt}|meta|rot${Lt}|Running`, !0);
+             if (null === Rt) continue;
+             let At = this.pufferIndexByStyle.get(ht);
+             void 0 === At && (At = this.pufferList.push(new Lf(ht === Vr ? null : ht)) - 1, this.pufferIndexByStyle.set(ht, At)), this.pufferIndexById[Rt] = At + 1
+           }
+         }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L201-L210` → after: `L14314-L14318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14314-L14318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14314-L14318) · [Before (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L201-L210)

```diff
-       Xg(PP, JP, RP) {
-         const AP = JP > 0 || !RP,
-           fP = "predicted" === this.state;
-         return RP && (this.cooldownUntil = PP + 1e3), AP && fP ? this.learnRoundTrip(PP, PP - this.predictedAt) : AP && this.awaitingTimedOut(PP) && (this.timedOutPressAt = null), JP > 0 ? (this.state = "confirmed", fP ? null : {
-           kind: "start",
-           ms: JP
-         }) : "idle" === this.state ? null : (this.state = "idle", {
-           kind: "end",
-           done: RP
-         })
+       onAfterRender(tt, pt) {
+         this.indexed || this.index(tt);
+         const ht = performance.now(),
+           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
+         this.lastMs = ht, this.frame++, tt.particlesEnabled() ? (this.scan(tt, pt), this.puff(tt, Lt)) : this.sources = []
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L212-L214` → after: `L14320-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14320-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14320-L14322) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L212-L214)

```diff
-       expired(PP) {
-         var JP;
-         return !("predicted" !== this.state || PP - this.predictedAt < 1200 + (null !== (JP = this.averageRoundTrip) && void 0 !== JP ? JP : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(PP, PP - this.predictedAt), !0)
+       dispose() {
+         for (const tt of this.pufferList) tt.dispose();
+         this.sources = [], this.found = []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L216-L217` → after: `L14324-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14324-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14324-L14467) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L216-L217)

```diff
-       stop() {
-         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
+       scan(tt, pt) {
+         0 === this.scanRow && (this.origin = [Math.floor(pt[0]) - 12, Math.floor(pt[1]) - 6, Math.floor(pt[2]) - 12]);
+         const ht = Math.min(this.scanRow + 16, 325),
+           [Lt, Rt, At] = this.origin,
+           bt = this.hits;
+         bt.length = 0;
+         for (let Ut = this.scanRow; Ut < ht; Ut++) {
+           const pt = Lt + Ut % 25,
+             ht = Rt + Math.floor(Ut / 25);
+           tt.scanBlocks(pt, ht, At, pt + 1, ht + 1, At + 25, this.pufferIndexById, bt)
+         }
+         for (let Ut = 0; Ut < bt.length; Ut += 4) {
+           const tt = bt[Ut + 3];
+           this.found.push({
+             pos: [bt[Ut], bt[Ut + 1], bt[Ut + 2]],
+             Vk: tt,
+ ... (128 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L219` → after: `L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14469) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L219)

```diff
-       quietMs() {
+       emit(tt, pt, ht) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L221-L230` → after: `L14471-L14487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14471-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14471-L14487) · [Before (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L221-L230)

```diff
-         const JP = this.recentRoundTrips.reduce(((PP, JP) => {
-           let {
-             ms: RP
-           } = JP;
-           return Math.max(PP, RP)
-         }), null !== (PP = this.averageRoundTrip) && void 0 !== PP ? PP : 0);
-         return Math.max(300, JP > 0 ? 1.5 * JP + 300 : 1e3)
-       }
-       awaitingTimedOut(PP) {
-         return null !== this.timedOutPressAt && PP - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
+         if (0 === this.sparking.length || !tt.particlesEnabled() || ht === this.lastFrame) return;
+         this.lastFrame = ht;
+         let Rt = 0,
+           At = 0;
+         for (const rt of this.sparking) Rt += Uf(rt), At += Gf(rt);
+         const bt = Rt > 8 ? 8 / Rt : 1,
+           Ut = At > 6 ? 6 / At : 1;
+         let Gt, et = null,
+           kt = null;
+         for (const rt of this.sparking) rt.budget = Math.min(rt.budget + Uf(rt) * bt * pt, 2), rt.budget >= 1 && (!et || rt.budget > et.budget) && (et = rt), rt.glassBudget = Math.min(rt.glassBudget + Gf(rt) * Ut * pt, 2), rt.glassBudget >= 1 && (!kt || rt.glassBudget > kt.glassB … [truncated]
+         if (et) et.budget--, Gt = et.spots[et.cursor++ % et.spots.length];
+         else {
+           if (!kt) return;
+           kt.glassBudget--, Gt = kt.glass[Math.floor(Math.random() * kt.glass.length)]
+         }
+         const [mt, Tt] = Gt, Ot = null !== (Lt = this.emitter) && void 0 !== Lt ? Lt : this.create(tt, mt, Tt);
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L14489-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14489-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14489-L14491) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L232-L233)

```diff
-       forgetOldRoundTrips(PP) {
-         for (; this.recentRoundTrips.length > 0 && PP - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
+       dispose() {
+         var tt;
+         null === (tt = this.emitter) || void 0 === tt || tt.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L235-L240` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14493-L14498) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L235-L240)

```diff
-       learnRoundTrip(PP, JP) {
-         const RP = Math.min(2e3, Math.max(0, JP));
-         this.averageRoundTrip = null === this.averageRoundTrip ? RP : this.averageRoundTrip + .3 * (RP - this.averageRoundTrip), this.recentRoundTrips.push({
-           at: PP,
-           ms: RP
-         })
+       create(tt, pt, ht) {
+         const Lt = Math.ceil(14 * Af.count * Af.life[1]) + Af.count;
+         return this.emitter = tt.createParticles(hf(Af, Lt), {
+           pos: pt,
+           half: ht
+         }), this.emitter
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L243-L260` → after: `L14501-L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14501-L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14501-L14526) · [Before (L243-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L243-L260)

```diff
-     const XP = "secretSantaHudChanged",
-       oP = "SecretSantaHudShown",
-       NP = "SecretSantaMatchOrFinish",
-       cP = "SecretSantaNaughtyLock",
-       FP = ["Wrapping", "Naughty", "Cancelled"],
-       kP = {
-         shown: !1,
-         market: null,
-         hint: null,
-         status: null,
-         endsAt: 0,
-         naughtyEndsAt: 0,
-         treeLitAt: 0,
-         nextHintAt: 0,
-         pulse: 0,
-         bells: 0,
- ... (2 more removed lines; see GitHub link above)
+     const ff = [2, 3.2],
+       Kf = 1 / 3,
+       qf = 1 / .6,
+       of = {
+         texture: tf,
+         capacity: Math.ceil(18 * ff[1]) + 4,
+         minLifeTime: ff[0] / qf,
+         maxLifeTime: ff[1] / qf,
+         minEmitPower: 1,
+         maxEmitPower: 1.8333333333333335,
+         minSize: .5,
+         maxSize: .9,
+         emitRate: 0,
+         gravity: [0, .6944444444444445, 0],
+         dir1: [-.2, 1, -.2],
+         dir2: [.2, 1, .2],
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L264-L302` → after: `L14530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14530) · [Before (L264-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L264-L302)

```diff
-         this.onWrapStart = PP, this.view = kP, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new mP((PP => ({
-           strokeDashoffset: 1 - PP
-         }))), this.targetGlow = OP(), this.circleFade = OP(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new rP, this.district = new TP, this.t … [truncated]
-           this.map = PP, this.drawnInCircle = !1, this.district.unbind()
-         }, this.bindArrow = PP => {
-           this.arrow = PP, this.drawnArrow = ""
-         }, this.bindCountdown = PP => {
-           this.countdown.bind(PP, this.hintMsLeft())
-         }, this.bindTargetGlow = PP => {
-           this.targetGlow.bind(PP, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindCircleFade = PP => {
-           this.circleFade.bind(PP, this.hintMsLeft(), this.targetFadeMs())
-         }, this.bindRing = PP => {
-           var JP;
-           this.stopRing(), this.ring = PP, this.ringFill = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".SecretSantaRingFill")) && void 0 !== JP ? JP : null;
-           const RP = this.view.naughtyEndsAt - performance.now();
- ... (23 more removed lines; see GitHub link above)
+         this.plans = tt, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new rf, this.frame = 0, this.outline = new xr(tt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L304-L318` → after: `L14532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14532) · [Before (L304-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L304-L318)

```diff
-       receiveHint(PP) {
-         const JP = this.view.hint,
-           RP = eP(this.view.nextHintAt, performance.now() + PP.santaHintNextInMs, 1e3),
-           AP = RP > this.view.nextHintAt,
-           fP = !JP || JP.santaHintContract !== PP.santaHintContract || JP.santaHintDistrict !== PP.santaHintDistrict || JP.santaHintCircleX !== PP.santaHintCircleX || JP.santaHintCircleZ !== PP.santaHintCircleZ,
-           sP = "hunting" === PP.santaHintState && (AP || fP) ? this.view.pulse + 1 : this.view.pulse;
-         sP !== this.view.pulse && (this.targetFreshAt = performance.now()), this.lg({
-           ...this.view,
-           hint: PP,
-           nextHintAt: RP,
-           pulse: sP
-         }), this.restartCountdown()
-       }
-       receiveStatus(PP) {
-         var JP, RP;
+       onAfterRender(tt, pt, ht) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L320-L383` → after: `L14534-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14534-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14534-L14541) · [Before (L320-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L320-L383)

```diff
-           fP = eP(this.view.endsAt, AP + PP.santaStatusMsLeft),
-           sP = PP.santaStatusNaughtyMs > 0 ? eP(this.view.naughtyEndsAt, AP + PP.santaStatusNaughtyMs) : 0,
-           SP = 0 !== sP && 0 === this.view.naughtyEndsAt,
-           GP = null !== (JP = PP.santaStatusTreeLitInMs) && void 0 !== JP ? JP : null,
-           lP = null === GP ? 0 : eP(this.view.treeLitAt, AP + GP),
-           wP = !0 === PP.santaStatusRush,
-           IP = wP && 0 === this.view.rushBannerAt ? AP : this.view.rushBannerAt;
-         this.lg({
-           ...this.view,
-           status: PP,
-           endsAt: fP,
-           naughtyEndsAt: sP,
-           treeLitAt: lP,
-           rush: wP,
-           rushBannerAt: IP,
-           shown: PP.santaStatusMsLeft > 0
- ... (48 more removed lines; see GitHub link above)
+           Rt = 0 === this.lastMs ? 0 : Math.min(Lt - this.lastMs, 250) / 1e3;
+         if (this.lastMs = Lt, this.outline.fade(tt, Lt), this.puff(tt, Rt, ht), this.sparks.emit(tt, Rt, this.frame++), Lt - this.lastCheckMs < 150) return;
+         this.lastCheckMs = Lt;
+         const At = this.plans.all().filter((tt => tt.formed && Qf(tt.box.ctrl, ht) <= 4096));
+         this.plumes = At.filter((tt => "reactor" === tt.kind && tt.level > 0)).map((tt => ({
+           box: tt.box,
+           level: tt.level
+         }))), this.updateHums(tt, pt, At, ht), this.sparks.update(tt, At, ht, Lt), this.chimeFormed(tt, pt, At, Lt)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L385` → after: `L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14543) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L385)

```diff
-       dispose() {
+       dispose(tt) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L387-L405` → after: `L14545-L14547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14545-L14547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14545-L14547) · [Before (L387-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L387-L405)

```diff
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(NP), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
-       }
-       lg(PP) {
-         this.view = PP, document.body.classList.toggle(oP, PP.shown), document.body.classList.toggle(cP, PP.shown && 0 !== PP.naughtyEndsAt), PP.shown && (this.clearFinishEnd(), document.body.classList.add(NP)), yP.m.lg(XP, PP, !0)
-       }
-       scheduleEnd(PP) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.lg({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
- ... (3 more removed lines; see GitHub link above)
+         this.outline.dispose(tt), null === (pt = this.steam) || void 0 === pt || pt.dispose(), this.steam = null, this.sparks.dispose();
+         for (const ht of this.hums.values()) ht.stop();
+         this.hums.clear()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L407-L408` → after: `L14549-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14549-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14549-L14554) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L407-L408)

```diff
-       clearFinishEnd() {
-         null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
+       chimeFormed(tt, pt, ht, Lt) {
+         const Rt = this.outline.check(tt, ht, Lt);
+         Rt && tt.playSound(pt, "exp_levelup", .6, 1, {
+           gA: [Rt.box.ctrl[0] + .5, Rt.box.ctrl[1], Rt.box.ctrl[2] + .5],
+           maxHearDist: 64
+         })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L410-L411` → after: `L14556-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14556-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14556-L14586) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L410-L411)

```diff
-       targetFadeMs() {
-         return this.view.nextHintAt - this.targetFreshAt
+       puff(tt, pt, ht) {
+         const Lt = this.plumes;
+         if (0 === Lt.length || !tt.particlesEnabled()) return void(this.plumeBudget = 0);
+         const Rt = Lt.reduce(((tt, pt) => tt + 3 * pt.level), 0);
+         if (this.plumeBudget = Math.min(this.plumeBudget + Rt * pt, 3), this.plumeBudget < 1) return;
+         this.plumeBudget--;
+         let At = this.plumeCursor % (Rt / 3);
+         this.plumeCursor++;
+         let bt = Lt[0];
+         for (const mt of Lt) {
+           if (At < mt.level) {
+             bt = mt;
+             break
+           }
+           At -= mt.level
+         }
+ ... (15 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L413` → after: `L14588-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14588-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14588-L14590) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L413)

```diff
-       hintMsLeft() {
+       updateHums(tt, pt, ht, Lt) {
+         const Rt = new Map;
+         for (const bt of ht) "reactor" === bt.kind && bt.level > 0 && Qf(bt.box.ctrl, Lt) <= 576 && Rt.set(`${At=bt.box.ctrl,`${At[0]},${At[1]},${At[2]}`}:${bt.level}`, bt);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L415` → after: `L14592-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14592-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14592-L14604) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L415)

```diff
-         return "hunting" === (null === (PP = this.view.hint) || void 0 === PP ? void 0 : PP.santaHintState) ? this.view.nextHintAt - performance.now() : null
+         for (const [bt, Ut] of this.hums) Rt.has(bt) || (Ut.stop(), this.hums.delete(bt));
+         for (const [bt, Ut] of Rt) {
+           if (this.hums.has(bt)) continue;
+           const {
+             lo: ht,
+             hi: Lt
+           } = GG(Ut.box), Rt = [(ht[0] + Lt[0]) / 2, ht[1], (ht[2] + Lt[2]) / 2], At = tt.playSound(pt, "rocketEngineLoop", .08 + .06 * Ut.level, .55, {
+             gA: Rt,
+             maxHearDist: 26,
+             refDistance: 4
+           }, !0);
+           At && this.hums.set(bt, At)
+         }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L417-L419` → after: `L14606-L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14606-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14606-L14616) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L417-L419)

```diff
-       restartCountdown() {
-         const PP = this.hintMsLeft();
-         this.countdown.run(PP), this.targetGlow.run(PP, this.targetFadeMs()), this.circleFade.run(PP, this.targetFadeMs())
+     }
+ 
+     function Qf(tt, pt) {
+       return (tt[0] - pt[0]) ** 2 + (tt[1] - pt[1]) ** 2 + (tt[2] - pt[2]) ** 2
+     }
+     class Yf {
+       constructor() {
+         this.snapshot = {
+           fuse: null,
+           blast: null
+         }, this.listeners = new Set
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L421-L433` → after: `L14618-L14640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14618-L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14618-L14640) · [Before (L421-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L421-L433)

```diff
-       runRing(PP, JP) {
-         if (this.stopRing(), !this.ring || !this.ringFill) return;
-         this.ring.classList.add(PP);
-         const [RP, AP] = "Wrapping" === PP ? [xP, 0] : [0, xP], fP = [{
-           strokeDashoffset: RP
-         }, {
-           strokeDashoffset: AP
-         }], sP = this.ringFill.animate(fP, {
-           duration: JP,
-           fill: "forwards"
-         });
-         this.ringAnimation = sP, "Naughty" === PP && (sP.onfinish = () => {
-           this.ringAnimation === sP && this.stopRing()
+       SK(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
+         const Lt = [tt.baf2BombAt[0], tt.baf2BombAt[1], tt.baf2BombAt[2]],
+           Rt = tt.baf2BombR;
+         if (tt.baf2BombBoom) {
+           const tt = Math.hypot(pt[0] - Lt[0], pt[1] - Lt[1], pt[2] - Lt[2]);
+           this.bm({
+             fuse: null,
+             blast: {
+               at: Lt,
+               r: Rt,
+               receivedAt: ht,
+               LO: tt,
+               flash: tt <= 3 * Rt
+             }
+           })
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L436-L437` → after: `L14643-L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14643-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14643-L14644) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L436-L437)

```diff
-       startWrapRing(PP) {
-         this.runRing("Wrapping", PP), this.onWrapStart()
+       get() {
+         return this.snapshot
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L439-L457` → after: `L14646-L14648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14646-L14648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14646-L14648) · [Before (L439-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L439-L457)

```diff
-       endWrapRing(PP) {
-         const JP = this.ring;
-         if (null === JP || void 0 === JP || !JP.classList.contains("Wrapping")) return;
-         var RP, AP;
-         PP ? null === (RP = this.ringAnimation) || void 0 === RP || RP.finish() : null === (AP = this.ringAnimation) || void 0 === AP || AP.pause();
-         JP.classList.toggle("Cancelled", !PP);
-         const fP = JP.animate([{
-           opacity: 1,
-           scale: 1
-         }, {
-           opacity: 0,
-           scale: PP ? 1.6 : .8
-         }], {
-           duration: PP ? 350 : 300,
-           easing: PP ? "ease-out" : "ease-in",
-           fill: "forwards"
- ... (3 more removed lines; see GitHub link above)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L460-L462` → after: `L14651-L14659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14651-L14659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14651-L14659) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L460-L462)

```diff
-       stopRing() {
-         var PP, JP, RP;
-         null === (PP = this.ringAnimation) || void 0 === PP || PP.cancel(), null === (JP = this.ringEndAnimation) || void 0 === JP || JP.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (RP = this.ring) || void 0 === RP || RP.classList.remove(...FP)
+       dispose() {
+         this.listeners.clear(), this.snapshot = {
+           fuse: null,
+           blast: null
+         }
+       }
+       bm(tt) {
+         this.snapshot = tt;
+         for (const pt of this.listeners) pt()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L523-L543` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14665) · [Before (L523-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L523-L543)

```diff
-         controller: JP,
-         aim: RP
-       } = PP;
-       const AP = (0, vP.l)(XP, JP.getView()).shown,
-         {
-           clientEscMenuOptions: sP
-         } = (0, lP.q)(["clientEscMenuOptions"]),
-         SP = sP.touchActionButtons ? MP.i.Context : MP.i.Primary,
-         [GP, wP] = (0, fP.useState)(tP);
-       return (0, vP.h)(UP.e, (() => {
-         wP(tP())
-       })), AP && null !== GP && void 0 !== GP && GP.isConnected ? (0, QP.createPortal)((0, dP.jsx)(VP, {
-         aim: RP,
-         slot: SP
-       }, SP), GP) : null
-     }));
- ... (5 more removed lines; see GitHub link above)
+         store: ht
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L547-L558` → after: `L14669-L14710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14669-L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14669-L14710) · [Before (L547-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L547-L558)

```diff
-       } = (0, gP.A)();
-       return (0, dP.jsx)(MP.e, {
-         ref: JP.bindKey,
-         slot: RP,
-         className: "SecretSantaGiveKey",
-         label: AP("secretSantaHud:giveKey"),
-         ...(0, MP.o)((PP => {
-           PP && JP.press()
-         })),
-         children: (0, dP.jsx)(CP.b, {
-           name: "gift"
-         })
+       } = (0, OR.A)(), [At, bt] = (0, Lt.useState)((() => ht.get())), [Ut, Gt] = (0, Lt.useState)((() => performance.now()));
+       (0, Lt.useEffect)((() => (bt(ht.get()), ht.subscribe((() => {
+         bt(ht.get()), Gt(performance.now())
+       })))), [ht]);
+       const {
+         fuse: et,
+         blast: kt
+       } = At;
+       (0, Lt.useEffect)((() => {
+         if (!et) return;
+         const tt = setInterval((() => {
+           Gt(performance.now())
+         }), 250);
+         return () => {
+           clearInterval(tt)
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L560-L561` → after: `L14712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14712) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L560-L561)

```diff
-     }
-     var EP = RP(898);
+     }));
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L563-L578` → after: `L14714-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14714-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14714-L14723) · [Before (L563-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L563-L578)

```diff
-     function uP(PP, JP, RP) {
-       const AP = RP[0] - PP[0],
-         fP = RP[2] - PP[2],
-         sP = Math.hypot(JP[0], JP[2]);
-       let SP = PP[1];
-       const GP = sP > 0 ? (AP * JP[0] + fP * JP[2]) / sP : 0;
-       GP > 0 && (SP += JP[1] / sP * GP), SP = Math.max(RP[1], Math.min(RP[1] + 1.8, SP));
-       const lP = [AP, SP - PP[1], fP],
-         wP = Math.hypot(lP[0], lP[1], lP[2]),
-         IP = Math.hypot(JP[0], JP[1], JP[2]);
-       if (0 === wP || 0 === IP) return 0;
-       const gP = (lP[0] * JP[0] + lP[1] * JP[1] + lP[2] * JP[2]) / (wP * IP);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, gP))) / Math.PI
-     }
-     const PJ = [1, .82, .3],
-       JJ = EP.d.nx * EP.d.playerEyeToHeightRatio;
+     function Df(tt) {
+       const pt = Math.min(4, Math.max(1, tt / 32));
+       return {
+         capHeight: Math.min(160, Math.max(40, 5 * tt / 4)),
+         capSpread: Math.min(5 * tt / 8, 24 * pt),
+         capThick: 6 * pt,
+         stemHalfWidth: 3 * pt,
+         puffScale: pt
+       }
+     }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L580-L583` → after: `L14725-L14726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14725-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14725-L14726) · [Before (L580-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L580-L583)

```diff
-       constructor(PP, JP) {
-         this.api = PP, this.give = JP, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
-           this.key = PP, this.shownCheckedAt = -1 / 0, PP || (this.setShown(!1), this.setPicked(null))
-         }
+       constructor() {
+         this.held = !1
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L585-L588` → after: `L14728-L14729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14728-L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14728-L14729) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L585-L588)

```diff
-       frame(PP, JP, RP) {
-         this.refreshShown();
-         const AP = this.shown && JP && !RP ? this.pv(PP, JP) : null;
-         this.setPicked(AP), null !== AP && this.drawRing(AP)
+       hold(tt) {
+         tt.getCameraFar() < 1e3 && (tt.setCameraFar(1e3), this.held = !0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L590-L592` → after: `L14731-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14731-L14732) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L590-L592)

```diff
-       press() {
-         const PP = performance.now();
-         null === this.picked || PP - this.lastSentAt < 300 || (this.lastSentAt = PP, this.give(this.picked))
+       release(tt) {
+         this.held && (this.held = !1, tt.setCameraFar(null))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L594-L595` → after: `L14734-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14734-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14734-L14815) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L594-L595)

```diff
-       dispose() {
-         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
+     }
+     const Cf = 1 / .6,
+       jf = [.2, .1, .2],
+       lf = [
+         ["cannonFire1", 1, .3],
+         ["cannonFire2", .8, .25]
+       ],
+       Xf = {
+         count: 200,
+         fromMs: 0,
+         toMs: 2e4,
+         life: [8, 10],
+         size: [3, 5],
+         blend: mU.h.Standard,
+         from: [
+           [255, 170, 60, .95],
+ ... (66 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L597-L603` → after: `L14817-L14827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14817-L14827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14817-L14827) · [Before (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L597-L603)

```diff
-       refreshShown() {
-         const PP = performance.now();
-         if (PP - this.shownCheckedAt >= 250) {
-           this.shownCheckedAt = PP;
-           const JP = this.key;
-           this.setShown(null !== JP && null !== JP.offsetParent && "visible" === getComputedStyle(JP).visibility)
-         }
+       onAfterRender(tt, pt) {
+         const ht = performance.now(),
+           Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
+         this.lastMs = ht;
+         const {
+           fuse: Rt,
+           blast: At
+         } = this.store.get();
+         null !== At && At !== this.shownBlast && (this.shownBlast = At, this.startBlast(tt, pt, At, ht));
+         const bt = tt.particlesEnabled();
+         null !== Rt && Rt.endsAt > ht && bt ? this.emitBeacon(tt, Rt, Lt, ht) : this.beaconBudget = 0, null !== this.cloud && (ht - this.cloud.startMs > 33e3 ? this.disposeCloud(tt) : (this.far.hold(tt), bt && this.emitCloud(tt, Lt, ht)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L605-L606` → after: `L14829-L14833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14829-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14829-L14833) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L605-L606)

```diff
-       setShown(PP) {
-         PP !== this.shown && (this.shown = PP, document.body.classList.toggle("SecretSantaGiveKeyOn", PP))
+       dispose(tt) {
+         var pt;
+         null === (pt = this.beacon) || void 0 === pt || pt.dispose(), this.beacon = null, this.disposeCloud(tt);
+         for (const ht of this.timers) clearTimeout(ht);
+         this.timers.length = 0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L608-L634` → after: `L14835-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14835-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14835-L14868) · [Before (L608-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L608-L634)

```diff
-       pv(PP, JP) {
-         const {
-           api: RP,
-           drawn: AP,
-           eye: fP
-         } = this;
-         return fP[0] = JP[0], fP[1] = JP[1] + JJ, fP[2] = JP[2], this.candidates.length = 0, RP.forEachEntity((sP => {
-             if (RP.isLocalPlayer(sP) || !RP.isEntityInteractable(sP) || !RP.isEntityDrawn(sP) || !RP.readDrawnPosition(sP, AP)) return;
-             const SP = Math.hypot(AP[0] - JP[0], AP[1] - JP[1], AP[2] - JP[2]);
-             if (SP > 5 || uP(fP, PP.cameraDirection, AP) > 90) return;
-             const GP = this.feet[this.candidates.length] ??= [0, 0, 0];
-             GP[0] = AP[0], GP[1] = AP[1], GP[2] = AP[2], this.candidates.push({
-               id: sP,
-               feet: GP,
-               distance: SP
-             })
- ... (11 more removed lines; see GitHub link above)
+       emitBeacon(tt, pt, ht, Lt) {
+         const Rt = pt.endsAt - Lt < 5e3 ? 350 : 1e3,
+           At = .5 + .5 * Math.sin(2 * Math.PI * Lt / Rt);
+         if (this.beaconBudget = Math.min(this.beaconBudget + 40 * At * ht, 4), this.beaconBudget < 1) return;
+         const bt = Math.floor(this.beaconBudget);
+         this.beaconBudget -= bt;
+         const [Ut, Gt, et] = pt.at, kt = [Ut + .5, Gt + 1.1, et + .5];
+         this.beacon ??= tt.createParticles(Wf, {
+           pos: kt,
+           half: jf
+         }), this.beacon.moveTo(kt), this.beacon.emit(bt)
+       }
+       startBlast(tt, pt, ht, Lt) {
+         var Rt;
+         null === (Rt = this.beacon) || void 0 === Rt || Rt.dispose(), this.beacon = null, this.disposeCloud(tt);
+         const At = (0, eU.isMobile)() ? .5 : 1;
+ ... (18 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L636` → after: `L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14870) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L636)

```diff
-       canSee(PP, JP) {
+       emitCloud(tt, pt, ht) {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L638-L642` → after: `L14872-L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14872-L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14872-L14905) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L638-L642)

```diff
-           api: RP
-         } = this, AP = JP[0] - PP[0], fP = JP[1] + 1.2 - PP[1], sP = JP[2] - PP[2], SP = Math.ceil(Math.hypot(AP, fP, sP) / .25);
-         for (let GP = 1; GP < SP; GP++) {
-           const JP = GP / SP;
-           if (RP.isSolidToPlayerBlockId(RP.getBlockId(Math.floor(PP[0] + AP * JP), Math.floor(PP[1] + fP * JP), Math.floor(PP[2] + sP * JP)))) return !1
+           blast: Lt,
+           startMs: Rt
+         } = this.cloud, At = ht - Rt, [bt, Ut, Gt] = Lt.at, et = Df(Lt.r);
+         for (const kt of this.streams) {
+           const {
+             spec: ht
+           } = kt;
+           if (kt.left <= 0 || At < ht.fromMs) continue;
+           kt.budget += kt.rate * pt;
+           const Rt = Math.min(Math.floor(kt.budget), kt.left);
+           if (Rt < 1) continue;
+           kt.budget -= Rt, kt.left -= Rt;
+           const mt = kt.particles ??= this.createStream(tt, ht, Lt);
+           if (ht === Xf) {
+             const tt = et.stemHalfWidth;
+             mt.moveTo([bt, Ut + 1, Gt], [tt, 1, tt])
+ ... (18 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L652` → after: `L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14908) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L652)

```diff
-       drawRing(PP) {
+       createStream(tt, pt, ht) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L654-L679` → after: `L14910-L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14910-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14910-L14942) · [Before (L654-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L654-L679)

```diff
-           anchor: JP
-         } = this;
-         if (!this.api.readDrawnPosition(PP, JP)) return;
-         JP[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
-           const PP = [],
-             JP = [];
-           for (let RP = 0; RP < 40; RP++) {
-             const AP = RP / 40 * Math.PI * 2,
-               [fP, sP] = [Math.cos(AP), Math.sin(AP)];
-             PP.push(.48 * fP, 0, .48 * sP, .66 * fP, 0, .66 * sP);
-             const [SP, GP] = [2 * RP, 2 * RP + 1], [lP, wP] = [(RP + 1) % 40 * 2, (RP + 1) % 40 * 2 + 1];
-             JP.push(SP, GP, wP, SP, wP, lP, SP, wP, GP, SP, lP, wP)
-           }
-           return {
-             positions: PP,
-             indices: JP
- ... (10 more removed lines; see GitHub link above)
+           r: Lt
+         } = ht, Rt = Math.max(pt.life[0], Lt / 25), At = pt === df ? [.9 * Rt, Rt] : pt.life, bt = Df(Lt), Ut = pt === df ? 1 : bt.puffScale, Gt = {
+           texture: tf,
+           capacity: pt.count + 4,
+           minLifeTime: At[0] / Cf,
+           maxLifeTime: At[1] / Cf,
+           minSize: pt.size[0] * Ut,
+           maxSize: pt.size[1] * Ut,
+           minEmitPower: 0,
+           maxEmitPower: 0,
+           emitRate: 0,
+           gravity: [0, pt.gravity * Cf * Cf, 0],
+           colorGradients: [{
+             timeFraction: 0,
+             minColor: pt.from[0],
+             maxColor: pt.from[1]
+ ... (17 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L719-L739` → after: `L14954-L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14954-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14954-L14955) · [Before (L719-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L719-L739)

```diff
-     function lJ(PP) {
-       let {
-         endsAt: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), AP = (0, SJ.g)(JP);
-       return AP <= 0 ? null : (0, dP.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, dP.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, dP.jsx)(CP.b, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", RP("secretSantaHud:naughty")]
-         }), (0, dP.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+     function Pf(tt, pt) {
+       return [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2, .75 * tt[3]]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L756-L757` → after: `L14958-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14958-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14958-L14963) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L756-L757)

```diff
-     function vJ(PP) {
-       return PP && jJ[PP] || "snowflake"
+     function gf(tt, pt, ht, Lt, Rt) {
+       try {
+         tt.playSound(pt, ht, Lt, Rt)
+       } catch (At) {
+         console.error(At)
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L759-L761` → after: `L14965-L14967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14965-L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14965-L14967) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L759-L761)

```diff
-     const yJ = "SecretSantaDistrictBanner",
-       zJ = {
-         animationDuration: "2200ms"
+     const Ff = {
+         capacity: 720,
+         perS: 100
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L763-L766` → after: `L14969-L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14969-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14969-L14987) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L763-L766)

```diff
-       pJ = (0, fP.memo)((function(PP) {
-         let {
-           controller: JP
-         } = PP;
+       nf = {
+         capacity: 320,
+         perS: 44
+       };
+     class vf {
+       constructor() {
+         this.zone = null, this.endsAt = 0
+       }
+       start(tt, pt) {
+         this.zone = {
+           centre: [...tt.centre],
+           r: tt.r,
+           band: tt.band ? [tt.band[0], tt.band[1]] : void 0
+         }, this.endsAt = pt
+       }
+       stop() {
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L768-L799` → after: `L14989-L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14989-L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L14989-L15099) · [Before (L768-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L768-L799)

```diff
-           t: RP
-         } = (0, gP.A)(), AP = (0, vP.l)(nP, JP.district.getBanner());
-         return AP ? (0, dP.jsxs)("div", {
-           className: GP()(yJ, `District-${AP.key}`),
-           style: zJ,
-           children: [(0, dP.jsx)("span", {
-             className: "SecretSantaDistrictBannerIcon",
-             children: (0, dP.jsx)(CP.b, {
-               name: vJ(AP.key)
-             })
-           }), RP(`secretSantaHud:district_${AP.key}`)]
-         }, AP.seq) : null
-       }));
-     var xJ = RP(2460),
-       LJ = RP(1500);
-     const HJ = "\x01",
- ... (16 more removed lines; see GitHub link above)
+           baf2FalloutMs: ht,
+           baf2FalloutAt: Lt,
+           baf2FalloutR: Rt,
+           baf2FalloutY: At
+         } = tt;
+         ht > 0 && Lt && void 0 !== Rt ? this.start({
+           centre: Lt,
+           r: Rt,
+           band: At
+         }, pt + ht) : this.stop()
+       }
+       perS(tt, pt, ht) {
+         const Lt = this.zone;
+         if (!Lt) return 0;
+         const Rt = this.endsAt - tt;
+         return Rt <= 0 ? (this.zone = null, 0) : Lt.band && (pt[1] < Lt.band[0] || pt[1] > Lt.band[1]) || Math.hypot(pt[0] - Lt.centre[0], pt[2] - Lt.centre[2]) > Lt.r ? 0 : ht.perS * Math.min(1, Rt / 5e3)
+ ... (95 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L802-L805` → after: `L15102-L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15102-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15102-L15105) · [Before (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L802-L805)

```diff
-       santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2 … [truncated]
-       elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIr … [truncated]
-       bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/ … [truncated]
-       antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrr … [truncated]
+       1: [0, 0, 1],
+       2: [1, 0, 0],
+       3: [0, 0, -1],
+       4: [-1, 0, 0]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L809-L824` → after: `L15109-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15109-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15109-L15110) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L809-L824)

```diff
-       let {
-         hat: JP,
-         className: RP
-       } = PP;
-       const {
-         t: AP
-       } = (0, gP.A)();
-       return (0, dP.jsxs)("span", {
-         className: GP()("SecretSantaHat", `Hat-${JP}`, RP),
-         children: [(0, dP.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: DJ[JP],
-           alt: "",
-           draggable: !1
-         }), AP(`secretSantaHud:hatName_${JP}`)]
-       })
+       const pt = /\|rot(\d)/.exec(tt);
+       return Vf[pt ? Number(pt[1]) : 1]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L828-L844` → after: `L15117-L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15117-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15117-L15119) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L828-L844)

```diff
-       let {
-         scarf: JP,
-         hat: RP
-       } = PP;
-       const {
-         t: AP
-       } = (0, gP.A)();
-       return (0, dP.jsx)(dP.Fragment, {
-         children: aJ(AP("secretSantaHud:lookName", {
-           scarf: HJ,
-           hat: ZJ
-         }), (0, dP.jsx)(nJ, {
-           scarf: JP
-         }), (0, dP.jsx)(TJ, {
-           hat: RP
-         }))
- ... (1 more removed lines; see GitHub link above)
+       if (-2 !== tt.count) return null;
+       const pt = St(tt.item);
+       return null !== pt && Sf.has(pt) ? pt : null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L848-L856` → after: `L15123-L15127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15123-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15123-L15127) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L848-L856)

```diff
-       for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
-       const sP = [];
-       return PP.split(HJ).forEach(((PP, JP) => {
-         JP > 0 && sP.push(RP[0]), PP.split(ZJ).forEach(((PP, JP) => {
-           JP > 0 && sP.push(RP[1]), sP.push(PP)
-         }))
-       })), sP.map(((PP, JP) => (0, dP.jsx)(fP.Fragment, {
-         children: PP
-       }, JP)))
+       const {
+         width: pt,
+         height: ht
+       } = (0, Ef.h)(tt).hitBoxDimensions;
+       return .55 / Math.max(pt, ht)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L956-L1009` → after: `L15130-L15135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15130-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15130-L15135) · [Before (L956-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L956-L1009)

```diff
-     function WJ(PP) {
-       let {
-         controller: JP,
-         nextHintAt: RP,
-         note: AP
-       } = PP;
-       const {
-         t: sP
-       } = (0, gP.A)(), SP = (0, SJ.g)(RP), [GP, lP] = (0, fP.useState)(null), [wP, IP] = (0, fP.useState)(null);
-       (0, fP.useLayoutEffect)((() => {
-         if (!GP) return;
-         const PP = () => {
-           const PP = GP.offsetWidth,
-             JP = GP.offsetHeight;
-           IP((RP => RP && RP.width === PP && RP.height === JP ? RP : {
-             width: PP,
- ... (38 more removed lines; see GitHub link above)
+     function pK(tt, pt, ht) {
+       if (!ht) return !1;
+       const Lt = tt[0] + .5 - pt[0],
+         Rt = tt[1] + .5 - pt[1],
+         At = tt[2] + .5 - pt[2];
+       return Lt * Lt + Rt * Rt + At * At <= 576
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1012-L1030` → after: `L15138-L15139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15138-L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15138-L15139) · [Before (L1012-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1012-L1030)

```diff
-     function mJ(PP) {
-       let {
-         scarf: JP,
-         hat: RP
-       } = PP;
-       return (0, dP.jsxs)(dP.Fragment, {
-         children: [(0, dP.jsx)(nJ, {
-           scarf: JP,
-           className: "SecretSantaClueChip"
-         }), null !== RP && (0, dP.jsxs)(dP.Fragment, {
-           children: [(0, dP.jsx)("span", {
-             className: "SecretSantaClueJoin",
-             children: "+"
-           }), (0, dP.jsx)(TJ, {
-             hat: RP,
-             className: "SecretSantaClueChip"
- ... (3 more removed lines; see GitHub link above)
+     function hK(tt, pt) {
+       return Math.atan2(tt[0], tt[2]) + Math.PI + pt
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1033-L1048` → after: `L15142-L15183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15142-L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15142-L15183) · [Before (L1033-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1033-L1048)

```diff
-     function OJ(PP) {
-       let {
-         kind: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)(), {
-         icon: AP,
-         text: fP
-       } = YJ[JP];
-       return (0, dP.jsxs)("div", {
-         className: GP()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${JP}`),
-         children: [(0, dP.jsx)("span", {
-           className: "SecretSantaClueNoteIcon",
-           children: (0, dP.jsx)(CP.b, {
-             name: AP
+     function LK(tt, pt) {
+       const ht = 2 * Math.PI;
+       return (tt + ht * pt / 1e4) % ht
+     }
+     class RK {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
+         this.labels = tt, this.now = pt, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = tt.subscribe((() => {
+           this.sync()
+         }))
+       }
+       onAfterRender(tt, pt) {
+         if (0 === this.farms.size) return;
+         const ht = this.now(),
+           Lt = Number.isNaN(this.frameMs) ? 0 : Math.min(ht - this.frameMs, 100);
+         this.frameMs = ht, ht - this.checkedMs >= 1e3 && (this.checkedMs = ht, this.check(tt, pt));
+ ... (26 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1050-L1051` → after: `L15185-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15185-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15185-L15198) · [Before (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1050-L1051)

```diff
-         }), " ", RP(fP)]
-       })
+         }
+         for (const [pt, ht] of this.farms) tt.has(pt) || (this.drop(ht), this.farms.delete(pt));
+         this.checkedMs = -1 / 0
+       }
+       check(tt, pt) {
+         for (const ht of this.farms.values()) {
+           const [Lt, Rt, At] = ht.pos, bt = br(tt, ht.pos);
+           null !== bt && Yh(bt) === wt && pK(ht.pos, pt, "Air" === br(tt, [Lt, Rt + 1, At])) ? (ht.running = bt.endsWith("|Running"), ht.front = zf(bt), null === ht.model && (ht.model = tt.createMobModel(ht.mob, tK(ht.mob)), null === ht.model) || (ht.model.setPose(ht.feet, hK(ht. … [truncated]
+         }
+       }
+       drop(tt) {
+         var pt;
+         null === (pt = tt.model) || void 0 === pt || pt.dispose(), tt.model = null, tt.shown = !1
+       }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1053-L1117` → after: `L15200-L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15200-L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15200-L15273) · [Before (L1053-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1053-L1117)

```diff
-     const rJ = "SecretSantaTip",
-       XJ = (0, fP.memo)((function(PP) {
-         let {
-           controller: JP
-         } = PP;
-         const {
-           t: RP
-         } = (0, gP.A)(), AP = (0, vP.l)(iP, JP.tips.getShown());
-         return AP ? (0, dP.jsxs)("div", {
-           className: rJ,
-           style: {
-             animationDuration: "6000ms"
-           },
-           children: [(0, dP.jsx)("span", {
-             className: "SecretSantaTipIcon",
-             children: (0, dP.jsx)(CP.b, {
- ... (49 more removed lines; see GitHub link above)
+     class AK {
+       constructor() {
+         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
+       }
+       onBeams(tt) {
+         var pt;
+         this.island = tt.baf2ColIsland, this.islandSite = (pt = tt.baf2ColSite) && 8 === pt.length ? {
+           spawnXZ: [pt[0], pt[1]],
+           coreXZ: [pt[2], pt[3]],
+           minXZ: [pt[4], pt[5]],
+           maxXZ: [pt[6], pt[7]]
+         } : null, this.views = tt.baf2ColList.map((tt => ({
+           entry: mp(tt)
+         }))), this.beamsVersion++, this.emit()
+       }
+       onStatus(tt) {
+ ... (58 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1119-L1139` → after: `L15275-L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15275-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15275-L15289) · [Before (L1119-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1119-L1139)

```diff
-     function FJ(PP) {
-       let {
-         litAt: JP,
-         hunters: RP
-       } = PP;
-       const {
-         t: AP
-       } = (0, gP.A)(), fP = (0, SJ.g)(JP);
-       return (0, dP.jsxs)("span", {
-         className: GP()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
-           Lit: fP <= 0
-         }),
-         children: [(0, dP.jsx)("span", {
-           className: "SecretSantaTreeLightsIcon",
-           children: (0, dP.jsx)(CP.b, {
-             name: gJ
- ... (5 more removed lines; see GitHub link above)
+     function UK(tt, pt, ht, Lt, Rt, At, bt) {
+       let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
+       const Gt = Math.cos(Ut),
+         et = Math.sin(Ut),
+         kt = tt.positions.length / 3,
+         {
+           positions: mt,
+           indices: Tt
+         } = bK;
+       for (let Ot = 0; Ot < mt.length; Ot += 3) {
+         const Ut = mt[Ot] * Rt,
+           kt = mt[Ot + 2] * bt;
+         tt.positions.push(pt + Ut * Gt + kt * et, ht + mt[Ot + 1] * At, Lt - Ut * et + kt * Gt)
+       }
+       for (const Ot of Tt) tt.indices.push(kt + Ot)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1143-L1151` → after: `L15293-L15301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15293-L15301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15293-L15301) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1143-L1151)

```diff
-       let {
-         on: JP
-       } = PP;
-       return (0, dP.jsx)("span", {
-         className: GP()("SecretSantaTreeLightString", {
-           On: JP
-         }),
-         "aria-hidden": "true"
-       })
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return pt < 1 ? {
+         rgb: tt,
+         alpha: pt
+       } : {
+         rgb: tt,
+         alpha: 1,
+         opaque: !0
+       }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1153-L1180` → after: `L15303-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15303-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15303-L15319) · [Before (L1153-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1153-L1180)

```diff
-     const qJ = (0, fP.memo)((function(PP) {
-       var JP, RP;
-       let {
-         controller: fP,
-         market: sP,
-         hint: SP,
-         pulse: lP,
-         treeLightsOn: wP,
-         santaDistricts: IP
-       } = PP;
-       const {
-         t: jP
-       } = (0, gP.A)(), vP = null !== (JP = null === SP || void 0 === SP ? void 0 : SP.santaHintState) && void 0 !== JP ? JP : "none", yP = "hunting" === vP && SP ? SP.santaHintDistrict : -1, zP = null !== (RP = null === sP || void 0 === sP ? void 0 : sP.santaMarketDistricts) && v … [truncated]
-         const {
-           santaHintCircleX: RP,
-           santaHintCircleZ: AP,
- ... (12 more removed lines; see GitHub link above)
+     class eK {
+       constructor(tt, pt) {
+         this.style = tt, this.perSource = pt, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
+       }
+       setSources(tt) {
+         this.sources = tt, 0 === tt.length && (this.budget = 0)
+       }
+       Pm(tt, pt, ht) {
+         const Lt = this.sources.length;
+         if (0 !== Lt) {
+           var Rt, At;
+           this.budget = Math.min(this.budget + (Rt = Lt, At = this.perSource, Math.min(Rt * At, jG) * pt), 2);
+           for (let pt = 0; pt < Lt && this.budget >= 1; pt++) {
+             const pt = this.sources[this.cursor % Lt];
+             this.cursor = (this.cursor + 1) % Lt;
+             if (!(Math.max(Math.abs(pt.x - ht[0]), Math.abs(pt.y - ht[1]), Math.abs(pt.z - ht[2])) > 32)) return this.puff(tt, pt), void this.budget--
+ ... (1 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1182-L1240` → after: `L15321-L15339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15321-L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15321-L15339) · [Before (L1182-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1182-L1240)

```diff
-       }(sP, SP) : null;
-       return (0, dP.jsxs)("div", {
-         ref: fP.bindMap,
-         className: GP()("SecretSantaMinimap", `State-${vP}`, {
-           WithCircle: null !== pP
-         }),
-         children: [(0, dP.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, dP.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: zP.map(((PP, JP) => (0, dP.jsxs)("div", {
-             className: GP()("SecretSantaDistrict", `District-${PP}`, {
-               Target: JP === yP
- ... (43 more removed lines; see GitHub link above)
+       }
+       dispose() {
+         var tt;
+         null === (tt = this.particles) || void 0 === tt || tt.dispose(), this.particles = null, this.sources = []
+       }
+       puff(tt, pt) {
+         let {
+           x: ht,
+           y: Lt,
+           z: Rt,
+           h: At,
+           faces: bt
+         } = pt;
+         const Ut = function(tt, pt, ht, Lt, Rt) {
+             const [At, bt, Ut] = Rt[Math.floor(Math.random() * Rt.length)], Gt = .04, et = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + .1, kt = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + ht - .1, mt = [et(At, tt, 1), et(bt, pt, Lt), et(Ut, … [truncated]
+             return {
+ ... (3 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1242-L1272` → after: `L15341-L15383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15341-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15341-L15383) · [Before (L1242-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1242-L1272)

```diff
-           }, pP.contract), (0, dP.jsx)("span", {
-             className: "SecretSantaCircleBadge",
-             style: {
-               left: `${pP.badgeLeft}%`,
-               top: `${pP.badgeTop}%`
-             },
-             children: (0, dP.jsx)(CP.b, {
-               name: wJ
-             })
-           }, `badge-${pP.contract}`)]
-         }), (0, dP.jsx)("div", {
-           className: "SecretSantaMinimapArrowClip",
-           children: (0, dP.jsx)("div", {
-             ref: fP.bindArrow,
-             className: "SecretSantaMinimapArrow",
-             children: (0, dP.jsxs)("svg", {
- ... (15 more removed lines; see GitHub link above)
+           }(ht, Lt, Rt, At, bt),
+           {
+             style: Gt
+           } = this,
+           et = this.particles ??= tt.createParticles(hf(Gt, Math.ceil(Gt.count * jG * Gt.life[1]) + 4), Ut);
+         et.moveTo(Ut.pos, Ut.half);
+         const [kt, mt, Tt] = Ut.out, Ot = Gt.spread;
+         et.setDirections([kt - Ot, .6 + mt, Tt - Ot], [kt + Ot, 1 + mt, Tt + Ot]), et.emit(Gt.count)
+       }
+     }
+     const kK = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0]
+ ... (27 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1275-L1294` → after: `L15415-L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15415-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15415-L15459) · [Before (L1275-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1275-L1294)

```diff
-         }), "lost" === vP && (0, dP.jsxs)("div", {
-           className: "SecretSantaLost",
-           children: [(0, dP.jsx)("span", {
-             className: "SecretSantaLostIcon",
-             children: (0, dP.jsx)(CP.b, {
-               name: "snowflake"
-             })
-           }), (0, dP.jsx)("span", {
-             className: "SmallTextBold",
-             children: jP("secretSantaHud:lost")
-           })]
-         })]
-       })
-     }));
- 
-     function eJ(PP) {
- ... (4 more removed lines; see GitHub link above)
+         }
+         this.glow.onAfterRender(tt)
+       }
+       dispose(tt) {
+         this.clear(tt), this.glow.dispose(), this.builtVersion = -1
+       }
+       rebuild(tt) {
+         this.clear(tt), this.builtVersion = this.store.version();
+         const pt = [];
+         for (const {
+             entry: ht
+           }
+           of this.store.colliders()) ht.on && ht.live.some(Boolean) && (this.addBeams(tt, ht), pt.push(ht)), ht.blockers.length > 0 && this.addMarkers(tt, ht);
+         this.glow.setSources(pt)
+       }
+       addBeams(tt, pt) {
+ ... (29 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1298-L1299` → after: `L15468-L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15468-L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15468-L15474) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1298-L1299)

```diff
-     function dJ(PP) {
-       return Math.min(91, Math.max(9, PP))
+     function QK(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
+         At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
+       const bt = Rt / 2,
+         Ut = Rt + At;
+       for (const Gt of [-bt, bt])
+         for (const Rt of [-bt, bt]) UK(tt, pt, ht + Gt, Lt + Rt, Ut, At, At), UK(tt, pt + Gt, ht, Lt + Rt, At, Ut, At), UK(tt, pt + Gt, ht + Rt, Lt, At, At, Ut)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1303-L1312` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15478) · [Before (L1303-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1303-L1312)

```diff
-       let {
-         bells: JP
-       } = PP;
-       return (0, dP.jsx)("div", {
-         className: GP()("SecretSantaFrost", `Bells-${JP}`),
-         "aria-hidden": "true",
-         children: (0, dP.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+       return pt => tt.isBlockInLoadedChunk(pt[0], pt[1], pt[2]) && 0 === tt.getBlockId(pt[0], pt[1], pt[2])
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1316-L1330` → after: `L15482-L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15482-L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15482-L15490) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1316-L1330)

```diff
-       let {
-         bells: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, gP.A)();
-       return (0, dP.jsxs)("span", {
-         className: GP()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${JP}`),
-         children: [(0, dP.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, dP.jsx)(CP.b, {
-             name: "bell"
-           })
-         }), " ", RP(2 === JP ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
+       return tt.map((tt => {
+         let {
+           free: pt,
+           blocked: ht,
+           gaps: Lt,
+           supports: Rt
+         } = tt;
+         return `${pt.join(";")}|${ht.join(";")}|${Lt.join(";")}|${Rt.join(";")}`
+       })).join("/")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1335-L1379` → after: `L15493-L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15493-L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15493-L15502) · [Before (L1335-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1335-L1379)

```diff
-     function MJ(PP) {
-       var JP, RP;
-       let {
-         controller: AP
-       } = PP;
-       const fP = (0, vP.l)(XP, AP.getView());
-       return (0, dP.jsxs)(dP.Fragment, {
-         children: [fP.shown && (0, dP.jsx)(KJ, {
-           bells: fP.bells
-         }), (0, dP.jsx)("div", {
-           ref: AP.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, dP.jsx)(GJ, {
-           controller: AP,
-           naughtyEndsAt: fP.naughtyEndsAt
- ... (29 more removed lines; see GitHub link above)
+     function DK(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
+       const At = pt[0],
+         bt = {
+           positions: [],
+           indices: []
+         };
+       for (const [Ut, Gt, et] of pt) QK(bt, Ut - At[0] + .5, Gt - At[1] + .5, et - At[2] + .5, Lt, Rt);
+       return tt.createGameMesh(bt, ht, At)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1381-L1426` → after: `L15504-L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15504-L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15504-L15590) · [Before (L1381-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1381-L1426)

```diff
- 
-     function UJ(PP) {
-       let {
-         controller: JP,
-         market: RP,
-         hint: AP,
-         pulse: sP,
-         treeLightsOn: SP,
-         rush: lP,
-         santaDistricts: wP
-       } = PP;
-       const {
-         t: IP
-       } = (0, gP.A)(), [jP, vP] = (0, fP.useState)(null);
-       (0, UP.n)(jP, tJ);
-       const yP = lP ? wP : QJ;
- ... (30 more removed lines; see GitHub link above)
+     class MK {
+       constructor(tt) {
+         this.store = tt, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
+       }
+       onAfterRender(tt, pt, ht) {
+         var Lt;
+         const Rt = null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name;
+         if (Rt !== tL && Rt !== Jh) return void("" !== this.shownKey && this.show(tt, "", []));
+         const At = performance.now();
+         if (At - this.lastCheckMs >= 200 && (this.lastCheckMs = At, Rt === tL ? this.check(tt, ht) : this.preview(tt, ht)), this.pulses.length > 0) {
+           const pt = 1 + .12 * Math.sin(At / 1e3 * 1.25 * Math.PI * 2),
+             ht = [pt, pt, pt];
+           for (const Lt of this.pulses) tt.setGameMesh(Lt, {
+             scale: ht
+           })
+         }
+ ... (71 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1428-L1442` → after: `L15592-L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15592-L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15592-L15683) · [Before (L1428-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1428-L1442)

```diff
- 
-     function tJ(PP) {
-       const JP = () => {
-         const JP = PP.getBoundingClientRect();
-         let RP = 0;
-         for (const PP of EJ()) PP.left < JP.right && PP.right > JP.left && (RP = Math.max(RP, PP.bottom));
-         const AP = (0, UP.j)(JP.left, JP.right, RP);
-         bJ(PP, "--ss-map-top", RP + 6), bJ(PP, "--ss-map-bottom", null === AP ? null : (0, UP.h)(PP) - AP + 6)
-       };
-       JP();
-       const RP = VJ(JP);
-       return {
-         layout: JP,
-         clear: () => {
-           RP(), PP.style.removeProperty("--ss-map-top"), PP.style.removeProperty("--ss-map-bottom")
+     class CK {
+       constructor() {
+         this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
+       }
+       apply(tt) {
+         if (!tt.baf2TermOpen) return !1;
+         tt.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [pt, ht] of tt.baf2TermItems) ht > 0 ? this.stored.set(pt, ht) : this.stored.delete(pt);
+         if (tt.baf2TermHeld && (this.held = new Map(tt.baf2TermHeld)), this.pending = this.pending.filter((pt => pt.seq > tt.baf2TermAcked)), this.silos = tt.baf2TermSilos, this.readOnly = tt.baf2TermReadOnly, this.pocket = !0 === tt.baf2TermPocket, tt.baf2TermReset) this.resort( … [truncated]
+         else {
+           const tt = new Set(this.order);
+           for (const pt of this.stored.keys()) tt.has(pt) || this.order.push(pt)
+         }
+         return this.changed(), !0
+       }
+       resort() {
+ ... (76 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1448-L1449` → after: `L15725-L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15725-L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15725-L15733) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1448-L1449)

```diff
-       const AP = null === RP ? "" : `${Math.ceil(RP)}px`;
-       PP.style.getPropertyValue(JP) !== AP && PP.style.setProperty(JP, AP)
+       return function(tt, pt, ht, Lt) {
+         var Rt, At;
+         const bt = pt.split("|")[0],
+           Ut = tt.isBlock(pt) ? pt : tt.isBlock(bt) ? bt : null;
+         if (null === Ut || "rock" !== tt.harvestType(Ut) || tt.dropsNothing(Ut) && !jL.has(bt)) return null;
+         const Gt = ht && "rock" === tt.harvests(ht) ? null !== (Rt = tt.level(ht)) && void 0 !== Rt ? Rt : 0 : null,
+           et = null !== (At = null !== Lt && void 0 !== Lt ? Lt : tt.harvestLevel(Ut)) && void 0 !== At ? At : 0;
+         return (null !== Gt ? et <= Gt : 0 === tt.harvestLevel(Ut)) ? null : qL(tt, et)
+       }(lK, tt, pt, ht)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1452-L1464` → after: `L15736-L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15736-L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15736-L15752) · [Before (L1452-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1452-L1464)

```diff
-     function VJ(PP) {
-       const JP = document.querySelector(`.${fJ.l}`),
-         RP = new ResizeObserver(PP);
-       for (const sP of [document.querySelector(`.${fJ.h}`), JP]) sP && RP.observe(sP);
-       const AP = new MutationObserver(PP),
-         fP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".TopRightElementsRight");
-       return fP && AP.observe(fP, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
-         RP.disconnect(), AP.disconnect()
-       }
+     function sK(tt, pt) {
+       return function(tt, pt, ht) {
+         if (pt === iL[0]) return [(0, Nt.xe)({
+           translationKey: "buildAFactory2Game:toolNeededAny"
+         }, Nt.I.whiteUiText)];
+         const Lt = ht.split("|")[0],
+           Rt = tt.isBlock(Lt) ? tt.displayName(Lt) : void 0,
+           At = "string" === typeof Rt ? Rt : Rt && "translationKey" in Rt ? `$t(${Rt.translationKey})` : Lt;
+         return [(0, Nt.xe)({
+           translationKey: "buildAFactory2Game:toolNeeded",
+           params: {
+             block: At
+           }
+         }, Nt.I.whiteUiText), (0, Nt.xe)({
+           translationKey: `item:${(0,Nt.Ue)(pt)}`
+         }, Nt.I.yellowUiText)]
+ ... (1 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1467-L1470` → after: `L15764-L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15764-L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15764-L15765) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1467-L1470)

```diff
-     function EJ() {
-       const PP = `.${fJ.l}`,
-         JP = document.querySelectorAll(`.${fJ.h}, ${PP} .TopRightIcon:not(.TopRightTray *), ${PP} .CondensedSocialBarInner`);
-       return Array.from(JP, (PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0 && PP.height > 0))
+     function uK(tt) {
+       return tt.endsWith(" Ore")
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1472-L1514` → after: `L15767-L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15767-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15767-L15878) · [Before (L1472-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1472-L1514)

```diff
-     const uJ = (0, fP.memo)((function(PP) {
-       let {
-         controller: JP,
-         status: RP,
-         endsAt: AP,
-         bells: sP,
-         treeLitAt: SP,
-         rush: GP,
-         rushBannerAt: lP
-       } = PP;
-       const {
-         t: wP
-       } = (0, gP.A)(), [IP, jP] = (0, fP.useState)(null);
-       return function(PP) {
-         (0, fP.useLayoutEffect)((() => {
-           if (!PP) return;
- ... (27 more removed lines; see GitHub link above)
+     const PK = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       gK = [],
+       FK = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: PK,
+         plan: null,
+         atomic: gK
+       },
+ ... (96 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1516-L1547` → after: `L15880-L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15880-L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15880-L15927) · [Before (L1516-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1516-L1547)

```diff
-               GP > 0 && (PP.style.top = `${PP.getBoundingClientRect().top+GP}px`);
-               const lP = Math.max(0, ...SP.map((PP => PP.bottom - sP.top)));
-               (0, sJ.m)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (RP = Math.max(RP, Math.ceil(PP.getBoundingClientRect().top + lP)), JP.style.setProperty("--ss-top-bar-bottom", `${RP}px`))
-             },
-             sP = () => {
-               window.innerWidth !== AP && (AP = window.innerWidth, RP = 0), fP()
-             };
-           fP();
-           const SP = new ResizeObserver(fP);
-           SP.observe(PP);
-           const GP = VJ(fP),
-             lP = new MutationObserver((PP => {
-               PP.some((PP => {
-                 const JP = PP.target instanceof Element ? PP.target : PP.target.parentElement;
-                 return !(null !== JP && void 0 !== JP && JP.closest(".SecretSantaClock"))
-               })) && fP()
- ... (16 more removed lines; see GitHub link above)
+             }(tt, pt, ht);
+             if (null !== Lt) return Lt;
+             const Rt = HL(tt, pt, ht);
+             return null === Rt.mode && null === Rt.next ? PK : Rt
+           }(tt.blockIdToBlockName(ht), Ut, Gt),
+           It = this.plan,
+           Qt = et && Kt ? this.rowsOf(et.rootName, Tt) : gK,
+           Yt = this.snapshot;
+         if (!(null === Kt ? !Yt.visible : Yt.visible && Kt === Yt.info && (Bt = it, Dt = Yt.tool, Bt === Dt || null !== Bt && null !== Dt && Bt.key === Dt.key && Bt.held === Dt.held && Bt.needed === Dt.needed) && function(tt, pt) {
+             return tt === pt || null !== tt && null !== pt && tt.key === pt.key && JSON.stringify([tt.params, tt.keys]) === JSON.stringify([pt.params, pt.keys])
+           }(qt, Yt.live) && function(tt, pt) {
+             return tt.mode === pt.mode && tt.detail === pt.detail && tt.next === pt.next && tt.nextState === pt.nextState
+           }(ot, Yt.wrench) && ir(It, Yt.plan) && Qt === Yt.atomic)) {
+           var Bt, Dt;
+           this.snapshot = null === Kt ? {
+             ...Yt,
+ ... (32 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1549-L1571` → after: `L15929-L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15929-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L15929-L16112) · [Before (L1549-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1549-L1571)

```diff
-         }), [PP])
-       }(IP), (0, dP.jsxs)("div", {
-         ref: jP,
-         className: "SecretSantaTop",
-         children: [(0, dP.jsxs)("div", {
-           className: "SecretSantaTopBar",
-           children: [(0, dP.jsx)(PR, {
-             endsAt: AP,
-             rush: GP
-           }), RP && (0, dP.jsxs)("span", {
-             className: "SecretSantaScore",
-             children: [(0, dP.jsxs)("span", {
-               className: "SecretSantaPoints",
-               children: [(0, dP.jsx)(CP.b, {
-                 name: "star"
-               }), " ", RP.santaStatusPoints]
- ... (7 more removed lines; see GitHub link above)
+           return !0
+         }(ht, ((pt, ht, Lt) => function(tt, pt, ht, Lt) {
+           if (!tt.isBlockInLoadedChunk(pt, ht, Lt)) return;
+           const Rt = tt.getBlockId(pt, ht, Lt);
+           return 0 === Rt ? null : tt.getMetaInfo(Rt).rootName
+         }(tt, pt, ht, Lt))))
+       }
+       liveMoved(tt) {
+         var pt;
+         const {
+           livePos: ht
+         } = this;
+         return null === tt || tt[0] !== ht[0] || tt[1] !== ht[1] || tt[2] !== ht[2] || (null === (pt = this.live) || void 0 === pt ? void 0 : pt.version()) !== this.liveVersion
+       }
+       updatePlan(tt) {
+         const pt = null === tt ? "" : tt.join(","),
+ ... (168 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1573-L1585` → after: `L16114-L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16114-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16114-L16119) · [Before (L1573-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1573-L1585)

```diff
-         }), RP && (0, dP.jsx)(JR, {
-           status: RP,
-           bells: sP,
-           treeLitAt: SP
-         }), (0, dP.jsx)(pJ, {
-           controller: JP
-         }), (0, dP.jsx)(cJ, {
-           shownAt: lP
-         }), (0, dP.jsx)(XJ, {
-           controller: JP
-         })]
-       })
-     }));
+         })
+       })),
+       xK = [],
+       HK = [
+         [0, -1, 0]
+       ];
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1588-L1608` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16122-L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16122-L16124) · [Before (L1588-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1588-L1608)

```diff
-       let {
-         endsAt: JP,
-         rush: RP
-       } = PP;
-       const AP = (0, SJ.g)(JP);
-       return 0 === JP ? (0, dP.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, dP.jsxs)("span", {
-         className: GP()("SecretSantaClock", {
-           Rush: RP,
-           Urgent: AP <= 30
-         }),
-         children: [(0, dP.jsx)(CP.b, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
- ... (5 more removed lines; see GitHub link above)
+       const pt = [tt];
+       for (let ht = 1; ht <= 4; ht++) ht > 1 && pt.push(`${tt}|meta|rot${ht}`), pt.push(`${tt}|meta|rot${ht}|Running`);
+       return pt
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1610-L1678` → after: `L16126-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16126-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16126-L16128) · [Before (L1610-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1610-L1678)

```diff
-     const JR = (0, fP.memo)((function(PP) {
-       let {
-         status: JP,
-         bells: RP,
-         treeLitAt: AP
-       } = PP;
-       const {
-         t: fP
-       } = (0, gP.A)(), sP = Math.min(2, Math.max(0, JP.santaStatusHunters)), SP = JP.santaStatusScarf, GP = (0, dP.jsx)(hJ, {
-         scarf: SP,
-         hat: JP.santaStatusHat
-       });
-       let lP = (0, dP.jsx)("span", {
-         children: aJ(fP("secretSantaHud:youWearLook", {
-           look: HJ
-         }), GP)
- ... (53 more removed lines; see GitHub link above)
+ 
+     function cK(tt, pt) {
+       return [Math.floor(tt[0] / pt), Math.floor(tt[1] / pt), Math.floor(tt[2] / pt)]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1682-L1686` → after: `L16132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16132) · [Before (L1682-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1682-L1686)

```diff
-       let [AP, fP, sP] = PP;
-       return {
-         pos1: [AP - JP, fP, sP - JP],
-         pos2: [AP + JP, fP + RP, sP + JP]
-       }
+       return `${tt},${pt},${ht}`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1690-L1767` → after: `L16136-L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16136-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16136-L16150) · [Before (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1690-L1767)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const RP = .45 * JP;
-       return [{
-         texture: "square_particle",
-         ...gR(PP, RP, 1.4 * JP),
-         dir1: [-.7, .5, -.7],
-         dir2: [.7, 1.4, .7],
-         minEmitPower: .5,
-         maxEmitPower: 1,
-         minLifeTime: .8,
-         maxLifeTime: 1.4,
-         minSize: .18 * JP,
-         maxSize: .34 * JP,
-         manualEmitCount: Math.round(26 * JP),
-         gravity: [0, .6, 0],
-         velocityGradients: [{
- ... (62 more removed lines; see GitHub link above)
+       const pt = tt.split("|")[0];
+       if (!ph(pt)) return xK;
+       const ht = Dp[pt];
+       if (Vp(ht)) return HK;
+       const Lt = zf(tt);
+       return cp(ht) ? [
+         [-Lt[0], -Lt[1], -Lt[2]]
+       ] : kR(ht) ? function(tt, pt) {
+         const ht = tt[0] - 2 * pt[0],
+           Lt = tt[2] - 2 * pt[2],
+           Rt = [];
+         for (let At = -1; At <= 1; At++)
+           for (let pt = -1; pt <= 1; pt++) Rt.push([ht + At, tt[1], Lt + pt]);
+         return Rt
+       }([0, 0, 0], Lt) : xK
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1769-L1791` → after: `L16152-L16157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16152-L16157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16152-L16157) · [Before (L1769-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1769-L1791)

```diff
- 
-     function vR(PP, JP) {
-       return {
-         texture: "glint",
-         ...gR(PP, .9, 1.9),
-         dir1: [-.5, .6, -.5],
-         dir2: [.5, 1.6, .5],
-         minEmitPower: .6,
-         maxEmitPower: 1.2,
-         minLifeTime: .8,
-         maxLifeTime: 1.5,
-         minSize: .05,
-         maxSize: .13,
-         manualEmitCount: JP,
-         gravity: [0, .4, 0],
-         velocityGradients: [{
- ... (7 more removed lines; see GitHub link above)
+     const EK = [.5, .5, .5],
+       SK = [.2, .8, .3],
+       JK = [.45, 1, .5];
+     class ti {
+       constructor() {
+         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1793-L1838` → after: `L16159-L16301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16159-L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16159-L16301) · [Before (L1793-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1793-L1838)

```diff
-     }
-     var yR = RP(115);
-     const zR = "harp_pling",
-       pR = "cloth1",
-       xR = [
-         [0, .55, 1],
-         [110, .55, 1.5]
-       ],
-       LR = [
-         [0, .5, 1],
-         [85, .5, 1.26],
-         [170, .5, 1.5],
-         [255, .45, 2]
-       ],
-       HR = [
-         [0, .5, 1.5],
- ... (30 more removed lines; see GitHub link above)
+       index(tt) {
+         this.indexed = !0;
+         for (const pt of qp)
+           for (const ht of VK(pt)) {
+             const pt = tt.blockNameToBlockId(ht, !0),
+               Lt = aK(ht);
+             null !== pt && Lt.length > 0 && (this.offsetsList.push(Lt), this.offsetsIndexById[pt] = this.offsetsList.length)
+           }
+       }
+       onAfterRender(tt, pt) {
+         this.indexed || this.index(tt);
+         const ht = performance.now();
+         if (ht - this.lastCheckMs < 100) return;
+         this.lastCheckMs = ht, this.checks++;
+         const Lt = yO.e.Bm,
+           [Rt, At, bt] = cK(pt, Lt);
+ ... (127 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1842-L1885` → after: `L16326-L16328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16326-L16328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16326-L16328) · [Before (L1842-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1842-L1885)

```diff
-       constructor(PP, JP) {
-         this.api = PP, this.localPlayerId = JP, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, yR.isMobile)() ? .6 : 1, PP.preloadSounds([zR, nR, pR])
-       }
-       reset() {
-         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
-       }
- ... (28 more removed lines; see GitHub link above)
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ai;
+         this.style = tt, this.particles = null, this.points = new Float32Array(800), this.budget = Ri, this.lastMs = 0
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1887-L1901` → after: `L16330-L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16330-L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16330-L16331) · [Before (L1887-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1887-L1901)

```diff
-       receiveFx(PP) {
-         let {
-           santaFxKind: JP,
-           santaFxAt: RP
-         } = PP;
-         if (this.api.particlesEnabled())
-           if ("caughtSanta" === JP) RP && this.burst(jR(RP));
-           else if ("toTunnel" === JP) this.later(300, (() => {
-           const [PP, JP, RP] = this.ahead();
-           this.burst([vR([PP, JP - 1, RP], 36)])
-         }));
-         else {
-           const [PP, JP, RP] = this.ahead();
-           this.burst(jR([PP, JP - .6, RP], .8))
-         }
+       static blade() {
+         return new Gi(bi)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1903-L1918` → after: `L16333-L16341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16333-L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16333-L16341) · [Before (L1903-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1903-L1918)

```diff
-       frame(PP) {
-         const {
-           cameraPosition: JP,
-           cameraDirection: RP
-         } = PP;
-         this.camera[0] = JP[0], this.camera[1] = JP[1], this.camera[2] = JP[2], this.look[0] = RP[0], this.look[1] = RP[1], this.look[2] = RP[2];
-         const AP = performance.now(),
-           fP = Math.min(.1, (AP - (this.lastFrameAt || AP)) / 1e3);
-         this.lastFrameAt = AP;
-         for (const SP of this.layers) {
-           if (0 === SP.volume && 0 === SP.target && !SP.sound) continue;
-           SP.target > 0 && !SP.sound && (SP.sound = this.api.playSound(this.localPlayerId, nR, 0, SP.rate, void 0, !0));
-           const PP = (SP.target > SP.volume ? 3 : 1.2) * fP;
-           var sP;
-           if (SP.volume = SP.target > SP.volume ? Math.min(SP.target, SP.volume + PP) : Math.max(SP.target, SP.volume - PP), SP.volume <= 0 && 0 === SP.target) this.silence(SP);
-           else null === (sP = SP.sound) || void 0 === sP || sP.setRelativeVolume(SP.volume)
+       SK(tt, pt) {
+         const ht = Math.min(pt.arcStruck, pt.arcPoints.length);
+         this.draw(tt, [pt.arcFrom, ...pt.arcPoints], pt.arcPoints.slice(0, ht))
+       }
+       onBlade(tt, pt) {
+         const [ht, Lt, Rt] = pt.bladeCentre, [At, bt] = pt.bladeFacing, Ut = ht - 1.5 * At, Gt = Rt - 1.5 * bt, et = Math.atan2(bt, At), kt = [];
+         for (let mt = 0; mt <= 8; mt++) {
+           const tt = et - Ui / 2 + Ui * mt / 8;
+           kt.push([Ut + 2.5 * Math.cos(tt), Lt, Gt + 2.5 * Math.sin(tt)])
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1928` → after: `L16347-L16412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16347-L16412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16347-L16412) · [Before (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1928)

```diff
-         null === (JP = PP.sound) || void 0 === JP || JP.stop(), PP.sound = null, PP.volume = 0
+         null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
+       }
+       draw(tt, pt, ht) {
+         if (!tt.particlesEnabled() || pt.length < 2) return;
+         const Lt = performance.now();
+         this.budget = Math.min(Ri, this.budget + (Lt - this.lastMs) / 1e3 * Ri), this.lastMs = Lt;
+         const Rt = [];
+         let At = 0,
+           bt = pt[0];
+         for (const it of pt.slice(1)) {
+           const tt = Math.min(48, Math.round(Math.hypot(it[0] - bt[0], it[1] - bt[1], it[2] - bt[2]) * this.style.perBlock));
+           Rt.push([bt, it, tt]), At += tt, bt = it
+         }
+         const Ut = ht.length;
+         At += 10 * Ut;
+         const Gt = At > this.budget ? this.budget / At : 1;
+ ... (50 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1930-L1935` → after: `L16414-L16426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16414-L16426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16414-L16426) · [Before (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1930-L1935)

```diff
-       stopLater(PP) {
-         const JP = PP.sound,
-           RP = window.setTimeout((() => {
-             this.timers.delete(RP), PP.sound === JP && 0 === PP.target && this.silence(PP)
-           }), PP.volume / 1.2 * 1e3 + 150);
-         this.timers.add(RP)
+     }
+     const ei = new Set(["Sky Spring"]);
+ 
+     function ki(tt, pt, ht) {
+       const Lt = tt.split("|")[0];
+       return "Air" !== pt || ht || ! function(tt) {
+         const pt = tt.split("|")[0];
+         return void 0 !== Sp[pt] || ei.has(pt)
+       }(Lt) ? null : tt
+     }
+     class mi {
+       constructor() {
+         this.lastTapAt = -1 / 0
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1937-L1939` → after: `L16428-L16430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16428-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16428-L16430) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1937-L1939)

```diff
-       ahead() {
-         const [PP, JP, RP] = this.camera, [AP, fP, sP] = this.look;
-         return [PP + 1.8 * AP, JP + 1.8 * fP - .35, RP + 1.8 * sP]
+       isNewPress(tt) {
+         const pt = tt - this.lastTapAt >= 300;
+         return this.lastTapAt = tt, pt
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1941-L1945` → after: `L16432-L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16432-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16432-L16435) · [Before (L1941-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1941-L1945)

```diff
-       later(PP, JP) {
-         const RP = window.setTimeout((() => {
-           this.timers.delete(RP), JP()
-         }), PP);
-         this.timers.add(RP)
+     }
+     class Ti {
+       constructor() {
+         this.presses = new mi, this.predicted = null
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1947-L1950` → after: `L16437-L16442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16437-L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16437-L16442) · [Before (L1947-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1947-L1950)

```diff
-       play(PP) {
-         for (const [JP, RP, AP] of PP) 0 === JP ? this.api.playSound(this.localPlayerId, zR, RP, AP) : this.later(JP, (() => {
-           this.api.playSound(this.localPlayerId, zR, RP, AP)
-         }))
+       tap(tt, pt) {
+         const ht = this.presses.isNewPress(pt);
+         return ht && (this.predicted = {
+           station: tt,
+           at: pt
+         }), ht
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1952-L1953` → after: `L16444-L16446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16444-L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16444-L16446) · [Before (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1952-L1953)

```diff
-       burst(PP) {
-         for (const JP of PP) this.api.playParticleEffect(aR(JP, this.particleShare))
+       consumeServerOpen(tt, pt) {
+         const ht = this.predicted;
+         return !(null === ht || ht.station !== tt || pt - ht.at > 2e3) && (this.predicted = null, !0)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1957-L1977` → after: `L16450-L16451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16450-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16450-L16451) · [Before (L1957-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1957-L1977)

```diff
-       constructor(PP) {
-         this.api = PP, this.wait = null
-       }
-       Xg(PP) {
-         const JP = performance.now();
-         this.wait = {
-           min: PP.santaFlyoverMin,
-           max: PP.santaFlyoverMax,
-           start: PP.santaFlyoverStart,
-           until: JP + PP.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: JP
-         }
-       }
-       frame(PP) {
- ... (5 more removed lines; see GitHub link above)
+       constructor() {
+         this.thrustAt = -1 / 0
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1979-L1998` → after: `L16453-L16454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16453-L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16453-L16454) · [Before (L1979-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L1979-L1998)

```diff
-       isLoaded(PP, JP) {
-         let {
-           min: RP,
-           max: AP,
-           start: fP
-         } = PP;
-         if (JP[0] < RP[0] || JP[0] > AP[0] || JP[2] < RP[2] || JP[2] > AP[2]) return !1;
-         const sP = EP.d.hg,
-           SP = PP => PP.map((PP => Math.floor(PP / sP))),
-           GP = [SP(JP), SP(fP)],
-           [lP, wP] = [SP(RP), SP(AP)];
-         for (let IP = lP[0]; IP <= wP[0]; IP++)
-           for (let PP = lP[1]; PP <= wP[1]; PP++)
-             for (let JP = lP[2]; JP <= wP[2]; JP++) {
-               if (GP.some((RP => {
-                   let [AP, fP, sP] = RP;
- ... (4 more removed lines; see GitHub link above)
+       lit(tt, pt) {
+         return tt && (this.thrustAt = pt), pt - this.thrustAt < 200
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2001-L2002` → after: `L16457-L16481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16457-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16457-L16481) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2001-L2002)

```diff
-     var WR = RP(42932),
-       mR = RP(1554);
+     const ri = [.1, .05, .1],
+       fi = {
+         texture: "effect_5",
+         capacity: Math.ceil(48),
+         minLifeTime: .35,
+         maxLifeTime: .8,
+         minEmitPower: 1,
+         maxEmitPower: 2,
+         minSize: .2,
+         maxSize: .45,
+         emitRate: 0,
+         gravity: [0, -2, 0],
+         dir1: [-.15, -1, -.15],
+         dir2: [.15, -1, .15],
+         colorGradients: [{
+           timeFraction: 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2004-L2011` → after: `L16483-L16484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16483-L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16483-L16484) · [Before (L2004-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2004-L2011)

```diff
-       constructor(PP) {
-         this.api = PP, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
-           this.xg()
-         }), 5e3), this.resized = () => {
-           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
-             this.timer = null, this.xg()
-           }), 400)
-         }, window.addEventListener("resize", this.resized), this.xg()
+       constructor() {
+         this.flames = new Map, this.lit = new Set, this.hold = new Oi, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2013-L2014` → after: `L16486-L16494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16486-L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16486-L16494) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.xg()
+       SK(tt, pt) {
+         for (const [ht, Lt] of pt.baf2JetFlames) tt.isLocalPlayer(ht) || (Lt ? this.lit.add(ht) : this.lit.delete(ht))
+       }
+       onAfterRender(tt, pt) {
+         const ht = performance.now(),
+           Lt = this.hold.lit(this.selfThrusting(tt, pt), ht);
+         for (const [Rt, At] of this.flames)(Rt === pt ? Lt : this.lit.has(Rt)) || this.setEmitting(At, !1), Rt === pt || tt.getPositionView(Rt) ? !At.emitting && ht - At.offAt >= 1300 && (At.particles.stop(), this.flames.delete(Rt)) : (At.particles.dispose(), this.flames.delete(R … [truncated]
+         Lt && this.draw(tt, pt, pt);
+         for (const Rt of this.lit) this.draw(tt, pt, Rt)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2017` → after: `L16497-L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16497-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16497-L16498) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2017)

```diff
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+         for (const tt of this.flames.values()) tt.particles.dispose();
+         this.flames.clear(), this.lit.clear()
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2019-L2033` → after: `L16500-L16528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16500-L16528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16500-L16528) · [Before (L2019-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2019-L2033)

```diff
-       xg() {
-         var PP, JP, RP;
-         const AP = (0, mR.U)().gameRender(),
-           fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.backing) && void 0 !== PP ? PP : null === AP || void 0 === AP ? void 0 : AP.canvas,
-           sP = null !== (JP = null === fP || void 0 === fP ? void 0 : fP.width) && void 0 !== JP ? JP : 0,
-           SP = null !== (RP = null === fP || void 0 === fP ? void 0 : fP.height) && void 0 !== RP ? RP : 0;
-         if (sP <= 0 || SP <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const GP = window.innerWidth / window.innerHeight,
-           lP = (0, WR.i)(sP, SP),
-           wP = this.sent;
-         if (wP && Math.abs(GP / wP.aspect - 1) < .02 && Math.abs(lP / wP.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: GP,
-           tagScale: lP
-         };
+       selfThrusting(tt, pt) {
+         var ht;
+         const Lt = tt.getLocalPlayerMovement();
+         return !!Lt && (null !== (Rt = {
+           option: null !== (ht = tt.getClientOption(pt, "jumpHoldThrust")) && void 0 !== ht ? ht : null,
+           jumping: Lt.jumpHeld,
+           onGround: Lt.onGround,
+           alive: tt.isAlive(pt)
+         }).option && Rt.option.maxUpSpeed >= 0 && Rt.jumping && !Rt.onGround && Rt.alive);
+         var Rt
+       }
+       draw(tt, pt, ht) {
+         var Lt, Rt;
+         const At = this.pos;
+         if (!tt.readDrawnPosition(ht, At)) return;
+         const bt = tt.readDrawnPosition(pt, this.camera) ? this.camera : At;
+ ... (13 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2035-L2036` → after: `L16530-L16535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16530-L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16530-L16535) · [Before (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2035-L2036)

```diff
-           santaViewAspect: GP,
-           santaTagScale: lP
+           particles: tt.createParticles(fi, {
+             pos: ht,
+             half: ri
+           }),
+           emitting: !1,
+           offAt: performance.now()
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2038` → after: `L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16537) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2038)

```diff
-         this.api.sendMessageToServer("secretSantaView", IP)
+         return this.flames.set(pt, Lt), Lt
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2041-L2102` → after: `L16540-L16548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16540-L16548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16540-L16548) · [Before (L2041-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2041-L2102)

```diff
-     var rR = RP(43668),
-       XR = RP(43673),
-       oR = RP(40312);
-     const NR = [{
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
-         points: 100
- ... (46 more removed lines; see GitHub link above)
+ 
+     function ii(tt) {
+       return "Reactor Frame" === zh("reactor", tt)
+     }
+ 
+     function qi(tt) {
+       return Xh("reactor", tt) && !ii(tt) && (tt.startsWith("Reactor Glass") || tt.startsWith("Reactor Port"))
+     }
+     const oi = "baf2Goal";
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2105-L2107` → after: `L16551-L16565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16551-L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16551-L16565) · [Before (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2105-L2107)

```diff
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = PP => {
-           this.element = PP, this.drawn = -1, this.drawnClosable = !1
-         }
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [oR.m.subscribe("setDirectionArrow", (tt => {
+           let {
+             id: pt,
+             position: ht
+           } = tt;
+           pt === oi && (this.goal = ht, this.checkedAt = -1 / 0)
+         })), oR.m.subscribe("clearDirectionArrow", (tt => {
+           let {
+             id: pt
+           } = tt;
+           null !== pt && pt !== oi || (this.goal = null, this.open = null)
+         }))]
+       }
+       dispose() {
+         for (const tt of this.subs) oR.m.unsubscribe(tt)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2109-L2110` → after: `L16567-L16602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16567-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16567-L16602) · [Before (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2109-L2110)

```diff
-       isFirstMatches() {
-         return this.introCount() < 3
+       sideOf(tt, pt, ht, Lt) {
+         const Rt = this.goal;
+         if (!Rt) return 0;
+         ht - this.checkedAt > 1e3 && (this.checkedAt = ht, this.open = function(tt, pt) {
+           const [ht, Lt, Rt] = tt.map(Math.floor);
+           if (!qi(pt(ht, Lt, Rt))) return null;
+           for (const [At, bt] of [
+               [1, 0],
+               [0, 1]
+             ]) {
+             const tt = pt(ht + At, Lt, Rt + bt),
+               Ut = pt(ht - At, Lt, Rt - bt);
+             if (ii(Ut) && qi(tt)) return [At, 0, bt];
+             if (ii(tt) && qi(Ut)) return [0 - At, 0, 0 - bt]
+           }
+           return null
+ ... (20 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2112-L2113` → after: `L16604-L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16604-L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16604-L16606) · [Before (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2112-L2113)

```diff
-       receiveFlyover(PP) {
-         this.armedUntil = performance.now() + PP + 3e3
+       onAfterRender(tt, pt) {
+         var ht;
+         this.api = tt, this.project = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.projectWorldPosToScreenPos) && void 0 !== ht ? ht : null, this.queued || this.Wr || (this.queued = !0, queueMicrotask(this.run))
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2115-L2117` → after: `L16608-L16613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16608-L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16608-L16613) · [Before (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2115-L2117)

```diff
-       close() {
-         const PP = performance.now();
-         this.closable(PP) && this.fadeOut(PP, 1)
+       dispose() {
+         this.Wr = !0;
+         for (const tt of this.moved.keys()) tt.style.transform = "";
+         this.moved.clear();
+         for (const tt of this.sideLabels.keys()) tt.style.transform = "";
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.FY)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2119` → after: `L16615-L16618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16615-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16615-L16618) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2119)

```diff
-       frame(PP) {
+       clear() {
+         for (const At of this.moved.keys()) At.isConnected || this.moved.delete(At);
+         for (const At of this.sideLabels.keys()) At.isConnected || this.sideLabels.delete(At);
+         if (0 === this.arrows.length) return;
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2121-L2124` → after: `L16620-L16653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16620-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16620-L16653) · [Before (L2121-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2121-L2124)

```diff
-           RP = this.snowAlpha(JP);
-         if ("off" === this.stage) {
-           if (!(RP >= 1 && (!PP || JP < this.armedUntil))) return void this.draw(0);
-           this.setStage("hold", JP)
+           pt = tt - this.refreshedAt > 1e3;
+         pt && (this.refreshedAt = tt, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
+         const ht = this.trackerBox(),
+           Lt = this.barsBox(),
+           Rt = this.toastBox(pt);
+         (ht || Lt || Rt) && pt && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
+         for (let At = 0; At < this.arrows.length; At++) {
+           const pt = this.arrows[At];
+           this.labelOffsets.set(pt, this.runLabelAside(pt, tt));
+           const bt = (ht ? this.shiftLeftOf(pt, ht) : 0) || this.shiftOnScreen(pt),
+             Ut = Math.min(Lt ? this.liftAbove(pt, Lt, bt) : 0, Rt ? this.liftAbove(pt, Rt, bt) : 0),
+             Gt = this.moved.get(pt);
+           if (0 !== bt || 0 !== Ut) {
+             const tt = 0 === Ut ? `translateX(${bt}px)` : `translate(${bt}px, ${Ut}px)`;
+             Gt !== tt && (pt.style.transform = tt, this.moved.set(pt, tt))
+           } else void 0 !== Gt && (pt.style.transform = "", this.moved.delete(pt))
+ ... (18 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2126-L2130` → after: `L16655-L16667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16655-L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16655-L16667) · [Before (L2126-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2126-L2130)

```diff
-         const AP = Math.min(1, (JP - this.stageAt) / 300);
-         if ("hold" === this.stage) {
-           if (RP >= 1) return void this.draw(AP);
-           if (!(JP < this.armedUntil)) return RP > 0 ? void this.draw(AP * RP) : (this.setStage("off", JP), void this.draw(0));
-           this.armedUntil = 0, this.startIntro(JP, AP)
+         return ht ? this.box : null
+       }
+       barsBox() {
+         if (this.barsStale) {
+           var tt;
+           this.barsStale = !1;
+           const pt = null === (tt = this.statBars[0]) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
+           this.bars = pt && pt.width > 0 && pt.height > 0 ? {
+             left: pt.left,
+             top: pt.top,
+             right: pt.right,
+             bottom: pt.bottom
+           } : null
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2132-L2134` → after: `L16669-L16682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16669-L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16669-L16682) · [Before (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2132-L2134)

```diff
-         if ("intro" === this.stage) {
-           if (this.drawClosable(this.closable(JP)), this.snowCleared ||= RP <= 0, !(JP >= this.introUntil || this.snowCleared && RP > 0)) return void this.draw(AP);
-           this.fadeOut(JP, this.drawn)
+         return this.bars
+       }
+       toastBox(tt) {
+         var pt;
+         const ht = null !== (pt = this.toasts[0]) && void 0 !== pt ? pt : null;
+         if (ht !== this.toastEl || tt && ht) {
+           this.toastEl = ht;
+           const tt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect();
+           this.toast = tt && tt.width > 0 && tt.height > 0 ? {
+             left: tt.left,
+             top: tt.top,
+             right: tt.right,
+             bottom: tt.bottom
+           } : null
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2136-L2137` → after: `L16684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16684) · [Before (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2136-L2137)

```diff
-         const fP = this.outFrom * (1 - (JP - this.stageAt) / 200);
-         fP <= 0 && this.setStage("off", JP), this.draw(Math.max(0, fP))
+         return this.toast
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2139-L2140` → after: `L16686-L16696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16686-L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16686-L16696) · [Before (L2139-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2139-L2140)

```diff
-       closable(PP) {
-         return "intro" === this.stage && PP - this.stageAt >= 1e3
+       liftAbove(tt, pt, ht) {
+         var Lt;
+         const Rt = this.anchorOf(tt);
+         if (!Rt) return 0;
+         const At = Rt.x + ht + (null !== (Lt = this.labelOffsets.get(tt)) && void 0 !== Lt ? Lt : 0),
+           {
+             halfWidth: bt,
+             labelled: Ut
+           } = this.extentOf(tt),
+           Gt = Rt.y + this.em * (Ut ? 6.2 : 3);
+         return Gt < pt.top - 6 || At + bt < pt.left - 6 || At - bt > pt.right + 6 ? 0 : pt.top - 6 - Gt
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2142-L2143` → after: `L16698-L16705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16698-L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16698-L16705) · [Before (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2142-L2143)

```diff
-       setStage(PP, JP) {
-         this.stage = PP, this.stageAt = JP, this.drawClosable(!1)
+       watch(tt) {
+         var pt, ht;
+         this.tracker && this.sizes.unobserve(this.tracker), null === (pt = this.hud) || void 0 === pt || pt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = tt, this.hud = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.closest(". … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         }))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2145-L2147` → after: `L16707-L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16707-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16707-L16717) · [Before (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2145-L2147)

```diff
-       startIntro(PP, JP) {
-         const RP = this.introCount();
-         IP.h.setItem(FR, RP + 1), this.introUntil = PP + (RP < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", PP), this.stageAt = PP - 300 * JP
+       shiftLeftOf(tt, pt) {
+         var ht;
+         const Lt = this.anchorOf(tt);
+         if (!Lt) return 0;
+         const {
+           y: Rt
+         } = Lt, At = Lt.x + (null !== (ht = this.labelOffsets.get(tt)) && void 0 !== ht ? ht : 0), bt = this.em, {
+           halfWidth: Ut,
+           labelled: Gt
+         } = this.extentOf(tt), et = Rt - bt, kt = At + Ut;
+         return Rt + bt * (Gt ? 6.2 : 3) < pt.top || et > pt.bottom || kt < pt.left - 6 || At - Ut > pt.right ? 0 : Math.max(pt.left - 6 - kt, 6 - (At - Ut))
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2149-L2150` → after: `L16719-L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16719-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16719-L16726) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2149-L2150)

```diff
-       fadeOut(PP, JP) {
-         this.outFrom = Math.max(0, JP), this.setStage("out", PP)
+       shiftOnScreen(tt) {
+         var pt;
+         const ht = this.anchorOf(tt);
+         if (!ht) return 0;
+         const {
+           halfWidth: Lt
+         } = this.extentOf(tt), Rt = ht.x + (null !== (pt = this.labelOffsets.get(tt)) && void 0 !== pt ? pt : 0), At = Rt + Lt - (this.innerWidth - 6);
+         return At > 0 ? -At : Math.max(0, 6 - (Rt - Lt))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2152` → after: `L16728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16728) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2152)

```diff
-       introCount() {
+       runLabelAside(tt, pt) {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2154` → after: `L16730-L16751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16730-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16730-L16751) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2154)

```diff
-         return null !== (PP = IP.h.getItem(FR)) && void 0 !== PP ? PP : 0
+         let Lt = null;
+         for (let bt = 0; bt < tt.children.length; bt++) tt.children[bt].classList.contains("DirectionArrowLabel") && (Lt = tt.children[bt]);
+         if (!Lt) return 0;
+         const Rt = tt.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(tt) : null,
+           At = (Rt && this.api ? this.side.sideOf(this.api, {
+             x: Rt.x / this.innerWidth * 100,
+             y: Rt.y / this.innerHeight * 100
+           }, pt, this.project) : 0) * this.halfWidthOf(Lt);
+         return At !== (null !== (ht = this.sideLabels.get(Lt)) && void 0 !== ht ? ht : 0) && (Lt.style.transform = 0 === At ? "" : `translateX(-50%) translateX(${At}px)`, 0 === At ? this.sideLabels.delete(Lt) : this.sideLabels.set(Lt, At)), At
+       }
+       extentOf(tt) {
+         let pt = this.em,
+           ht = !1;
+         for (let Lt = 0; Lt < tt.children.length; Lt++) {
+           const Rt = tt.children[Lt],
+             At = Rt.classList.contains("DirectionArrowLabel");
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2156-L2162` → after: `L16753-L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16753-L16755) · [Before (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2156-L2162)

```diff
-       snowAlpha(PP) {
-         var JP, RP, AP, fP;
-         (null === (JP = this.fade) || void 0 === JP || !JP.isConnected) && PP - this.fadeLookedAt >= 250 && (this.fadeLookedAt = PP, this.fade = document.querySelector(`[${oR.b}]`));
-         const sP = null === (RP = this.fade) || void 0 === RP ? void 0 : RP.style;
-         if (!sP || "none" === sP.display) return 0;
-         const SP = null !== (AP = null === (fP = sP.backgroundColor.match(/\d+/g)) || void 0 === fP ? void 0 : fP.slice(0, 3).map(Number)) && void 0 !== AP ? AP : [];
-         return 3 === SP.length && SP.every((PP => PP >= 200)) && Number(sP.opacity) || 0
+       halfWidthOf(tt) {
+         let pt = this.halfWidths.get(tt);
+         return void 0 === pt && (pt = tt.offsetWidth / 2, this.halfWidths.set(tt, pt), this.sizes.observe(tt), this.labels.add(tt)), pt
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2164-L2166` → after: `L16757-L16758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16757-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16757-L16758) · [Before (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2164-L2166)

```diff
-       draw(PP) {
-         const JP = Math.round(100 * PP) / 100;
-         this.element && JP !== this.drawn && (this.drawn = JP, this.element.style.opacity = String(JP), this.element.style.display = JP > 0 ? "flex" : "none")
+       forgetGoneLabels() {
+         for (const tt of this.labels) tt.isConnected || (this.sizes.unobserve(tt), this.halfWidths.delete(tt), this.labels.delete(tt))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2168-L2169` → after: `L16760-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16760-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16760-L16773) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2168-L2169)

```diff
-       drawClosable(PP) {
-         this.element && PP !== this.drawnClosable && (this.drawnClosable = PP, this.element.classList.toggle("Closable", PP))
+       anchorOf(tt) {
+         const pt = tt.style.translate,
+           ht = this.anchors.get(tt);
+         if (ht && ht.translate === pt && ht.innerWidth === this.innerWidth && ht.innerHeight === this.innerHeight) return ht;
+         const Lt = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(pt);
+         if (!Lt) return null;
+         const Rt = {
+           translate: pt,
+           x: parseFloat(Lt[1]) / 100 * this.innerWidth,
+           y: parseFloat(Lt[2]) / 100 * this.innerHeight,
+           innerWidth: this.innerWidth,
+           innerHeight: this.innerHeight
+         };
+         return this.anchors.set(tt, Rt), Rt
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2172-L2210` → after: `L16776-L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16776-L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16776-L16823) · [Before (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2172-L2210)

```diff
-     const qR = (0, fP.memo)((function(PP) {
-         let {
-           controller: JP
-         } = PP;
-         const {
-           t: RP
-         } = (0, gP.A)(), {
-           isTouchScreen: AP
-         } = (0, lP.q)(["isTouchScreen"]), sP = (0, wP.s)();
-         return (0, fP.useEffect)((() => {
-           const PP = () => {
-             JP.close()
-           };
-           return window.addEventListener("pointerdown", PP, !0), () => {
-             window.removeEventListener("pointerdown", PP, !0)
-           }
- ... (23 more removed lines; see GitHub link above)
+     const Yi = "Baf2ArrowText";
+ 
+     function Bi(tt, pt) {
+       const ht = tt.rows.find((tt => tt.current));
+       return Xt(tt.tutorial) && null !== ht && void 0 !== ht && ht.item && sR(ht) && Mt(ht.item).includes(pt) ? ht.item : null
+     }
+     const Di = new class {
+       constructor(tt) {
+         this.select = tt, this.picks = new Map
+       }
+       open(tt, pt, ht) {
+         const Lt = Bi(pt, tt);
+         null !== Lt && this.BO(tt, Lt, ht)
+       }
+       follow(tt, pt) {
+         if (Ut())
+ ... (32 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2213` → after: `L16826-L16933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16826-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16826-L16933) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2213)

```diff
-       document.body.classList.toggle("SecretSantaPodium", PP)
+       const pt = (0, bA.b)();
+       tt === ji && pt === li || (ji = tt, li = pt, (0, IR.o)(function(tt, pt) {
+         const ht = new Map;
+         for (let Lt = tt + 1; Lt <= Rt.length; Lt++) {
+           const Rt = CA(Lt, tt, pt);
+           if (Rt)
+             for (const pt of it(Lt).unlocks) ht.set(pt, {
+               ...Rt,
+               stepsAway: Lt - tt
+             })
+         }
+         return ht
+       }(tt, pt)))
+     }
+ 
+     function si() {
+ ... (92 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2219-L2222` → after: `L16941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16941) · [Before (L2219-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2219-L2222)

```diff
-       const GP = new qP((() => {
-           var PP;
-           null === (PP = jP) || void 0 === PP || PP.wrapStarted()
-         })),
+       const bt = new Vb,
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2224-L2239` → after: `L16943-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16943-L16944) · [Before (L2224-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2224-L2239)

```diff
-         wP = [0, 0, 0];
-       let IP = null,
-         gP = null,
-         jP = null,
-         vP = null,
-         yP = null,
-         zP = null,
-         pP = null,
-         xP = null;
-       const LP = PP => {
-           IP && null !== PP && PP !== SP && !xP && (xP = {
-             target: PP,
-             at: performance.now(),
-             first: null
-           })
-         },
+         et = new vT,
+         kt = new FT(et),
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2241` → after: `L16946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16946) · [Before (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2241)

```diff
-           xP = null, GP.pressGift(PP.at, JP)
+           pt ? kt.observe(tt) : kt.unobserve(tt)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2243-L2252` → after: `L16948-L17033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR16948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L16948-L17033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L16948-L17033) · [Before (L2243-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2243-L2252)

```diff
-         ZP = (PP, JP, RP) => {
-           const AP = [0, 0, 0];
-           RP && PP.readDrawnPosition(JP.target, AP) ? JP.first ? HP(JP, function(PP, JP, RP, AP) {
-             const fP = RP[0] - PP[0],
-               sP = RP[1] - PP[1],
-               SP = RP[2] - PP[2],
-               GP = Math.hypot(fP, sP, SP);
-             return 0 === GP || AP <= 0 ? {
-               distance: GP,
-               awaySpeed: 0
+         Tt = new gT,
+         Ot = new yT(mt),
+         rt = tt => Ot.covers(tt),
+         ft = new UO;
+       let Kt;
+       const it = new rb(((tt, pt) => {
+           Kt.sendMessageToServer(tt, pt)
+         })),
+         qt = () => {
+           it.send("baf2QuestBookRequest", null)
+         },
+         It = tt => {
+           it.send(st, tt)
+         },
+         Qt = tt => function(tt, pt, ht) {
+           const Lt = {};
+ ... (70 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2254-L2255` → after: `L17035-L17038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17035-L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17035-L17038) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2254-L2255)

```diff
-               distance: GP,
-               awaySpeed: (fP * (RP[0] - JP[0]) + sP * (RP[1] - JP[1]) + SP * (RP[2] - JP[2])) / GP / AP
+               key: tt.blockIdToBlockName(tt.getBlockId(ht[0], ht[1], ht[2])).endsWith("|Running") ? `${nK}lookFarmRunning` : `${nK}lookFarmWaiting`,
+               keys: {
+                 mob: Et(Rt)
+               }
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2257-L2262` → after: `L17040-L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17040-L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17040-L17090) · [Before (L2257-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2257-L2262)

```diff
-           }(RP, JP.first.pos, AP, (performance.now() - JP.first.at) / 1e3)) : JP.first = {
-             pos: AP,
-             at: performance.now()
-           } : HP(JP, null)
-         };
-       return {
+           }(Kt, Wt, pt) : Gp.line(tt, pt),
+           version: () => Gp.version() + Wt.version()
+         }, (tt => Kr(nt.all(), tt, (tt => br(Kt, tt)))), (() => Bt.get().tier)),
+         kp = new Rf,
+         mp = new ti,
+         Op = new Gi,
+         rp = Gi.blade(),
+         fp = new Ki,
+         Kp = new CO,
+         ip = new Qi,
+         op = new Ti,
+         Ip = new mi;
+       let Qp = -1 / 0,
+         Yp = -1 / 0,
+         Bp = -1 / 0;
+       const Mp = () => {
+ ... (35 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2264-L2271` → after: `L17092-L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17092-L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17092-L17101) · [Before (L2264-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2264-L2271)

```diff
-           IP = PP, document.body.classList.add(eR), jP = new YR(PP, SP), vP = new rR.b(PP, XR.f), yP = new iR(PP), zP = new OR(PP);
-           const JP = new RJ(PP, (JP => {
-             const RP = {
-               santaGiveTarget: JP
-             };
-             PP.sendMessageToServer("secretSantaGive", RP), LP(JP)
-           }));
-           pP = JP, gP = (0, sP.R)((0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(MJ, {
+           Kt = tt, Kt.setGroundArrowStyle({
+             width: .6,
+             alpha: .5,
+             endAtSolidFace: !0
+           });
+           for (const pt of qp) {
+             const tt = Dp[pt].inputSlots ? GU(bt) : AU(pt, bt, Pt, it);
+             Cp.push((0, LR.f)(pt, tt))
+           }
+           Cp.push((0, AR.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(xT, {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2274-L2275` → after: `L17104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17104) · [Before (L2274-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2274-L2275)

```diff
-             controller: GP,
-             aim: JP
+             store: Wt
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2277` → after: `L17106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17106) · [Before (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2277)

```diff
-             controller: GP
+             store: ep
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2279-L2280` → after: `L17108-L17248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17108-L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17108-L17248) · [Before (L2279-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2279-L2280)

```diff
-             controller: lP
-           })))
+             store: Bt
+           }), (0, Lt.createElement)(QO, {
+             store: Dt
+           }), (0, Lt.createElement)(DO, {
+             store: Ct
+           }), (0, Lt.createElement)(lO, {
+             store: Kp
+           }), (0, Lt.createElement)(vr, {
+             store: ct
+           }), (0, Lt.createElement)(Bf, {
+             store: Jt
+           })), {
+             content: (0, Lt.createElement)(WT, {
+               requests: it,
+               store: Ut,
+               power: Pt,
+ ... (125 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2283-L2284` → after: `L17251-L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17251-L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17251-L17253) · [Before (L2283-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2283-L2284)

```diff
-           var PP, JP, RP, AP, fP;
-           document.body.classList.remove(eR), dR(!1), null === (PP = gP) || void 0 === PP || PP(), gP = null, GP.dispose(), null === (JP = jP) || void 0 === JP || JP.dispose(), jP = null, null === (RP = vP) || void 0 === RP || RP.dispose(), vP = null, yP = null, null === (AP = zP … [truncated]
+           (0, IR.r)([]), nR = null, FR = new Set, ji = null, (0, IR.o)(new Map), Zi.clear();
+           for (const tt of Cp) tt();
+           Bt.dispose(), ep.dispose(), Dt.dispose(), Ct.dispose(), kp.dispose(), mp.dispose(Kt), vt.dispose(Kt), Zt.dispose(Kt), zt.dispose(Kt), tp.dispose(Kt), Jt.dispose(), pp.dispose(), nt.dispose(), yt.dispose(), xt.dispose(), ct.dispose(), Op.dispose(), rp.dispose(), Kp.dispo … [truncated]
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2286-L2287` → after: `L17255-L17286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17255-L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17255-L17286) · [Before (L2286-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2286-L2287)

```diff
-         onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
-           LP(sP)
+         onAfterRender: (tt, pt) => {
+           var ht, Lt, Rt;
+           try {
+             ft.onAfterRender(pt)
+           } catch (et) {
+             console.error("Error drawing BAF2 belt items", et)
+           }
+           try {
+             fp.onAfterRender(Kt, At)
+           } catch (et) {
+             console.error("Error drawing BAF2 jet flames", et)
+           }
+           sp || (sp = !0, it.send("baf2ClientReady", null));
+           const bt = Kt.getPositionView(At);
+           Ot.onAfterRender(pt, bt, Tt), Wt.onAfterRender(pt, bt, Tt, rt), kt.run(Tt), kp.onAfterRender(Kt, bt), mp.onAfterRender(Kt, bt), ut.onAfterRender(Kt, bt), vt.onAfterRender(Kt, bt), Zt.onAfterRender(Kt, At, bt), zt.onAfterRender(Kt, At, bt), tp.onAfterRender(Kt, At), pp.o … [truncated]
+           const Gt = Kt.getTargetedBlock();
+ ... (16 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2289-L2290` → after: `L17288-L17296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17288-L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17288-L17296) · [Before (L2289-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2289-L2290)

```diff
-         onPlayerAttackEntity: (PP, JP) => {
-           LP(JP)
+         onPlayerChangeBlock: (tt, pt, ht, Lt, Rt, bt) => {
+           tt === At && function(tt, pt, ht, Lt, Rt, At, bt) {
+             const Ut = ki(At, bt, tt.isPlayerCrouching(pt));
+             if (null === Ut) return;
+             if (tt.Li(ht, Lt, Rt, Ut), !tt.getClientOption(pt, "canPickUpItems")) return;
+             const Gt = Sp[Ut.split("|")[0]];
+             var et, kt, mt;
+             void 0 !== Gt && (et = tt.getInventoryItems(), kt = Gt, mt = yO.e.maxItemStackSize, tt.getInventoryFreeSlotCount(pt) > 0 || et.some((tt => null !== tt && tt.name === kt && null !== tt.amount && tt.amount < mt))) && tt.playSound(pt, (0, Wi.e)("pickUp"), .5, 1)
+           }(Kt, tt, pt, ht, Lt, Rt, bt)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2292-L2295` → after: `L17298-L17318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17298-L17318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17298-L17318) · [Before (L2292-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2292-L2295)

```diff
-         onAfterRender: (PP, JP) => {
-           var RP, AP, fP, sP, gP;
-           const zP = null !== (RP = IP) && void 0 !== RP && RP.readDrawnPosition(SP, wP) ? wP : null;
-           xP && IP && ZP(IP, xP, zP), null === (AP = pP) || void 0 === AP || AP.frame(JP, zP, GP.getView().naughtyEndsAt > performance.now()), GP.frame(JP.cameraHeading, zP), null === (fP = jP) || void 0 === fP || fP.frame(JP), null === (sP = vP) || void 0 === sP || sP.onAfterRen … [truncated]
+         onPlayerAltAction: (tt, pt, ht, Lt, Rt) => {
+           var bt, Ut;
+           if (!Kt.getClientOption(At, "canPickUpItems")) return;
+           const Gt = null !== (bt = null === (Ut = Kt.oAt(At)) || void 0 === Ut ? void 0 : Ut.name) && void 0 !== bt ? bt : null,
+             et = function(tt, pt) {
+               const ht = tt.split("|")[0];
+               return Yt(ht) && pt !== cL && "Sky Pack" !== pt ? ht : null
+             }(Rt, Gt);
+           if (null !== et) return void(op.tap(et, performance.now()) && Ci(Kt, At, et, Bt));
+           if (!sL(Gt)) return;
+           const kt = Ip.isNewPress(performance.now()),
+             mt = function(tt, pt, ht) {
+               return !sL(pt) || ht ? null : ZL(tt)
+             }(Rt, Gt, Kt.isPlayerCrouching(At));
+           null !== mt && kt && Kt.Li(pt, ht, Lt, mt)
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2298-L2310` → after: `L17321-L17405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17321-L17405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17321-L17405) · [Before (L2298-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2298-L2310)

```diff
-           var RP;
-           if ("secretSantaHint" === PP) GP.receiveHint(JP), null === (RP = jP) || void 0 === RP || RP.receiveHint(JP);
-           else if ("secretSantaStatus" === PP) {
-             var AP;
-             GP.receiveStatus(JP), null === (AP = jP) || void 0 === AP || AP.receiveStatus(JP)
-           } else if ("secretSantaWrap" === PP) {
-             xP && HP(xP, null);
-             const {
-               santaWrapMs: PP,
-               santaWrapDone: RP
-             } = JP;
-             GP.receiveWrap(PP, RP)
-           } else if ("secretSantaMarket" === PP) {
+           if ("baf2MachineStatus" === tt) {
+             var ht, Lt, Rt, et, kt, mt, Tt, rt, qt, ot, It, Yt, Mt, jt, lt, Xt;
+             const tt = pt,
+               At = tt.baf2MachineTaught;
+             bt.set(tt.baf2MachinePos, {
+               status: tt.baf2MachineStatus,
+               power: null !== (ht = tt.baf2MachinePower) && void 0 !== ht ? ht : null,
+               opLeftMs: null !== (Lt = tt.baf2MachineOpLeftMs) && void 0 !== Lt ? Lt : null,
+               dug: tt.baf2MachineYield ? {
+                 item: tt.baf2MachineYield,
+                 name: Qt([tt.baf2MachineYield])[tt.baf2MachineYield]
+               } : null,
+               powerCap: null !== (Rt = tt.baf2MachinePowerCap) && void 0 !== Rt ? Rt : null,
+               powerRates: null !== (et = tt.baf2MachinePowerRates) && void 0 !== et ? et : null,
+               coupled: !0 === tt.baf2MachineCoupled,
+               couplerLevel: null !== (kt = tt.baf2MachineCoupler) && void 0 !== kt ? kt : 1,
+ ... (69 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2312-L2313` → after: `L17407-L17411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17407-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17407-L17411) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2312-L2313)

```diff
-             null === (fP = jP) || void 0 === fP || fP.reset(), GP.receiveMarket(JP)
-           } else if ("secretSantaBells" === PP) {
+             if (gt.apply(tt)) tt.baf2TermReset && (jp({
+               kind: "terminal"
+             }), (0, AR.x)());
+             else "terminal" === (null === (Nt = Ut.get()) || void 0 === Nt ? void 0 : Nt.kind) && (Ut.set(null), (0, AR.i)())
+           } else if ("baf2Core" === tt) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2316` → after: `L17424-L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17424-L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17424-L17425) · [Before (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2316)

```diff
-               santaBellsLevel: PP
+               baf2WrenchPos: tt,
+               baf2WrenchBlock: ht
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2318-L2320` → after: `L17427-L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17427-L17428) · [Before (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2318-L2320)

```diff
-             GP.receiveBells(PP), null === (sP = jP) || void 0 === sP || sP.setBells(PP)
-           } else if ("secretSantaFx" === PP) {
-             var SP;
+             Kt.Li(tt[0], tt[1], tt[2], ht)
+           } else if ("baf2Toast" === tt) {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2322-L2329` → after: `L17430-L17450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17430-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17430-L17450) · [Before (L2322-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2322-L2329)

```diff
-             "toTunnel" === PP.santaFxKind && GP.snowBlink(), null === (SP = jP) || void 0 === SP || SP.receiveFx(PP)
-           } else if ("secretSantaTip" === PP) GP.tips.Xg(JP.santaTipMoment);
-           else if ("secretSantaFlyover" === PP) {
-             var wP, gP;
-             if (null === (wP = yP) || void 0 === wP || wP.Xg(JP), lP.receiveFlyover(JP.santaFlyoverWaitMs), lP.isFirstMatches()) null === (gP = IP) || void 0 === gP || gP.sendMessageToServer("secretSantaLongIntro", null)
-           } else if ("secretSantaPodium" === PP) {
-             const {
-               santaPodiumShown: PP
+             Ht.heard(performance.now(), tt.baf2ToastMs), Dt.show(tt)
+           } else if ("baf2Area" === tt) Ct.arrive(pt, null !== Ut.get());
+           else if ("baf2Quest" === tt) {
+             const tt = pt;
+             Gt(!0 === tt.baf2QuestNuclear), Bt.set(tt, function(tt, pt) {
+               var ht, Lt, Rt, At, bt;
+               const Ut = [];
+               for (const [, , kt, , , , , , mt, Tt] of tt.baf2QuestSteps) null !== kt && Ut.push(kt), Ut.push(...null !== mt && void 0 !== mt ? mt : [], ...null !== Tt && void 0 !== Tt ? Tt : []);
+               tt.baf2QuestReward && Ut.push(tt.baf2QuestReward);
+               const Gt = null === (ht = tt.baf2QuestSide) || void 0 === ht ? void 0 : ht[2][2];
+               Gt && Ut.push(Gt), Ut.push(...null !== (Lt = null === (Rt = tt.baf2QuestSide) || void 0 === Rt ? void 0 : Rt[2][8]) && void 0 !== Lt ? Lt : [], ...null !== (At = null === (bt = tt.baf2QuestSide) || void 0 === bt ? void 0 : bt[2][9]) && void 0 !== At ? At : []);
+               for (const [kt] of null !== (et = tt.baf2QuestAlso) && void 0 !== et ? et : []) {
+                 var et;
+                 Ut.push(kt)
+               }
+               return pt(Ut)
+ ... (5 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2332-L2333` → after: `L17505-L17512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17505-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17505-L17512) · [Before (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2332-L2333)

```diff
-             if (dR(PP), !PP) null === (vP = zP) || void 0 === vP || vP.resend()
-           }
+             const tt = pt;
+             tt.baf2TransferOn ? (jp({
+               kind: "transfer",
+               transfer: tt,
+               arrivedAtMs: Date.now()
+             }), (0, AR.x)()) : "transfer" === (null === (tp = Ut.get()) || void 0 === tp ? void 0 : tp.kind) && (0, AR.i)()
+           } else "baf2IslandLeft" === tt ? (Ct.dropHeld(), null !== Ut.get() && lp(), "inventory" === bR.b.get("openInGameMenuName") && (0, UR.d)()) : "baf2Arc" === tt ? Op.SK(Kt, pt) : "baf2Blade" === tt ? rp.onBlade(Kt, pt) : "baf2JetFlame" === tt ? fp.SK(Kt, pt) : "baf2GearPow … [truncated]
+           var Rp, Ap, Up, Gp, ep
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2335` → after: `L17514-L17515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17514-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17514-L17515) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2335)

```diff
-       }
+       };
+       return dp
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2338` → after: `L17518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17518) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2338)

```diff
-   42932: (PP, JP, RP) => {
+   42698: (tt, pt, ht) => {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2340-L2341` → after: `L17520-L17521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17520-L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17520-L17521) · [Before (L2340-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2340-L2341)

```diff
-       e: () => GP,
-       i: () => sP
+       c: () => bt,
+       f: () => Ut
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2343-L2344` → after: `L17523-L17530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17523-L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17523-L17530) · [Before (L2343-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2343-L2344)

```diff
-     const AP = 1400,
-       fP = .45;
+     var Lt = ht(432),
+       Rt = ht(37457),
+       At = ht(5678);
+ 
+     function bt(tt) {
+       const pt = (0, At.c)(tt);
+       return (0, Lt.hc)(tt, void 0 === pt ? void 0 : (0, Rt.displayNameOf)(pt))
+     }
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2347-L2348` → after: `L17533-L17569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17533-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17533-L17569) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2347-L2348)

```diff
-       const RP = Math.max(PP, JP);
-       return RP < AP ? Math.pow(AP / RP, fP) : 1
+       return tt(bt(pt))
+     }
+   },
+   42734: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       const Lt = new Set,
+         Rt = new ResizeObserver(ht),
+         At = () => {
+           const pt = new Set(document.querySelectorAll(tt));
+           let At = !1;
+           for (const tt of Lt) pt.has(tt) || (Rt.unobserve(tt), Lt.delete(tt), At = !0);
+           for (const tt of pt) Lt.has(tt) || (Rt.observe(tt), bt.observe(tt, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), Lt.add(tt));
+           At && ht()
+ ... (21 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2350` → after: `L17571-L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17571-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17571-L17586) · [Before (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2350)

```diff
-     const SP = .9;
+     ht.d(pt, {
+       e: () => Lt
+     })
+   },
+   42719: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut
+     });
+     var Lt = ht(42711);
+     const Rt = 5,
+       At = [0, 0, 0],
+       bt = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2353-L2355` → after: `L17589-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L17589-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/314.js#L17589-L17641) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/314.js#L2353-L2355)

```diff
-       if (!(fP > 0 && fP < sP && JP > 0)) return PP;
-       const GP = 2 * RP * AP * (fP / sP);
-       return GP > 0 ? Math.min(PP, SP * GP / JP) : PP
+       let [kt, mt, Tt] = Ut;
+       const Ot = (kt + .5 - ht[0]) ** 2 + (mt - ht[1]) ** 2 + (Tt + .5 - ht[2]) ** 2;
+       let rt = null;
+       Ot <= et ** 2 && (At[0] = kt + .5, At[1] = mt + Gt, At[2] = Tt + .5, rt = pt.projectWorldPosToViewport(At));
+       const ft = null !== rt && rt.x > -Rt && rt.x < 100 + Rt && rt.y > -Rt && rt.y < 100 + Rt;
+       return (0, Lt.f)(tt, !ft), ft ? (bt.x = rt.x, bt.y = rt.y, bt.distSq = Ot, bt) : null
+     }
+   },
+   42707: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       f: () => Ut,
+       h: () => bt
+     });
+     var Lt = ht(1192);
+     const Rt = "(max-height: 420px), (max-width: 650px)";
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   43166: (PP, JP, RP) => {
+   57779: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L7)

```diff
-       b: () => GP,
-       f: () => sP
+       e: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L13` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L48) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L13)

```diff
-     var AP = RP(3435);
-     let fP = null;
- 
-     function sP(PP) {
-       return null !== fP && PP === fP
+     var Lt = ht(44943),
+       Rt = ht(57788);
+     class At {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = ht, this.fkt = [], this._maxBlockCapacity = pt || 64, this._selectionContent = new Lt.e(1024), this._creationFunc = tt
+       }
+       update(tt, pt, ht) {
+         Rt.c._CreateBlocks(tt, pt, ht, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       LUt(tt) {
+         for (let pt = 0; pt < this.blocks.length; pt++) {
+           this.blocks[pt].addEntry(tt)
+         }
+       }
+       xJ(tt) {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L17` → after: `L50-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L50-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L50-L198) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L15-L17)

```diff
- 
-     function SP() {
-       this.IPP = !1, this.stopPropagation = !1, this.gPP = !1, this.disabled = !1
+     At.CreationFuncForMeshes = (tt, pt) => {
+       const ht = tt.I6();
+       !tt.isBlocked && ht.boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
+     }, At.CreationFuncForSubMeshes = (tt, pt) => {
+       tt.I6().boundingBox.intersectsMinMax(pt.Ukt, pt.bkt) && pt.entries.push(tt)
+     }
+   },
+   57788: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At
+     });
+     var Lt = ht(41225),
+       Rt = ht(45146);
+     class At {
+       constructor(tt, pt, ht, Lt, Rt, At) {
+         this.entries = [], this.Kkt = new Array, this._capacity = ht, this._depth = Lt, this._maxDepth = Rt, this._creationFunc = At, this._minPoint = tt, this._maxPoint = pt, this.Kkt.push(tt.clone()), this.Kkt.push(pt.clone()), this.Kkt.push(tt.clone()), this.Kkt[2].x = pt.x, t … [truncated]
+ ... (133 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L21-L37` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L249-L251) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L21-L37)

```diff
-         this.version = "0.7.0";
-         var RP = Object.assign({}, new SP, JP || {});
-         this.element = PP || document, this.IPP = !!RP.IPP, this.stopPropagation = !!RP.stopPropagation, this.gPP = !!RP.gPP, this.disabled = !!RP.disabled, this.filterEvents = (PP, JP) => !0, this.ignoreEvent = PP => !1, this.down = new AP.EventEmitter, this.up = new AP.EventEmi … [truncated]
-           dx: 0,
-           dy: 0,
-           qfP: 0,
-           efP: 0,
-           dfP: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? wP(this) : document.addEventListener("DOMContentLoaded", (PP => {
-           wP(this)
-         }), {
-           once: !0
- ... (1 more removed lines; see GitHub link above)
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lt.d;
+         this.origin = tt, this.direction = pt, this.length = ht, this.epsilon = Rt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L39-L58` → after: `L253-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L253-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L253-L417) · [Before (L39-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L39-L58)

```diff
-       bind(PP) {
-         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
-         RP.forEach((JP => {
-           var RP = this._keyBindmap[JP] || [];
-           RP.includes(PP) || (RP.push(PP), this._keyBindmap[JP] = RP)
-         })), this.state[PP] = !!this.state[PP], this.pressCount[PP] = this.pressCount[PP] || 0, this.releaseCount[PP] = this.releaseCount[PP] || 0
-       }
-       unbind(PP) {
-         for (var JP in this._keyBindmap) {
-           var RP = this._keyBindmap[JP],
-             AP = RP.indexOf(PP);
-           AP > -1 && RP.splice(AP, 1)
-         }
-       }
-       getBindings() {
-         var PP = {};
- ... (4 more removed lines; see GitHub link above)
+       clone() {
+         return new mt(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const Lt = mt._TmpVector3[0].MLt(tt.x - ht, tt.y - ht, tt.z - ht),
+           Rt = mt._TmpVector3[1].MLt(pt.x + ht, pt.y + ht, pt.z + ht);
+         let At, bt, Ut, Gt, et = 0,
+           kt = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < Lt.x || this.origin.x > Rt.x) return !1
+         } else if (At = 1 / this.direction.x, bt = (Lt.x - this.origin.x) * At, Ut = (Rt.x - this.origin.x) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < Lt.y || this.origin.y > Rt.y) return !1
+         } else if (At = 1 / this.direction.y, bt = (Lt.y - this.origin.y) * At, Ut = (Rt.y - this.origin.y) * At, Ut === -1 / 0 && (Ut = 1 / 0), bt > Ut && (Gt = bt, bt = Ut, Ut = Gt), et = Math.max(bt, et), kt = Math.min(Ut, kt), et > kt) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L62-L63` → after: `L421-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L421-L430) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L62-L63)

```diff
-       cg() {
-         lP(this.jPP), lP(this.pressCount), lP(this.releaseCount)
+       unprojectRayToRef(tt, pt, ht, Lt, At, bt, Ut) {
+         const et = Rt.n.Matrix[0];
+         At.multiplyToRef(bt, et), et.multiplyToRef(Ut, et), et.invert();
+         const kt = Gt.d.LastCreatedEngine,
+           mt = Rt.n.ar[0];
+         mt.x = tt / ht * 2 - 1, mt.y = -(pt / Lt * 2 - 1), mt.z = kt?.RUt ? 1 : kt?.isNDCHalfZRange ? 0 : -1;
+         const Tt = Rt.n.ar[1].MLt(mt.x, mt.y, 1 - 1e-8),
+           Ot = Rt.n.ar[2],
+           rt = Rt.n.ar[3];
+         Rt.s.TransformCoordinatesToRef(mt, et, Ot), Rt.s.TransformCoordinatesToRef(Tt, et, rt), this.origin.Jw(Ot), rt.subtractToRef(Ot, this.direction), this.direction.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L67-L68` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L434-L437) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L67-L68)

```diff
-     function lP(PP) {
-       for (var JP in PP) PP[JP] = 0
+     function Tt(tt, pt, ht, Lt, Rt) {
+       let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const bt = mt.Zero();
+       return Ot(tt, pt, ht, Lt, bt, Rt, At), bt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L71-L78` → after: `L440-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L440-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L440-L485) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L71-L78)

```diff
-     function wP(PP) {
-       window.addEventListener("keydown", pP.bind(null, PP, !0), !1), window.addEventListener("keyup", pP.bind(null, PP, !1), !1);
-       var JP = {
-         passive: !0
-       };
-       PP.element.addEventListener("touchstart", vP.bind(void 0, PP), {
-         passive: !1
-       }), PP.element.addEventListener("touchend", zP.bind(void 0, PP), JP), PP.element.addEventListener("mousedown", xP.bind(null, PP, !0), JP), window.document.addEventListener("mouseup", xP.bind(null, PP, !1), JP), PP.element.addEventListener("touchmove", LP.bind(null, PP), JP) … [truncated]
+     function Ot(tt, pt, ht, Lt, At, bt) {
+       let Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const et = tt.Vr();
+       if (!bt && !(bt = tt.activeCamera) && !(bt = tt.cameraToUseForPointers)) return tt;
+       const kt = bt.viewport,
+         mt = et.getRenderHeight(),
+         {
+           x: Tt,
+           y: Ot,
+           width: rt,
+           height: ft
+         } = kt.toGlobal(et.getRenderWidth(), mt),
+         Kt = 1 / et.getHardwareScalingLevel();
+       return pt = pt * Kt - Tt, ht = ht * Kt - (mt - Ot - ft), At.update(pt, ht, rt, ft, Lt || Rt.c.IdentityReadOnly, Ut ? Rt.c.IdentityReadOnly : bt.getViewMatrix(), bt.getProjectionMatrix(), Gt), tt
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L85` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L489) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L85)

```diff
-       JP.preventDefault(), yP(JP)
+       return "InstancedLinesMesh" === tt || "LinesMesh" === tt ? pt.intersectionThreshold : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L89-L96` → after: `L493-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L493-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L493-L501) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L89-L96)

```diff
-       let JP = !1;
-       for (let RP = 0; RP < PP.touches.length; ++RP)
-         if (PP.touches[RP].identifier === jP) {
-           JP = !0;
-           break
-         } if (!JP) {
-         const JP = PP.changedTouches[0];
-         IP = JP.clientX, gP = JP.clientY, jP = JP.identifier
+       const pt = tt.getClassName();
+       if ("GreasedLineMesh" === pt) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const ht = tt.rawBoundingInfo;
+       return {
+         rawBoundingInfo: ht,
+         intersectionThreshold: ht ? qt(pt, tt) : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L100-L101` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L505-L507) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L100-L101)

```diff
-     function zP(PP, JP) {
-       for (var RP = JP.changedTouches, AP = 0; AP < RP.length; ++AP) RP[AP].identifier === jP && (jP = null)
+     function It(tt, pt, ht, Lt, Rt) {
+       const At = tt(ht, pt.enableDistantPicking);
+       return At.intersectsSphere(Lt.Dkt, Rt) && At.intersectsBox(Lt.boundingBox, Rt) ? At : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L104-L108` → after: `L510-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L510-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L510-L548) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L104-L108)

```diff
-     function pP(PP, JP, RP) {
-       if (!PP.ignoreEvent(RP)) try {
-         hP(PP, RP), JP && RP.isTrusted && !RP.repeat && PP._keyStates[RP.code] && iP(PP, RP.code)
-       } finally {
-         WP(RP.code, JP, PP, RP)
+     function Qt(tt, pt, ht, Lt, At, bt) {
+       let Gt = null;
+       const et = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
+         mt = tt.cameraToUseForPointers || tt.activeCamera,
+         Tt = kt.internalPickerForMesh || Kt,
+         Ot = Tt === Kt;
+       for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
+         const kt = tt.meshes[Ut];
+         if (ht) {
+           if (!ht(kt, -1)) continue
+         } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
+         const rt = et && kt.isWorldMatrixCameraDependent(),
+           ft = kt.computeWorldMatrix(rt, mt);
+         if (kt.hasThinInstances && kt.hAt) {
+           const tt = Tt(Gt, pt, kt, ft, !0, !0, bt);
+           if (tt) {
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L112-L117` → after: `L553-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L553-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L553-L572) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L112-L117)

```diff
-     function xP(PP, JP, RP) {
-       if (!PP.ignoreEvent(RP)) try {
-         hP(PP, RP), YP(PP, RP, RP.button, JP)
-       } finally {
-         ! function(PP, JP, RP) {
-           if ("pointerId" in RP)
+     function Yt(tt, pt, ht, Lt) {
+       if (!Ut.c) return null;
+       const At = [],
+         bt = !!(tt.activeCameras && tt.activeCameras.length > 1 && tt.cameraToUseForPointers !== tt.activeCamera),
+         Gt = tt.cameraToUseForPointers || tt.activeCamera,
+         et = kt.internalPickerForMesh || Kt,
+         mt = et === Kt;
+       for (let Ut = 0; Ut < tt.meshes.length; Ut++) {
+         const kt = tt.meshes[Ut];
+         if (ht) {
+           if (!ht(kt, -1)) continue
+         } else if (!kt.isEnabled() || !kt.isVisible || !kt.GK) continue;
+         const Tt = bt && kt.isWorldMatrixCameraDependent(),
+           Ot = kt.computeWorldMatrix(Tt, Gt);
+         if (kt.hasThinInstances && kt.hAt) {
+           if (et(null, pt, kt, Ot, !0, !0, Lt)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L119-L176` → after: `L574-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L574-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L574-L593) · [Before (L119-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L119-L176)

```diff
-               if (null !== PP._touches.currID) return;
-               PP._touches.currID = RP.pointerId
-             } else {
-               if (PP._touches.currID !== RP.pointerId) return;
-               PP._touches.currID = null
-             } var AP = "button" in RP ? RP.button + 1 : 1;
-           WP("Mouse" + AP, JP, PP, RP)
-         }(PP, JP, RP)
-       }
-     }
- 
-     function LP(PP, JP) {
-       var RP = JP.movementX || JP.mozMovementX || 0,
-         AP = JP.movementY || JP.mozMovementY || 0;
-       if (JP.touches && 0 === (RP | AP)) {
-         var fP = function(PP) {
- ... (42 more removed lines; see GitHub link above)
+               const Gt = Rt.n.Matrix[0],
+                 Tt = Rt.n.Matrix[1],
+                 rt = Math.min(kt.LLt, Ut.length >> 4);
+               for (let ft = 0; ft < rt; ft++) {
+                 if (ht && !ht(kt, ft)) continue;
+                 Rt.c.FromArrayToRef(Ut, ft << 4, Gt), Gt.multiplyToRef(Ot, Tt);
+                 const rt = mt && tt ? It(pt, kt, Tt, tt, bt) : null;
+                 if (mt && tt && !rt) continue;
+                 const Kt = mt && rt ? it(null, kt, Tt, rt, !1, !1, Lt, !0) : et(null, pt, kt, Tt, !1, !1, Lt, !0);
+                 Kt && (Kt.thinInstanceIndex = ft, At.push(Kt))
+               }
+             }
+           }
+         } else {
+           const tt = et(null, pt, kt, Ot, !1, !1, Lt);
+           tt && At.push(tt)
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L178-L179` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L595-L598) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L178-L179)

```diff
-     function DP(PP, JP) {
-       return !!PP[nP[JP]] || ("AltRight" === JP || "ControlLeft" === JP) && "function" === typeof PP.getModifierState && !0 === PP.getModifierState("AltGraph")
+     function Bt(tt, pt, ht, Lt, At, bt) {
+       if (!Ut.c) return null;
+       const Gt = Qt(tt, (Lt => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null), tt._tempPickingRay)), Lt, At, !0);
+       return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L182-L193` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/315.js#L601-L603) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/315.js#L182-L193)

```diff
-     function TP(PP, JP) {
-       for (var RP in PP._modifiersHeldThroughBlur = {}, nP) PP._keyStates[RP] && (PP._modifiersHeldThroughBlur[RP] = !0);
-       JP && JP.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (PP) {
-           return !0
-         }
-       }() && (clearTimeout(PP._blurRelease), PP._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var JP in PP._modifiersHeldThroughBlur = {}, PP._keyStates) PP._keyStates[JP] && !/^Mouse\d/.test(JP) && iP(PP, JP)
-       }), 160))
+     function Dt(tt, pt, ht, Lt, At, bt, Ut) {
+       const Gt = Qt(tt, ((Lt, Rt) => (tt._tempPickingRay || (tt._tempPickingRay = mt.Zero()), Ot(tt, pt, ht, Lt, tt._tempPickingRay, bt || null, !1, Rt), tt._tempPickingRay)), Lt, At, !1, Ut);
+       return Gt && (Gt.ray = Tt(tt, pt, ht, Rt.c.Identity(), bt || null)), Gt
```
