# Changed — Bundle Modifications Report (Part 052 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `52 / 127` (**433** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L334` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L540) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L334)

```diff
-   42705: (ee, Qe, je) => {
+   11465: (tt, pt, ht) => {
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L336` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L542) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L336)

```diff
-       e: () => Re
+       d: () => bt
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L338-L381` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L544-L553) · [Before (L338-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L338-L381)

```diff
-     var le = je(40916),
-       Me = je(40951),
-       ae = je(42664);
-     class Re {
-       constructor() {
-         this.direction1 = new le.q(0, 1, 0), this.direction2 = new le.q(0, 1, 0), this.minEmitBox = new le.q(-.5, -.5, -.5), this.maxEmitBox = new le.q(.5, .5, .5)
-       }
-       startDirectionFunction(ee, Qe, je, ae) {
-         const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
-           ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
-           Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
-         if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
-         le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
-       }
-       startPositionFunction(ee, Qe, je, ae) {
-         const Re = (0, Me.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(11387),
+       At = ht(3941);
+ 
+     function bt() {
+       const tt = (0, At.j)("shopInfo"),
+         [, pt] = (0, Lt.useState)((() => (0, Rt.e)(tt)));
+       return (0, At.i)("shopInfo", (tt => {
+         pt((0, Rt.e)(tt))
+       })), !(0, Rt.e)(tt)
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L384` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L556) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L384)

```diff
-   42659: (ee, Qe, je) => {
+   11349: (tt, pt, ht) => {
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L387` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L559-L561) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L387)

```diff
-       c: () => Re
+       e: () => bt,
+       g: () => Ut,
+       h: () => Rt
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L404` → after: `L563-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L563-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L563-L597) · [Before (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L389-L404)

```diff
-     var le = je(40916),
-       Me = je(40951),
-       ae = je(42664);
-     class Re {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.radius = ee, this.height = Qe, this.radiusRange = je, this.directionRandomizer = Me, this._tempVector = le.q.Zero()
-       }
-       startDirectionFunction(ee, Qe, je, ae, Re) {
-         je.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), le.q.TransformNormalToRef(this._tempVector, Re, this._tempVector);
-         const ne = (0, Me.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
-         let Ye = Math.atan2(this._tempVector.x, this._tempVector.z);
-         Ye += (0, Me.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ne, this._tempVector.x = Math.sin(Ye), this._tempVector.z = Math.cos(Ye), this._tempVector.normalize(), ae ? Qe.fC(this._tempVector) : le.q.TransformNormalFromFloatsToRef … [truncated]
+     var Lt = ht(11358);
+     const Rt = tt => {
+         const pt = [];
+         tt.holdingGun && pt.push({
+           kind: "reload"
+         }), tt.touchscreenActionButton && pt.push({
+           kind: "touchButton",
+           label: tt.touchscreenActionButton
+         });
+         for (const At of null !== (ht = null === (Rt = tt.customButtons) || void 0 === Rt ? void 0 : Rt.filter(Lt.c)) && void 0 !== ht ? ht : []) {
+           var ht, Rt;
+           pt.push({
+             kind: "customButton",
+             id: At.id,
+             icon: At.icon,
+             description: At.description
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L406-L413` → after: `L599-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L599-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L599-L627) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L406-L413)

```diff
-       startPositionFunction(ee, Qe, je, ae) {
-         const Re = (0, Me.RandomRange)(-this.height / 2, this.height / 2),
-           ne = (0, Me.RandomRange)(0, 2 * Math.PI),
-           Ye = (0, Me.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
-           re = Math.sqrt(Ye) * this.radius,
-           oe = re * Math.cos(ne),
-           Ke = re * Math.sin(ne);
-         ae ? Qe.fle(oe, Re, Ke) : le.q.TransformCoordinatesFromFloatsToRef(oe, Re, Ke, ee, Qe)
+   },
+   11345: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt,
+       d: () => Ot,
+       f: () => mt,
+       g: () => rt
+     });
+     var Lt = ht(64),
+       Rt = ht(26),
+       At = ht(1760),
+       bt = ht(11349),
+       Ut = ht(11360);
+     let Gt = null;
+     const et = () => Gt,
+       kt = tt => {
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L415-L417` → after: `L629-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L629-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L629-L678) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L415-L417)

```diff
-       clone() {
-         const ee = new Re(this.radius, this.directionRandomizer);
-         return ae.c.DeepCopy(this, ee), ee
+   },
+   11360: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At,
+       f: () => Lt,
+       h: () => Rt,
+       k: () => Ut,
+       l: () => Gt,
+       m: () => et,
+       p: () => bt
+     });
+     const Lt = "controllerActionHintChanged",
+       Rt = "controllerActionWheelHintChanged",
+       At = "controllerOpenChat",
+       bt = "controllerSneakToggledChanged",
+       Ut = "controllerAttackLatchedChanged",
+ ... (34 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L419-L420` → after: `L680-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L680-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L680-L714) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L419-L420)

```diff
-       applyToShader(ee) {
-         ee.setFloat("radius", this.radius), ee.setFloat("height", this.height), ee.setFloat("radiusRange", this.radiusRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
+   },
+   11286: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Tt,
+       f: () => Ut,
+       g: () => Gt,
+       j: () => bt,
+       n: () => At,
+       p: () => kt,
+       s: () => mt
+     });
+     let Lt = null;
+     const Rt = new Set,
+       At = tt => (Lt = tt, () => {
+         if (Lt === tt) {
+           Lt = null;
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L422-L423` → after: `L716-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L716-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L716-L739) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L422-L423)

```diff
-       buildUniformLayout(ee) {
-         ee.addUniform("radius", 1), ee.addUniform("height", 1), ee.addUniform("radiusRange", 1), ee.addUniform("directionRandomizer", 1)
+   },
+   11300: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At,
+       f: () => bt
+     });
+     var Lt = ht(64);
+     const Rt = new WeakMap,
+       At = tt => {
+         var pt, ht;
+         return null !== (pt = null === (ht = Rt.get(tt)) || void 0 === ht ? void 0 : ht.current) && void 0 !== pt ? pt : null
+       },
+       bt = (tt, pt) => {
+         const ht = (0, Lt.useRef)(pt);
+         ht.current = pt;
+         const At = (0, Lt.useRef)(null);
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L425-L426` → after: `L741-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L741-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L741-L774) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L425-L426)

```diff
-       getEffectDefines() {
-         return "#define CYLINDEREMITTER"
+   },
+   11457: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       e: () => et,
+       g: () => mt,
+       h: () => kt,
+       i: () => Gt,
+       l: () => Ot
+     });
+     var Lt = ht(26),
+       Rt = ht(2385),
+       At = ht(1716),
+       bt = ht(1702);
+     const Ut = tt => {
+         var pt, ht;
+ ... (18 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L428-L429` → after: `L776-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L776-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L776-L875) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L428-L429)

```diff
-       getClassName() {
-         return "CylinderParticleEmitter"
+   },
+   10790: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt,
+       h: () => Gt,
+       j: () => At
+     });
+     const Lt = (tt, pt) => {
+         var ht, Lt;
+         return null !== (ht = tt && (null === (Lt = Object.getOwnPropertyDescriptor(tt, pt)) || void 0 === Lt ? void 0 : Lt.get)) && void 0 !== ht ? ht : null
+       },
+       Rt = tt => {
+         const pt = tt.vendorName;
+         return "string" === typeof pt ? pt : void 0
+       },
+       At = tt => {
+ ... (84 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L431-L433` → after: `L877-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L877-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L877-L896) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L431-L433)

```diff
-       serialize() {
-         const ee = {};
-         return ee.type = this.getClassName(), ee.radius = this.radius, ee.height = this.height, ee.radiusRange = this.radiusRange, ee.directionRandomizer = this.directionRandomizer, ee
+   },
+   11428: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt,
+       g: () => At,
+       k: () => Lt,
+       o: () => Ut,
+       s: () => et,
+       t: () => kt
+     });
+     const Lt = "controllerActionWheelOpen",
+       Rt = "controllerActionWheelAim",
+       At = "controllerActionWheelCommit",
+       bt = "controllerActionWheelClose",
+       Ut = "controllerActionWheelPick";
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L435-L436` → after: `L898-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L898-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L898-L926) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L435-L436)

```diff
-       parse(ee) {
-         this.radius = ee.radius, this.height = ee.height, this.radiusRange = ee.radiusRange, this.directionRandomizer = ee.directionRandomizer
+   },
+   11424: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At,
+       i: () => Rt
+     });
+     let Lt = 0;
+     const Rt = () => {
+         Lt++
+       },
+       At = () => Lt
+   },
+   11316: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Gt,
+       h: () => Rt,
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L439-L475` → after: `L933-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L933-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L933-L959) · [Before (L439-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L439-L475)

```diff
-     class ne extends Re {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new le.q(0, 1, 0),
-           ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new le.q(0, 1, 0);
-         super(ee, Qe, je), this.direction1 = Me, this.direction2 = ae
-       }
-       startDirectionFunction(ee, Qe, je, ae) {
-         const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
-           ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
-           Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
-         ae ? Qe.fle(Re, ne, Ye) : le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
-       }
-       clone() {
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Rt(tt) {
+       return tt.toFixed(1)
+     }
+     ht.d(pt, {
+       c: () => Rt,
+       e: () => Lt
+     })
+   },
+   11442: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ot,
+       g: () => Tt,
+       i: () => mt,
+       k: () => kt
+     });
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L479` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L994) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L479)

```diff
-   42784: (ee, Qe, je) => {
+   11433: (tt, pt, ht) => {
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L481` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L996) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L481)

```diff
-       b: () => Ke
+       d: () => Tt
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L483-L508` → after: `L998-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L998-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L998-L1030) · [Before (L483-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L483-L508)

```diff
-     const le = .5 * (Math.sqrt(3) - 1),
-       Me = (3 - Math.sqrt(3)) / 6,
-       ae = 1 / 3,
-       Re = 1 / 6,
-       ne = (Math.sqrt(5) - 1) / 4,
-       Ye = (5 - Math.sqrt(5)) / 20,
-       re = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
-       oe = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
-     const Ke = class {
-       constructor() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         const Qe = "function" == typeof ee ? ee : function(ee) {
-           let Qe = 0,
-             je = 0,
-             le = 0,
-             Me = 1;
- ... (10 more removed lines; see GitHub link above)
+     var Lt = ht(1516),
+       Rt = ht(2178),
+       At = ht(10790),
+       bt = ht(1734),
+       Ut = ht(10795);
+     const Gt = 2e3,
+       et = 300,
+       kt = .25,
+       mt = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+ 
+     function Tt() {
+       let tt = performance.now();
+       const pt = new Set,
+         ht = new Set,
+         Tt = Lt => {
+           tt = performance.now(), Lt instanceof KeyboardEvent ? "keyup" === Lt.type ? ("Meta" === Lt.key && pt.clear(), pt.delete(Lt.code)) : Lt.metaKey || pt.add(Lt.code) : "pointerdown" === Lt.type ? ht.add(Lt.pointerId) : "pointerup" !== Lt.type && "pointercancel" !== Lt.type  … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L510-L616` → after: `L1032-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1032-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L1032-L1046) · [Before (L510-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L510-L616)

```diff
-           }();
-           Qe = ae(" "), je = ae(" "), le = ae(" "), Qe -= ae(ee), Qe < 0 && (Qe += 1);
-           je -= ae(ee), je < 0 && (je += 1);
-           le -= ae(ee), le < 0 && (le += 1);
-           return function() {
-             const ee = 2091639 * Qe + 2.3283064365386963e-10 * Me;
-             return Qe = je, je = le, le = ee - (Me = 0 | ee)
-           }
-         }(ee);
-         this.p = function(ee) {
-           const Qe = new Uint8Array(256);
-           for (let je = 0; je < 256; je++) Qe[je] = je;
-           for (let je = 0; je < 255; je++) {
-             const le = je + ~~(ee() * (256 - je)),
-               Me = Qe[je];
-             Qe[je] = Qe[le], Qe[le] = Me
- ... (91 more removed lines; see GitHub link above)
+             for (const pt of tt) {
+               if (!pt) continue;
+               const tt = (0, At.j)(pt),
+                 ht = (0, bt.c)(tt) ? (0, Ut.d)(tt) : tt,
+                 Lt = "standard" === ht.mapping ? ht.axes.slice(0, 4) : [];
+               if (ht.buttons.some((tt => tt.pressed)) || Lt.some((tt => Math.abs(tt) > kt))) return !0
+             }
+             return !1
+           }()) && (tt = mt), Math.max(0, tt + ((0, Lt.j)() ? et : Gt) - mt)
+         },
+         stop: () => {
+           for (const tt of mt) window.removeEventListener(tt, Tt, {
+             capture: !0
+           });
+           window.removeEventListener("blur", Ot)
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L620-L700` → after: `L1049-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1049-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L1049-L1067) · [Before (L620-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L620-L700)

```diff
-       noise4D(ee, Qe, je, le) {
-         const Me = this.perm;
-         let ae, Re, re, Ke, ie;
-         const Ae = (ee + Qe + je + le) * ne,
-           we = Math.floor(ee + Ae),
-           fe = Math.floor(Qe + Ae),
-           Ne = Math.floor(je + Ae),
-           Pe = Math.floor(le + Ae),
-           me = (we + fe + Ne + Pe) * Ye,
-           pe = ee - (we - me),
-           ce = Qe - (fe - me),
-           ve = je - (Ne - me),
-           Se = le - (Pe - me);
-         let he = 0,
-           Ge = 0,
-           Fe = 0,
- ... (65 more removed lines; see GitHub link above)
+     }
+   },
+   11387: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(11389),
+       Rt = ht(723),
+       At = ht(781);
+ 
+     function bt(tt) {
+       var pt, ht;
+       if ((0, Rt.I)(tt)) return !0;
+       const bt = null !== (pt = null === (ht = At.siteUsedData[At.siteUsed]) || void 0 === ht ? void 0 : ht.adConfig.showRewardedAds) && void 0 !== pt && pt;
+       for (const Rt in tt) {
+         const pt = tt[Rt];
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L703` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/183.js#L1071-L1072) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/183.js#L703)

```diff
-   }
+   },
+   11449: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (291 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L4)

```diff
-   11207: (ee, Qe, je) => {
+   11514: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L6)

```diff
-       e: () => ne
+       b: () => Ut
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L8-L11)

```diff
-     var le = je(20),
-       Me = je(1412),
-       ae = je(7046),
-       Re = je(1515);
+     var Lt = ht(22),
+       Rt = ht(1418),
+       At = ht(7327),
+       bt = ht(1504);
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L19)

```diff
-       } = (0, Me.F)(), {
+       } = (0, Rt.A)(), {
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L21-L22)

```diff
-       } = (0, le.n)(["clientEscMenuOptions"]);
-       return (0, Re.jsx)(ae.d, {
+       } = (0, Lt.l)(["clientEscMenuOptions"]);
+       return (0, bt.jsx)(At.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L26)

```diff
-           le.d.setClientEscMenuOptions({
+           Lt.b.setClientEscMenuOptions({
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L35)

```diff
-   11194: (ee, Qe, je) => {
+   11501: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L37-L38)

```diff
-       e: () => bj,
-       i: () => sj
+       c: () => wh,
+       e: () => Nh
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L40-L44` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L40-L44) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L40-L44)

```diff
-     var le = je(1412),
-       Me = je(69),
-       ae = je(2342),
-       Re = je(2354),
-       ne = je(1315),
+     var Lt = ht(1418),
+       Rt = ht(64),
+       At = ht(2363),
+       bt = ht(2370),
+       Ut = ht(1330),
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L46-L58` → after: `L46-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L46-L58) · [Before (L46-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L46-L58)

```diff
-       re = je(1768),
-       oe = je(20),
-       Ke = je(117),
-       ie = je(782),
-       Ae = je(7046),
-       we = je(3888),
-       fe = je(918),
-       Ne = je(2359),
-       Pe = je(2366),
-       me = je(11203),
-       pe = je(11207),
-       ce = je(439),
-       ve = je(1515);
+       et = ht(1762),
+       kt = ht(22),
+       mt = ht(97),
+       Tt = ht(764),
+       Ot = ht(7327),
+       rt = ht(3941),
+       ft = ht(914),
+       Kt = ht(2376),
+       it = ht(2378),
+       qt = ht(11506),
+       ot = ht(11514),
+       It = ht(424),
+       Qt = ht(1504);
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L64-L73` → after: `L64-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L64-L73) · [Before (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L64-L73)

```diff
-     var he = je(1815),
-       Ge = je(11213),
-       Fe = je(3940),
-       ge = je(4e3);
-     var te = je(11222);
-     var Be = je(1638),
-       ze = je(11227),
-       Le = je(1726),
-       Te = je(1676),
-       Ue = je(11232);
+     var Bt = ht(1797),
+       Dt = ht(11523),
+       Mt = ht(4e3),
+       Ct = ht(4073);
+     var jt = ht(11528);
+     var lt = ht(1631),
+       Xt = ht(11531),
+       st = ht(1716),
+       dt = ht(1679),
+       Wt = ht(11537);
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L97)

```diff
-       } = (0, le.F)();
+       } = (0, Lt.A)();
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L103)

```diff
-       return (0, ve.jsx)(re.$, {
+       return (0, Qt.jsx)(et.S, {
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L106)

```diff
-           name: (0, Ue.B)(Qe, Me, oe, ae)
+           name: (0, Wt.t)(pt, Rt, kt, At)
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L132-L133` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L132-L133) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L132-L133)

```diff
-       } = (0, le.F)(), Ae = Ue.h[Qe], we = (0, Fe.J)(je[Qe]);
-       return !Ae.move && !Ae.scale || Ye && we ? (0, ve.jsx)(qe, {
+       } = (0, Lt.A)(), Ot = (0, Mt.P)(ht[pt]);
+       return Gt && Ot ? (0, Qt.jsx)(ut, {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L136)

```diff
-       }) : (0, ve.jsx)(re.$, {
+       }) : (0, Qt.jsx)(et.S, {
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L140)

```diff
-           name: (0, Ue.B)(Qe, Me, ie, ae)
+           name: (0, Wt.t)(pt, Rt, Tt, At)
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L168-L169)

```diff
-       } = (0, le.F)();
-       return Ye || ne ? (0, ve.jsx)(re.$, {
+       } = (0, Lt.A)();
+       return Gt || Ut ? (0, Qt.jsx)(et.S, {
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L172)

```diff
-           name: (0, Ue.B)(Qe, je, Ke, Me)
+           name: (0, Wt.t)(pt, ht, mt, Rt)
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L178)

```diff
-           value: `${ne?"unlock":"lock"}:${Qe}`
+           value: `${Ut?"unlock":"lock"}:${pt}`
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L201-L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L201-L202)

```diff
-       } = (0, le.F)();
-       return (0, ve.jsx)(re.$, {
+       } = (0, Lt.A)();
+       return (0, Qt.jsx)(et.S, {
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L225)

```diff
-       }), null === (je = (0, Le.f)()) || void 0 === je || je.handOverPadFocus(ee, Qe)
+       }), null === (ht = (0, st.g)()) || void 0 === ht || ht.handOverPadFocus(tt, pt)
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L242-L243` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L242-L243) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L242-L243)

```diff
-       } = (0, le.F)();
-       return (0, ve.jsx)(re.$, {
+       } = (0, Lt.A)();
+       return (0, Qt.jsx)(et.S, {
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L254)

```diff
-               return null !== (Qe = null !== le && void 0 !== le ? le : null === (je = ee.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === je ? void 0 : je.querySelector(`:is(${se}):not(.HudFixJoystickButton)`)) && void 0 !== Qe ? Qe : null
+               return null !== (pt = null !== Lt && void 0 !== Lt ? Lt : null === (ht = tt.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === ht ? void 0 : ht.querySelector(`:is(${yt}):not(.HudFixJoystickButton)`)) && void 0 !== pt ? pt : null
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L258)

```diff
-           oe.d.setClientEscMenuOptions({
+           kt.b.setClientEscMenuOptions({
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L265-L275` → after: `L265-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L265-L275) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L265-L275)

```diff
-     var ke = je(89),
-       Oe = je(1504),
-       Xe = je(4449),
-       xe = je(4941),
-       Ee = je(11239),
-       Ve = je(11241),
-       ue = je(3994),
-       Ze = je(4005),
-       De = je(5312),
-       eQ = je(450),
-       QQ = je(11249);
+     var xt = ht(77),
+       Ht = ht(1490),
+       Vt = ht(4547),
+       ct = ht(5143),
+       zt = ht(11541),
+       Et = ht(11544),
+       St = ht(4066),
+       Jt = ht(4079),
+       tp = ht(5543),
+       pp = ht(432),
+       hp = ht(11549);
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L277)

```diff
-       [Ue.f]: ee
+       [Wt.e]: tt
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L292)

```diff
-         re && oe.current && (0, QQ.s)(oe.current, re)
+         et && kt.current && (0, hp.q)(kt.current, et)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L294)

```diff
-         className: Ye()("TouchKeyHit", `TouchSlot${je}`, ne, {
+         className: Gt()("TouchKeyHit", `TouchSlot${ht}`, Ut, {
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L324)

```diff
-         le.current && (0, QQ.s)(le.current, Qe)
+         Lt.current && (0, hp.q)(Lt.current, pt)
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L355)

```diff
-         className: Ye()("TopRightIcon", Ze.m[Qe], {
+         className: Gt()("TopRightIcon", Jt.q[pt], {
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L357-L358)

```diff
-           [ue.c]: void 0 !== le,
-           [ue.g]: Me
+           [St.b]: void 0 !== Lt,
+           [St.e]: Rt
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L383)

```diff
-       const re = Qe ? (0, ue.F)(je) : [],
+       const et = pt ? (0, St.G)(ht) : [],
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L404)

```diff
-             [ue.c]: ie
+             [St.b]: Tt
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L542` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L520) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L542)

```diff
-       } = (0, le.F)();
+       } = (0, Lt.A)();
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L573` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L551) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L573)

```diff
-                   children: (0, eQ.T)(Me)
+                   children: (0, pp.P)(Rt)
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L577` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L555) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L577)

```diff
-                 children: (0, eQ.mb)(ae)
+                 children: (0, pp.jb)(At)
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L621` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L599) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L621)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L625` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L603) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L625)

```diff
-         HudPreviewGhost: (0, Ue.O)(ee).some((ee => Me.has(ee)))
+         HudPreviewGhost: (0, Wt.B)(tt).some((tt => Rt.has(tt)))
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L859` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L831) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L859)

```diff
-                 children: [null !== we && QQ.l.map((ee => {
+                 children: [null !== rt && hp.i.map((tt => {
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L874` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L846) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L874)

```diff
-                 })), (0, QQ.w)(Qe, ae).map((ee => (0, ve.jsx)(lQ, {
+                 })), (0, hp.v)(pt, At).map((tt => (0, Qt.jsx)(Rp, {
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L906` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L878) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L906)

```diff
-                   }), (0, QQ.o)(ae).map((ee => (0, ve.jsx)(lQ, {
+                   }), (0, hp.m)(At).map((tt => (0, Qt.jsx)(Rp, {
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L965` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L937) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L965)

```diff
-         Qe((Qe => [...new Set([...Object.keys(Qe), ...Object.keys(ee)])].every((je => Qe[je] === ee[je])) ? Qe : ee))
+         pt((pt => [...new Set([...Object.keys(pt), ...Object.keys(tt)])].every((ht => pt[ht] === tt[ht])) ? pt : tt))
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L991` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L963) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L991)

```diff
-       } = (0, le.F)(), ce = je ? Ue.h[je] : null, Se = null !== je && fe.has(je), he = je ? (0, Fe.F)(Me.hudElements, je)[2] : 1, Ge = null !== (Qe = je && oe[je]) && void 0 !== Qe ? Qe : Fe.j, ge = ee => {
+       } = (0, Lt.A)(), It = ht ? Wt.h[ht] : null, Yt = null !== ht && ft.has(ht), Bt = ht ? (0, Mt.H)(Rt.hudElements, ht)[2] : 1, Dt = null !== (pt = ht && kt[ht]) && void 0 !== pt ? pt : Mt.j, Ct = tt => {
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1001` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L973) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1001)

```diff
-           }), ce ? (0, Ue.B)(ce.id, ae, pe, Re) : pe("hudLayout:fullScreenHint"), ne.length > 0 && (0, ve.jsx)("span", {
+           }), It ? (0, Wt.t)(It.id, At, ot, bt) : ot("hudLayout:fullScreenHint"), Ut.length > 0 && (0, Qt.jsx)("span", {
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1004` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L976) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1004)

```diff
-               names: (0, Ue.y)(ne, ae, pe, Re)
+               names: (0, Wt.r)(Ut, At, ot, bt)
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1007` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L979) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1007)

```diff
-         }), (null === ce || void 0 === ce ? void 0 : ce.scale) && (0, ve.jsxs)("div", {
+         }), It && (0, Qt.jsxs)("div", {
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1009-L1010` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L981-L982) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1009-L1010)

```diff
-           children: [(0, ve.jsx)(re.$, {
-             disabled: Se || he <= Fe.k,
+           children: [(0, Qt.jsx)(et.S, {
+             disabled: Yt || Bt <= Mt.m,
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1020-L1021` → after: `L992-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L992-L993) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1020-L1021)

```diff
-             children: `${Math.round(100*he)}%`
-           }), (0, ve.jsx)(re.$, {
+             children: `${Math.round(100*Bt)}%`
+           }), (0, Qt.jsx)(et.S, {
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1059-L1060` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1031-L1032) · [Before (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1059-L1060)

```diff
-     var SQ = je(1329),
-       hQ = je(5994);
+     var Yp = ht(1339),
+       Bp = ht(6278);
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1069-L1070` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1041-L1042) · [Before (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1069-L1070)

```diff
-       tQ = new Set(Fe.z.map(Ze.w)),
-       BQ = new Set(Ze.g),
+       jp = new Set(Mt.A.map(Jt.F)),
+       lp = new Set(Jt.j),
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1143-L1144` → after: `L1115-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1115-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1115-L1116) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1143-L1144)

```diff
-       const ae = (0, Fe.C)(je, le, "joystick"),
-         Re = (0, Ze.y)((0, Ze.J)(je, le, Me), le),
+       const At = (0, Mt.D)(ht, Lt, "joystick"),
+         bt = (0, Jt.I)((0, Jt.V)(ht, Lt, Rt), Lt),
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1148-L1149` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1120-L1121) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1148-L1149)

```diff
-         oe = (0, Ze.D)(re, window.innerWidth, window.innerHeight, JQ(), re ? (0, Ze.L)(Qe) : 0);
-       (0, Ze.P)({
+         kt = (0, Jt.N)(et, window.innerWidth, window.innerHeight, gp(), et ? (0, Jt.Y)(pt) : 0);
+       (0, Jt.cb)({
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1156` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1128) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1156)

```diff
-       }), Ye.style.setProperty("--preview-joystick-shift-left", `${oe[3]}px`), Ye.style.setProperty("--preview-joystick-shift-bottom", `${oe[2]}px`), Ye.style.setProperty("--preview-joystick-scale", String(ae[2])), (0, hQ.h)(Ye, Qe, je, le);
+       }), Gt.style.setProperty("--preview-joystick-shift-left", `${kt[3]}px`), Gt.style.setProperty("--preview-joystick-shift-bottom", `${kt[2]}px`), Gt.style.setProperty("--preview-joystick-scale", String(At[2])), (0, Bp.h)(Gt, pt, ht, Lt);
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1161` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1133) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1161)

```diff
-       return (0, Ze.F)(oe.d.get("notchSize"), window.innerWidth, window.innerHeight)
+       return (0, Jt.S)(kt.b.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1165` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1137) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1165)

```diff
-       return (0, Ze.s)(JQ(), (0, Ze.L)(ee))
+       return (0, Jt.x)(gp(), (0, Jt.Y)(tt))
```

#### 57. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1170` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1142) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1170)

```diff
-         Me = (0, Ze.E)(Qe),
+         Rt = (0, Jt.O)(pt),
```

#### 58. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1185` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1157) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1185)

```diff
-           return Qe(je), null !== (le = null === (Me = ee.querySelector(".HotBarGameItemsContainer")) || void 0 === Me ? void 0 : Me.getBoundingClientRect().width) && void 0 !== le ? le : 0
+           return pt((0, Jt.C)(ht, (0, Jt.ab)())), null !== (Lt = null === (Rt = tt.querySelector(".HotBarGameItemsContainer")) || void 0 === Rt ? void 0 : Rt.getBoundingClientRect().width) && void 0 !== Lt ? Lt : 0
```

#### 59. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1204` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1176) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1204)

```diff
-       const re = [...Ue.e].filter((le => !Ye.includes(le) && (0, Fe.C)(ee, je, le).join() === (0, Fe.C)(Qe, je, le).join())),
+       const et = [...Wt.c].filter((Lt => !Gt.includes(Lt) && (0, Mt.D)(tt, ht, Lt).join() === (0, Mt.D)(pt, ht, Lt).join())),
```

#### 60. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1206` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1178) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1206)

```diff
-           const Qe = (0, Ee.L)(re.flatMap((Qe => ee[Qe] ? [ee[Qe]] : [])));
+           const pt = (0, zt.C)(et.flatMap((pt => tt[pt] ? [tt[pt]] : [])));
```

#### 61. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1209` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1181) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1209)

```diff
-             cluster: null !== Qe && void 0 !== Qe ? Qe : void 0
+             cluster: null !== pt && void 0 !== pt ? pt : void 0
```

#### 62. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1231` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1203) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1231)

```diff
-         pe = new Set(Ye.filter((ee => !(0, Ue.F)(ee) || !("bag" === ee ? Pe : me))));
+         ot = new Set(Gt.filter((tt => !(0, Wt.v)(tt) || !("bag" === tt ? it : qt))));
```

#### 63. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1239` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1211) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1239)

```diff
-             Re = Me && ae ? kQ(Qe, (0, Fe.C)(ce, je, Qe), Me, ae, le) : null;
+             bt = Rt && At ? Hp((0, Mt.D)(It, ht, pt), Rt, At, Lt) : null;
```

#### 64. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1244` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1216) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1244)

```diff
-         for (const [Qe, le] of ee) Me = (0, Fe.gb)(Me, je, Qe, le);
+         for (const [pt, Lt] of tt) Rt = (0, Mt.mb)(Rt, ht, pt, Lt);
```

#### 65. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1250` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1222) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1250)

```diff
-           ee && bQ(fe[Qe], ee) < bQ(fe[Qe], Ne[Qe]) - HQ ? Re = (0, Fe.gb)(Re, je, Qe, le) : pe.delete(Qe)
+           tt && wp(ft[pt], tt) < wp(ft[pt], Kt[pt]) - yp ? bt = (0, Mt.mb)(bt, ht, pt, Lt) : ot.delete(pt)
```

#### 66. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1254-L1255` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1226-L1227) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1254-L1255)

```diff
-         ce = ne ? Me : Re;
-         const Ye = ne ? ae : null === (Se = ie(ce)) || void 0 === Se ? void 0 : Se.boxes;
+         It = Ut ? Rt : bt;
+         const Gt = Ut ? At : null === (Yt = Tt(It)) || void 0 === Yt ? void 0 : Yt.boxes;
```

#### 67. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1262` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1234) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1262)

```diff
-     function kQ(ee, Qe, je, le, Me) {
+     function Hp(tt, pt, ht, Lt) {
```

#### 68. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1264-L1266` → after: `L1236-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1236-L1237) · [Before (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1264-L1266)

```diff
-       const Ye = Fe.x[ee],
-         re = {};
-       Ye.scale && sQ(le) > 0 && Math.abs(sQ(je) - sQ(le)) > HQ && (re.scale = Math.max(Fe.k, Math.min(Fe.j, ne * sQ(je) / sQ(le))));
+       const Ut = {};
+       Np(ht) > 0 && Math.abs(Np(pt) - Np(ht)) > yp && (Ut.scale = Math.max(Mt.m, Math.min(Mt.j, bt * Np(pt) / Np(ht))));
```

#### 69. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1269` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1240) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1269)

```diff
-       return Ye.move && (Math.abs(oe) > HQ || Math.abs(Ke) > HQ) && (re.dx = ae + oe / Me.width, re.dy = Re + Ke / Me.height), void 0 === re.scale && void 0 === re.dx ? null : re
+       return (Math.abs(Gt) > yp || Math.abs(et) > yp) && (Ut.dx = Rt + Gt / Lt.width, Ut.dy = At + et / Lt.height), void 0 === Ut.scale && void 0 === Ut.dx ? null : Ut
```

#### 70. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1278` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1249) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1278)

```diff
-       VQ = ee => Math.abs(ee.dx) >= 5e-4 || Math.abs(ee.dy) >= 5e-4 ? ee : {
+       Ep = tt => Math.abs(tt.dx) >= 5e-4 || Math.abs(tt.dy) >= 5e-4 ? tt : {
```

#### 71. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1334` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1305) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1334)

```diff
-               Qe = ee ? (0, Ee.H)(ee, (0, Ee.F)(oe.width, oe.height, we)) : {
+               pt = tt ? (0, zt.B)(tt, (0, zt.z)(kt.width, kt.height, rt)) : {
```

#### 72. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1342` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1313) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1342)

```diff
-               le = xQ(Re.to) ? je : VQ(je);
+               Lt = zp(bt.to) ? ht : Ep(ht);
```

#### 73. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1357-L1359` → after: `L1328-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1328-L1330) · [Before (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1357-L1359)

```diff
-               ae = (0, Ee.A)(Me, ie, 40 / re),
-               Re = null !== Ae ? Ue.r.get(Ae) : void 0,
-               Ye = void 0 !== Re && null !== (0, Ee.A)(Me, ie.filter((ee => {
+               At = (0, zt.t)(Rt, Tt, 40 / et),
+               bt = null !== Ot ? Wt.o.get(Ot) : void 0,
+               Gt = void 0 !== bt && null !== (0, zt.t)(Rt, Tt.filter((tt => {
```

#### 74. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1365-L1366` → after: `L1336-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1336-L1337) · [Before (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1365-L1366)

```diff
-               oe = "menu" === Ae && void 0 !== Ke.menu && (0, Ee.g)(Ke.menu, Me) && ("menu" === ae || null !== ae && (0, ue.y)(ae, fe.hudElements[ae])),
-               we = Ye ? Ae : oe ? "menu" : null,
+               kt = "menu" === Ot && void 0 !== mt.menu && (0, zt.f)(mt.menu, Rt) && ("menu" === At || null !== At && (0, St.w)(At, ft.hudElements[At])),
+               rt = Gt ? Ot : kt ? "menu" : null,
```

#### 75. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1368` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1339) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1368)

```diff
-               ce = null !== we && void 0 !== we ? we : ae;
+               It = null !== rt && void 0 !== rt ? rt : At;
```

#### 76. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1376` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1347) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1376)

```diff
-               }(ee.pointerId), !Ne(ce)) return void Pe(me && ae ? ae : ce);
+               }(tt.pointerId), !Kt(It)) return void it(qt && At ? At : It);
```

#### 77. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1378` → after: `L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1349) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1378)

```diff
-             const [ve, Se] = null !== (Qe = fe.hudElements[ce]) && void 0 !== Qe ? Qe : [0, 0], he = {
+             const [Qt, Yt] = null !== (pt = ft.hudElements[It]) && void 0 !== pt ? pt : [0, 0], Bt = {
```

#### 78. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1404` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1375) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1404)

```diff
-               tapPick: me ? ae : null
+               tapPick: qt ? At : null
```

#### 79. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1415-L1416` → after: `L1386-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1386-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1386-L1387) · [Before (L1415-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1415-L1416)

```diff
-             (je.moved = !0, Ke) && (je.ringStyle = null !== (ie = null === (Ae = le.current) || void 0 === Ae ? void 0 : Ae.getAttribute("style")) && void 0 !== ie ? ie : null);
-             const fe = (0, Ee.F)(oe.width, oe.height, we);
+             (ht.moved = !0, mt) && (ht.ringStyle = null !== (Tt = null === (Ot = Lt.current) || void 0 === Ot ? void 0 : Ot.getAttribute("style")) && void 0 !== Tt ? Tt : null);
+             const ft = (0, zt.z)(kt.width, kt.height, rt);
```

#### 80. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1424` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1395) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1424)

```diff
-                 le = null !== (Ne = ve(je, ee)) && void 0 !== Ne ? Ne : {
+                 Lt = null !== (Kt = Qt(ht, tt)) && void 0 !== Kt ? Kt : {
```

#### 81. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1444` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1415) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1444)

```diff
-                 let le = (0, Ee.p)(ee.box, Me / re, ne / re, fe);
+                 let Lt = (0, zt.m)(tt.box, Rt / et, Ut / et, ft);
```

#### 82. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1448` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1419) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1448)

```diff
-                     Me = (0, Ee.p)(ee.box, Qe, le.y, fe);
+                     Rt = (0, zt.m)(tt.box, pt, Lt.y, ft);
```

#### 83. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1451` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1422) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1451)

```diff
-                 const Ye = (0, Ee.y)(je.from, le.x - ee.skew.x, le.y - ee.skew.y, oe.width, oe.height);
+                 const Gt = (0, zt.q)(ht.from, Lt.x - tt.skew.x, Lt.y - tt.skew.y, kt.width, kt.height);
```

#### 84. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1454` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1425) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1454)

```diff
-               Se = (0, Ee.p)(Pe.anchor.box, Me / re, ne / re, fe),
+               Yt = (0, zt.m)(it.anchor.box, Rt / et, Ut / et, ft),
```

#### 85. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1457` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1428) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1457)

```diff
-               ge = ((0, Fe.O)(je.id) ? 20 : 6) / re;
+               Ct = ((0, Mt.V)(ht.id) ? 20 : 6) / et;
```

#### 86. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1465` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1436) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1465)

```diff
-               ce(Pe.anchor), je.away = null !== (te = ve(je, Ye(je.id))) && void 0 !== te ? te : Pe.anchor, ce(je.away)
+               It(it.anchor), ht.away = null !== (jt = Qt(ht, Gt(ht.id))) && void 0 !== jt ? jt : it.anchor, It(ht.away)
```

#### 87. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1474` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1445) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1474)

```diff
-                 Qe.style.left = le.left * re + "px", Qe.style.top = le.top * re + "px", Qe.style.width = (le.right - le.left) * re + "px", Qe.style.height = (le.bottom - le.top) * re + "px", Qe.style.translate = `${((ee.to.dx-ee.from.dx)*oe.width+je.x)*re}px ${((ee.to.dy-ee.from. … [truncated]
+                 pt.style.left = Lt.left * et + "px", pt.style.top = Lt.top * et + "px", pt.style.width = (Lt.right - Lt.left) * et + "px", pt.style.height = (Lt.bottom - Lt.top) * et + "px", pt.style.translate = `${((tt.to.dx-tt.from.dx)*kt.width+ht.x)*et}px ${((tt.to.dy-tt.from. … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1487-L1488` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1458-L1459) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1487-L1488)

```diff
-     var ZQ = je(11253),
-       DQ = je(11278);
+     var Jp = ht(11556),
+       th = ht(11585);
```

#### 89. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1500` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1471) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1500)

```diff
-         return `${Qe}:${je.left},${je.top},${je.right},${je.bottom}`
+         return `${pt}:${ht.left},${ht.top},${ht.right},${ht.bottom}`
```

#### 90. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1506-L1507` → after: `L1477-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1477-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1477-L1478) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1506-L1507)

```diff
-         je = Qe => (0, Fe.O)(Qe) && !ee.documentElement.classList.contains((0, Ze.z)(Qe));
-       for (const ne of ee.querySelectorAll(`[${Ue.f}]`)) {
+         ht = pt => (0, Mt.V)(pt) && !tt.documentElement.classList.contains((0, Jt.J)(pt));
+       for (const Ut of tt.querySelectorAll(`[${Wt.e}]`)) {
```

#### 91. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1509-L1510` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1480-L1481) · [Before (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1509-L1510)

```diff
-         const ee = je(ne.getAttribute(Ue.f)) ? ne.querySelector(".ScaleOnHover") : null,
-           le = (null !== ee && void 0 !== ee ? ee : ne).getBoundingClientRect();
+         const tt = ht(Ut.getAttribute(Wt.e)) ? Ut.querySelector(".ScaleOnHover") : null,
+           Lt = (null !== tt && void 0 !== tt ? tt : Ut).getBoundingClientRect();
```

#### 92. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1512-L1513` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1483-L1484) · [Before (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1512-L1513)

```diff
-           id: ne.getAttribute(Ue.f),
-           box: (0, Ee.h)(le)
+           id: Ut.getAttribute(Wt.e),
+           box: (0, zt.j)(Lt)
```

#### 93. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1516` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1487) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1516)

```diff
-       const le = ee => (0, Ee.L)(Qe.filter((Qe => {
+       const Lt = tt => (0, zt.C)(pt.filter((pt => {
```

#### 94. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1529` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1500) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1529)

```diff
-       for (const [ne, Ye] of Ue.r) {
+       for (const [Ut, Gt] of Wt.o) {
```

#### 95. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1534` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1505) · [Before (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1534)

```diff
-         Re = ae ? (0, Ee.h)(ae.getBoundingClientRect()) : null;
+         bt = At ? (0, zt.j)(At.getBoundingClientRect()) : null;
```

#### 96. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1548-L1549` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1519-L1520) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1548-L1549)

```diff
-             const le = [...ee.querySelectorAll(`[${Ue.f}]:not(.HudPreviewGhost)`)].filter((ee => Ue.e.has(ee.getAttribute(Ue.f)))).map((ee => (0, Ee.h)(ee.getBoundingClientRect()))),
-               Me = (0, Ee.L)(le);
+             const Lt = [...tt.querySelectorAll(`[${Wt.e}]:not(.HudPreviewGhost)`)].filter((tt => Wt.c.has(tt.getAttribute(Wt.e)))).map((tt => (0, zt.j)(tt.getBoundingClientRect()))),
+               Rt = (0, zt.C)(Lt);
```

#### 97. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1574` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1545) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1574)

```diff
-       }), (0, ZQ.d)(ee), je
+       }), (0, Jp.e)(tt), ht
```

#### 98. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1607` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1578) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1607)

```diff
-           re && ((0, ue.A)(re), ie(jj(re)), we(function(ee, Qe) {
+           et && ((0, St.y)(et), Tt(Lh(et)), rt(function(tt, pt) {
```

#### 99. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1609` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1580) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1609)

```diff
-               [le, Me, ae, Re] = Qe ? (0, Ze.v)(Qe, window.innerWidth, window.innerHeight, je) : je;
+               [Lt, Rt, At, bt] = pt ? (0, Jt.z)(pt, window.innerWidth, window.innerHeight, ht) : ht;
```

#### 100. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1638` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1609) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1638)

```diff
-         for (const je of re.querySelectorAll(`[${Ue.f}]`)) Qe.observe(je);
+         for (const ht of et.querySelectorAll(`[${Wt.e}]`)) pt.observe(ht);
```

#### 101. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1693` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1664) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1693)

```diff
-       return nj[(0, Ee.v)(nj.map((ee => oe[ee])), Ke, {
+       return Gh[(0, zt.p)(Gh.map((tt => kt[tt])), mt, {
```

#### 102. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1699` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1670) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1699)

```diff
-       const [ee, Qe] = (0, Xe.e)();
+       const [tt, pt] = (0, Vt.c)();
```

#### 103. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1724` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1695) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1724)

```diff
-       } = (0, le.F)(), ce = rj(), Se = (null !== (Qe = (0, we.e)("maxAuraLevel")) && void 0 !== Qe ? Qe : 0) > 0, he = je.hudLayouts[ae], Ge = (0, Me.useRef)(null), ge = (0, Me.useRef)(null), te = (0, Me.useRef)(null), Be = (0, Me.useRef)(null), ze = (0, Me.useRef)(null), Le = (0 … [truncated]
+       } = (0, Lt.A)(), It = kh(), Yt = (null !== (pt = (0, rt.g)("maxAuraLevel")) && void 0 !== pt ? pt : 0) > 0, Bt = ht.hudLayouts[At], Dt = (0, Rt.useRef)(null), Ct = (0, Rt.useRef)(null), jt = (0, Rt.useRef)(null), lt = (0, Rt.useRef)(null), Xt = (0, Rt.useRef)(null), st = (0 … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1741` → after: `L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1712) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1741)

```diff
-           qQ(document, ee, Qe, je, le), "shop" === Me ? Mj(ee) : (0, DQ.c)(ee)
+           Pp(document, tt, pt, ht, Lt), "shop" === Rt ? Ah(tt) : (0, th.e)(tt)
```

#### 105. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1753` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1724) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1753)

```diff
-             const ae = le.find((ee => Ue.p.has(ee.id)));
+             const At = Lt.find((tt => Wt.n.has(tt.id)));
```

#### 106. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1768` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1739) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1768)

```diff
-           }(jj(Ie), (Qe => (0, Fe.C)(ee, ae, Qe)[2]));
+           }(Lh(vt), (pt => (0, Mt.D)(tt, At, pt)[2]));
```

#### 107. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1804` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1775) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1804)

```diff
-             Qe ? nQ((0, Fe.gb)(je, ae, ee, Qe), ee) : (MQ(), De(je, ee))
+             pt ? Gp((0, Mt.mb)(ht, At, tt, pt), tt) : (Ap(), tp(ht, tt))
```

#### 108. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1813` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1784) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1813)

```diff
-             return Qe && (0, Ee.k)(Qe, ce.width, ce.height) ? Qe : null
+             return pt && (0, zt.k)(pt, It.width, It.height) ? pt : null
```

#### 109. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1836` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1807) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1836)

```diff
-           (null !== (ee = null === (Qe = he.hudElements[Me]) || void 0 === Qe ? void 0 : Qe[2]) && void 0 !== ee ? ee : 1) > (null !== (je = null === (le = oQ.current[Me]) || void 0 === le ? void 0 : le[2]) && void 0 !== je ? je : 1) && oe(Me) && !(0, ue.y)(Me, he.hudElements[Me] … [truncated]
+           (null !== (tt = null === (pt = Bt.hudElements[Rt]) || void 0 === pt ? void 0 : pt[2]) && void 0 !== tt ? tt : 1) > (null !== (ht = null === (Lt = mp.current[Rt]) || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== ht ? ht : 1) && kt(Rt) && !(0, St.w)(Rt, Bt.hudElements[Rt] … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1841-L1842` → after: `L1812-L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1812-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1812-L1813) · [Before (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1841-L1842)

```diff
-         const ee = (0, Ee.F)(ce.width, ce.height, be);
-         for (const je of (0, Ue.J)(rQ.current.splice(0), He, ee, oe)) {
+         const tt = (0, zt.z)(It.width, It.height, Nt);
+         for (const ht of (0, Wt.w)(kp.current.splice(0), Zt, tt, kt)) {
```

#### 111. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1845` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1816) · [Before (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1845)

```diff
-           const Me = (0, Ee.H)(le, ee);
+           const Rt = (0, zt.B)(Lt, tt);
```

#### 112. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1848` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1819) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1848)

```diff
-             const [ee, le] = null !== (Qe = he.hudElements[je]) && void 0 !== Qe ? Qe : [0, 0];
+             const [tt, Lt] = null !== (pt = Bt.hudElements[ht]) && void 0 !== pt ? pt : [0, 0];
```

#### 113. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1854` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1825) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1854)

```diff
-           nQ((0, Fe.gb)(je, ae, ee, {
+           Gp((0, Mt.mb)(ht, At, tt, {
```

#### 114. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1868-L1869` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1839-L1840) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1868-L1869)

```diff
-           const Qe = (0, Ze.v)(ee, ce.width, ce.height, WQ(null !== Ie && void 0 !== Ie ? Ie : document));
-           nQ((0, Fe.kb)(je, ae, ee)), Le.current && (Le.current.style.inset = Qe.map((ee => ee * Je + "px")).join(" "))
+           const pt = (0, Jt.z)(tt, It.width, It.height, Fp(null !== vt && void 0 !== vt ? vt : document));
+           Gp((0, Mt.ob)(ht, At, tt)), st.current && (st.current.style.inset = pt.map((tt => tt * Pt + "px")).join(" "))
```

#### 115. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1872` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1843) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1872)

```diff
-       const KQ = (0, Fe.t)(he.hudElements),
+       const Tp = (0, Mt.s)(Bt.hudElements),
```

#### 116. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1874-L1876` → after: `L1845-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1845-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1845-L1847) · [Before (L1874-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1874-L1876)

```diff
-         AQ = Re ? (0, Ue.B)(Re, Ke, pe, fe) : "",
-         wQ = (0, SQ.j)(ce.width, ce.height),
-         fQ = Re ? (0, Ve.f)(Re, se, he, wQ) : [],
+         rp = bt ? (0, Wt.t)(bt, mt, ot, ft) : "",
+         fp = (0, Yp.q)(It.width, It.height),
+         Kp = bt ? (0, Et.g)(bt, yt, Bt, fp) : [],
```

#### 117. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1878` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1849) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1878)

```diff
-         PQ = (0, ue.H)(he, (0, ue.F)(Ae.rowIcons)).state,
+         op = (0, St.K)(Bt, (0, St.G)(Ot.rowIcons)).state,
```

#### 118. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1913` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1884) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1913)

```diff
-               cluster: lj(Ie, (0, Ee.F)(ce.width, ce.height, be), cQ)
+               cluster: Rh(vt, (0, zt.z)(It.width, It.height, Nt), Ip)
```

#### 119. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1951` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1922) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1951)

```diff
-               transform: `scale(${Je})`
+               transform: `scale(${Pt})`
```

#### 120. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1982-L1983` → after: `L1953-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1953-L1954) · [Before (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L1982-L1983)

```diff
-                 style: gQ((0, Ee.t)(le, 40 / Je))
-               }, `${je}:${Qe}`)
+                 style: jp((0, zt.o)(Lt, 40 / Pt))
+               }, `${ht}:${pt}`)
```

#### 121. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2018` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L1989) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2018)

```diff
-     var Kj = je(11284);
+     var Th = ht(5152);
```

#### 122. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2034-L2035` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2005-L2006) · [Before (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2034-L2035)

```diff
-       } = (0, le.F)(), Ae = (0, Me.useRef)(null);
-       (0, Oe.u)("popup", Ae, oe),
+       } = (0, Lt.A)(), Ot = (0, Rt.useRef)(null);
+       (0, Ht.q)("popup", Ot, kt),
```

#### 123. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2063` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2034) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2063)

```diff
-       (0, Kj.d)(Ne, !Pe);
+       (0, Th.b)(Kt, !it);
```

#### 124. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2087-L2088` → after: `L2058-L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2058-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2058-L2059) · [Before (L2087-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2087-L2088)

```diff
-             return re[(0, Ee.v)(oe, Ke, {
-               avoid: je && null !== (le = Qe[je]) && void 0 !== le ? le : null
+             return et[(0, zt.p)(kt, mt, {
+               avoid: ht && null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : null
```

#### 125. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2131` → after: `L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2102) · [Before (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2131)

```diff
-           }), (0, ve.jsx)(re.i, {
+           }), (0, Qt.jsx)(et.e, {
```

#### 126. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2140` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2111) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2140)

```diff
-     var wj = je(11288);
+     var fh = ht(11592);
```

#### 127. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2142` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2113) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2142)

```diff
-       colour: je(3943).b,
+       colour: ht(4006).c,
```

#### 128. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2174-L2175` → after: `L2145-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2145-L2146) · [Before (L2174-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2174-L2175)

```diff
-       } = (0, le.F)(), [Re, ne] = (0, Me.useState)(null), Ye = (0, Me.useRef)(null), re = (0, Me.useRef)(), oe = (0, Me.useRef)(!1), Ke = (0, Me.useCallback)((() => {
-         clearTimeout(re.current), null !== Ye.current && ((0, Fe.W)(Ye.current), Ye.current = null)
+       } = (0, Lt.A)(), [bt, Ut] = (0, Rt.useState)(null), Gt = (0, Rt.useRef)(null), et = (0, Rt.useRef)(), kt = (0, Rt.useRef)(!1), mt = (0, Rt.useCallback)((() => {
+         clearTimeout(et.current), null !== Gt.current && ((0, Mt.ab)(Gt.current), Gt.current = null)
```

#### 129. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2177` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2148) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2177)

```diff
-       return (0, Me.useEffect)((() => Ke), [Ke]), (0, ve.jsx)(wj.c, {
+       return (0, Rt.useEffect)((() => mt), [mt]), (0, Qt.jsx)(fh.d, {
```

#### 130. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2179` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2150) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2179)

```diff
-         value: null !== Re && void 0 !== Re ? Re : Qe,
+         value: null !== bt && void 0 !== bt ? bt : pt,
```

#### 131. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2182` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2153) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2182)

```diff
-           label: ae(`hudLayout:keyColour_${ee.name}`)
+           label: At(`hudLayout:keyColour_${tt.name}`)
```

#### 132. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2198` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2169) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2198)

```diff
-     const Pj = ee => `${Math.round(100*ee)}%`;
+     const qh = tt => `${Math.round(100*tt)}%`;
```

#### 133. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2208-L2209` → after: `L2179-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2179-L2180) · [Before (L2208-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2208-L2209)

```diff
-       } = (0, le.F)();
-       return (0, ve.jsx)(Ae.i, {
+       } = (0, Lt.A)();
+       return (0, Qt.jsx)(Ot.j, {
```

#### 134. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2211` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2182) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2211)

```diff
-         min: Fe.k,
+         min: Mt.m,
```

#### 135. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2231` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2202) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2231)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 136. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2248` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2219) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2248)

```diff
-       } = ee, ce = (0, Me.useRef)(null), Se = null !== Re && (me || !(0, Fe.O)(Re));
+       } = tt, It = (0, Rt.useRef)(null), Yt = null !== bt && (qt || !(0, Mt.V)(bt));
```

#### 137. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2251` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2222) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2251)

```diff
-         const Qe = Re ? null === (ee = ce.current) || void 0 === ee ? void 0 : ee.querySelector(`[data-hud-row="${Re}"]`) : null;
+         const pt = bt ? null === (tt = It.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-hud-row="${bt}"]`) : null;
```

#### 138. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2264` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2235) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2264)

```diff
-             ee - le > 1500 ? ae() : XQ() ? Me = null : null === Me ? Me = ee : ee - Me >= 150 && (ae(), function(ee) {
+             tt - Lt > 1500 ? At() : cp() ? Rt = null : null === Rt ? Rt = tt : tt - Rt >= 150 && (At(), function(tt) {
```

#### 139. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2287-L2288` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2258-L2259) · [Before (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2287-L2288)

```diff
-         children: Ue.l.filter((ee => je.has(ee.id) && (me || !(0, Fe.O)(ee.id)))).map((je => {
-           const le = (0, Fe.F)(ae, je.id),
+         children: Wt.k.filter((tt => ht.has(tt.id) && (qt || !(0, Mt.V)(tt.id)))).map((ht => {
+           const Lt = (0, Mt.H)(At, ht.id),
```

#### 140. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2291` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2262) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2291)

```diff
-             Se = je.scale && !we,
+             Yt = !rt,
```

#### 141. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2299` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2270) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2299)

```diff
-               Grandchild: (0, Ue.u)(je.id).length > 1
+               Grandchild: (0, Wt.p)(ht.id).length > 1
```

#### 142. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2306` → after: `L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2277) · [Before (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2306)

```diff
-                 "aria-expanded": Se ? ce : void 0,
+                 "aria-expanded": Yt ? It : void 0,
```

#### 143. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2312` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2283) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2312)

```diff
-                   children: [(0, Ue.B)(je.id, ie, Qe, Ae), je.scale && 1 !== le[2] && !(ce && Se) && (0, ve.jsxs)(ve.Fragment, {
+                   children: [(0, Wt.t)(ht.id, Tt, pt, Ot), 1 !== Lt[2] && !(It && Yt) && (0, Qt.jsxs)(Qt.Fragment, {
```

#### 144. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2336` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2307) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2336)

```diff
-                 name: (0, Ue.B)(je.id, ie, Qe, Ae),
+                 name: (0, Wt.t)(ht.id, Tt, pt, Ot),
```

#### 145. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2380` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2351) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2380)

```diff
-       } = (0, le.F)(), oe = rj(), Ke = (0, Me.useRef)(null), {
+       } = (0, Lt.A)(), kt = kh(), mt = (0, Rt.useRef)(null), {
```

#### 146. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2386` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2357) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2386)

```diff
-       const Pe = (0, Ee.D)(fe ? Ae : ie, oe.width, oe.height, Qe.maxHeight),
+       const it = (0, zt.x)(ft ? Ot : Tt, kt.width, kt.height, pt.maxHeight),
```

#### 147. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2395` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2366) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2395)

```diff
-         pe = ee => (0, ve.jsxs)(re.$, {
+         ot = tt => (0, Qt.jsxs)(et.S, {
```

#### 148. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2435-L2437` → after: `L2406-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2406-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2406-L2408) · [Before (L2435-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2435-L2437)

```diff
-     var vj = je(5986),
-       Sj = je(3932),
-       hj = je(3863);
+     var Yh = ht(6271),
+       Bh = ht(3995),
+       Dh = ht(3925);
```

#### 149. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2439` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2410) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2439)

```diff
-       const Qe = Ze.n * ("sides" === ee ? window.innerWidth : window.innerHeight);
+       const pt = Jt.u * ("sides" === tt ? window.innerWidth : window.innerHeight);
```

#### 150. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2448` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2419) · [Before (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2448)

```diff
-       tj = ee => `${ee}px`;
+       lh = tt => `${tt}px`;
```

#### 151. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2458-L2459` → after: `L2429-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2429-L2430) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2458-L2459)

```diff
-       } = (0, le.F)(), ne = (0, Ze.v)(null !== Qe && void 0 !== Qe ? Qe : gj, window.innerWidth, window.innerHeight, WQ(document).map(Math.round)), Ye = (0, Me.useRef)(null !== Qe && void 0 !== Qe ? Qe : gj);
-       Ye.current = null !== Qe && void 0 !== Qe ? Qe : gj;
+       } = (0, Lt.A)(), Ut = (0, Jt.z)(null !== pt && void 0 !== pt ? pt : jh, window.innerWidth, window.innerHeight, Fp(document).map(Math.round)), Gt = (0, Rt.useRef)(null !== pt && void 0 !== pt ? pt : jh);
+       Gt.current = null !== pt && void 0 !== pt ? pt : jh;
```

#### 152. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2462` → after: `L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2433) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2462)

```diff
-         return (0, ve.jsx)(Ae.i, {
+         return (0, Qt.jsx)(Ot.j, {
```

#### 153. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2488` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2459) · [Before (L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2488)

```diff
-           }), (0, ve.jsx)(re.$, {
+           }), (0, Qt.jsx)(et.S, {
```

#### 154. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2513` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2483) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2513)

```diff
-       } = (0, le.F)(), Qe = (0, Fe.cb)(), {
+       } = (0, Lt.A)(), pt = (0, Mt.kb)(), {
```

#### 155. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2515` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2485) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2515)

```diff
-       } = (0, oe.n)(["clientEscMenuOptions"]), ae = (0, ge.e)(), Re = Qe.hudLayouts[ae], [ne, Ye] = (0, Me.useState)(null), {
+       } = (0, kt.l)(["clientEscMenuOptions"]), At = (0, Ct.d)(), bt = pt.hudLayouts[At], [Ut, Gt] = (0, Rt.useState)(null), {
```

#### 156. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2520-L2521` → after: `L2490-L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2490-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2490-L2491) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2520-L2521)

```diff
-         const [je, le] = (0, Me.useState)((() => Fe.G.some((Qe => void 0 !== ee.hudElements[Qe] || ee.hudLocked.includes(Qe))))), ae = (0, Me.useCallback)((ee => {
-           Qe(ee), (0, Fe.O)(ee) && le(!0)
+         const [ht, Lt] = (0, Rt.useState)((() => Mt.I.some((pt => void 0 !== tt.hudElements[pt] || tt.hudLocked.includes(pt))))), At = (0, Rt.useCallback)((tt => {
+           pt(tt), (0, Mt.V)(tt) && Lt(!0)
```

#### 157. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2531` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2501) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2531)

```diff
-         me((ee => (null === ee || void 0 === ee ? void 0 : ee.size) === le.length && le.every((Qe => ee.has(Qe))) ? ee : new Set(le)))
+         qt((tt => (null === tt || void 0 === tt ? void 0 : tt.size) === Lt.length && Lt.every((pt => tt.has(pt))) ? tt : new Set(Lt)))
```

#### 158. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2534` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2504) · [Before (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2534)

```diff
-       } = (0, oe.n)(["gameState"]), te = (0, Sj.l)(), ze = (0, hj.p)(), [Le] = (0, Me.useState)((() => {
+       } = (0, kt.l)(["gameState"]), jt = (0, Bh.g)(), Xt = (0, Dh.k)(), [st] = (0, Rt.useState)((() => {
```

#### 159. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2537-L2539` → after: `L2507-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2507-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2507-L2509) · [Before (L2537-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2537-L2539)

```diff
-           rightOfCamera: null !== (ee = null === (Qe = ze.rightOfCamera) || void 0 === Qe ? void 0 : Qe.icon) && void 0 !== ee ? ee : null,
-           leftEnd: null !== (je = null === (le = ze.leftEnd) || void 0 === le ? void 0 : le.icon) && void 0 !== je ? je : null
-         }) : QQ.d
+           rightOfCamera: null !== (tt = null === (pt = Xt.rightOfCamera) || void 0 === pt ? void 0 : pt.icon) && void 0 !== tt ? tt : null,
+           leftEnd: null !== (ht = null === (Lt = Xt.leftEnd) || void 0 === Lt ? void 0 : Lt.icon) && void 0 !== ht ? ht : null
+         }) : hp.e
```

#### 160. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2556` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2526) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2556)

```diff
-       }(qe), We = (0, vj.s)(je.joystickMode), Ce = je.touchActionButtons, ye = (0, Me.useMemo)((() => (0, QQ.z)(Le, Ce)), [Le, Ce]), Ie = (0, Me.useMemo)((() => new Set((0, QQ.w)(Le, Ce).map((ee => QQ.h[ee])))), [Le, Ce]);
+       }(ut), gt = (0, Yh.o)(ht.joystickMode), Ft = ht.touchActionButtons, nt = (0, Rt.useMemo)((() => (0, hp.x)(st, Ft)), [st, Ft]), vt = (0, Rt.useMemo)((() => new Set((0, hp.v)(st, Ft).map((tt => hp.h[tt])))), [st, Ft]);
```

#### 161. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2563` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2533) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2563)

```diff
-       (0, Kj.d)(Xe, !ke);
+       (0, Th.b)(Vt, !xt);
```

#### 162. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2568` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2538) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2568)

```diff
-         const le = (0, Fe.q)(),
+         const Lt = (0, Mt.r)(),
```

#### 163. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2570` → after: `L2540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2540) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2570)

```diff
-         (0, Fe.Z)(null !== (Qe = null === (je = Te.current) || void 0 === je ? void 0 : je.keepLocks(le, Me)) && void 0 !== Qe ? Qe : Me)
+         (0, Mt.fb)(null !== (pt = null === (ht = dt.current) || void 0 === ht ? void 0 : ht.keepLocks(Lt, Rt)) && void 0 !== pt ? pt : Rt)
```

#### 164. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2572` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2542) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2572)

```diff
-         De((je => (0, Fe.gb)(je, ae, ee, Qe)))
+         tp((ht => (0, Mt.mb)(ht, At, tt, pt)))
```

#### 165. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2579` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2549) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2579)

```diff
-           value: `move:${ee}`
+           value: `move:${tt}`
```

#### 166. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2582-L2587` → after: `L2552-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2552-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2552-L2554) · [Before (L2582-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2582-L2587)

```diff
-         De((je => (0, Fe.ib)(je, ae, ee, Qe)))
-       }, MQ = ee => {
-         const Qe = Ue.h[ee];
-         return (Qe.move || Qe.scale) && ("joystick" !== ee || We) && !(0, ue.y)(ee, Re.hudElements[ee])
-       }, aQ = ee => Ue.h[ee].move && ("joystick" !== ee || We) && !Ze.has(ee), RQ = new Set(Ue.l.map((ee => ee.id)).filter((ee => {
-         const Qe = (0, Fe.O)(ee) && !Le.rowIcons.includes(ee) || Fe.x[ee].hiddenByDefault && !(0, QQ.v)(Le, ee);
+         tp((ht => (0, Mt.nb)(ht, At, tt, pt)))
+       }, Ap = tt => ("joystick" !== tt || gt) && !(0, St.w)(tt, bt.hudElements[tt]), bp = tt => ("joystick" !== tt || gt) && !Jt.has(tt), Up = new Set(Wt.k.map((tt => tt.id)).filter((tt => {
+         const pt = (0, Mt.V)(tt) && !st.rowIcons.includes(tt) || Mt.x[tt].hiddenByDefault && !(0, hp.r)(st, tt);
```

#### 167. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2609` → after: `L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2576) · [Before (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2609)

```diff
-             value: `size:${ee}`
+             value: `size:${tt}`
```

#### 168. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2617` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2584) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2617)

```diff
-             value: `${Qe?"hide":"show"}:${ee}`
+             value: `${pt?"hide":"show"}:${tt}`
```

#### 169. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2621` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2588) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2621)

```diff
-           eQ(ee, Fe.d)
+           pp(tt, Mt.c)
```

#### 170. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2628` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2595) · [Before (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2628)

```diff
-             names: (0, Ue.y)(fe, Ce, ee, ye)
+             names: (0, Wt.r)(ft, Ft, tt, nt)
```

#### 171. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2647` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2614) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2647)

```diff
-           if (je && (0, ue.y)(Qe, Re.hudElements[Qe]) && aQ(Qe)) return ee("hudLayout:rowIconNote");
+           if (ht && (0, St.w)(pt, bt.hudElements[pt]) && bp(pt)) return tt("hudLayout:rowIconNote");
```

#### 172. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2649-L2650` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2616-L2617) · [Before (L2649-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2649-L2650)

```diff
-           return je && ne ? ee(ne) : (0, Ue.F)(Qe) && (0, Fe.w)(Re.hudElements, Qe) ? ee("hudLayout:inventoryHiddenNote", {
-             name: (0, Ue.B)(Qe, Ce, ee, ye)
+           return ht && Ut ? tt(Ut) : (0, Wt.v)(pt) && (0, Mt.w)(bt.hudElements, pt) ? tt("hudLayout:inventoryHiddenNote", {
+             name: (0, Wt.t)(pt, Ft, tt, nt)
```

#### 173. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2721` → after: `L2688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2688) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2721)

```diff
-               De((Qe => (0, Fe.kb)(Qe, ae, ee)))
+               tp((pt => (0, Mt.ob)(pt, At, tt)))
```

#### 174. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2727` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2694) · [Before (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2727)

```diff
-           }), (0, ve.jsx)(Ae.d, {
+           }), (0, Qt.jsx)(Ot.c, {
```

#### 175. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2731` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2698) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2731)

```diff
-               (0, Fe.Y)(ee)
+               (0, Mt.eb)(tt)
```

#### 176. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2736` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2703) · [Before (L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2736)

```diff
-           }), (0, ve.jsx)(Ae.h, {
+           }), (0, Qt.jsx)(Ot.g, {
```

#### 177. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2738` → after: `L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2705) · [Before (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2738)

```diff
-             options: Fe.H.map((Qe => ({
+             options: Mt.L.map((pt => ({
```

#### 178. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2740` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2707) · [Before (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2740)

```diff
-               label: ee(`hudLayout:shape_${Qe}`)
+               label: tt(`hudLayout:shape_${pt}`)
```

#### 179. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2752` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2719) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2752)

```diff
-           }), (0, ve.jsx)(Ae.i, {
+           }), (0, Qt.jsx)(Ot.j, {
```

#### 180. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2758` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2725) · [Before (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2758)

```diff
-             format: ee => `${Math.round(100*ee)}%`,
+             format: tt => `${Math.round(100*tt)}%`,
```

#### 181. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2767` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2734) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2767)

```diff
-               (0, Fe.X)(ee), (0, he.reportAnalyticsClick)({
+               (0, Mt.bb)(tt), (0, Bt.reportAnalyticsClick)({
```

#### 182. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2776` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2743) · [Before (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2776)

```diff
-         }), (0, ve.jsx)(re.T, {
+         }), (0, Qt.jsx)(et.J, {
```

#### 183. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2790` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2757) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2790)

```diff
-               !0 === await ee.getResult() && (0, Fe.Q)()
+               !0 === await tt.getResult() && (0, Mt.X)()
```

#### 184. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2801` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2768) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2801)

```diff
-       } = (0, le.F)(), [Qe, je] = (0, Me.useState)(!1), ae = (0, Me.useRef)(null);
+       } = (0, Lt.A)(), [pt, ht] = (0, Rt.useState)(!1), At = (0, Rt.useRef)(null);
```

#### 185. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2824` → after: `L2791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2791) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2824)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 186. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2826-L2827` → after: `L2793-L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2793-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2793-L2794) · [Before (L2826-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2826-L2827)

```diff
-       } = (0, oe.n)(["gameState"]), je = (0, Ge.h)((0, we.k)("runningSpeed"), (0, we.k)("walkingSpeed")), Me = !(0, Fe.w)((0, ge.d)().hudElements, "sprint");
-       return "inGame" !== Qe || je ? (0, ve.jsx)(Ae.d, {
+       } = (0, kt.l)(["gameState"]), ht = (0, Dt.i)((0, rt.j)("runningSpeed"), (0, rt.j)("walkingSpeed")), Rt = !(0, Mt.w)((0, Ct.c)().hudElements, "sprint");
+       return "inGame" !== pt || ht ? (0, Qt.jsx)(Ot.c, {
```

#### 187. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2831` → after: `L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2798) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2831)

```diff
-           (0, Fe.S)("sprint", !ee), (0, he.reportAnalyticsClick)({
+           (0, Mt.Y)("sprint", !tt), (0, Bt.reportAnalyticsClick)({
```

#### 188. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2841` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2808) · [Before (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2841)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 189. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2847` → after: `L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2814) · [Before (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2847)

```diff
-       } = (0, oe.n)(["clientEscMenuOptions"]).clientEscMenuOptions;
+       } = (0, kt.l)(["clientEscMenuOptions"]).clientEscMenuOptions;
```

#### 190. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2849` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2816) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2849)

```diff
-         children: [(0, ve.jsx)(Ae.h, {
+         children: [(0, Qt.jsx)(Ot.g, {
```

#### 191. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2851` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2818) · [Before (L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2851)

```diff
-           options: ce.Fb.map((Qe => ({
+           options: It.Db.map((pt => ({
```

#### 192. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2857` → after: `L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2824) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2857)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 193. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2862` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2829) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2862)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 194. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2866` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2833) · [Before (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2866)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 195. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2871` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2838) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2871)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 196. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2875` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2842) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2875)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 197. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2880` → after: `L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2847) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2880)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 198. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2884` → after: `L2851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2851) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2884)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 199. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2889` → after: `L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2856) · [Before (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2889)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 200. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2893` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2860) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2893)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 201. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2901` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2868) · [Before (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2901)

```diff
-       return (0, ve.jsx)(pe.e, {})
+       return (0, Qt.jsx)(ot.b, {})
```

#### 202. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2905` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2872) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2905)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 203. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2907-L2908` → after: `L2874-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2874-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2874-L2875) · [Before (L2907-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2907-L2908)

```diff
-       } = (0, oe.n)(["clientEscMenuOptions"]);
-       return (0, te.c)() ? (0, ve.jsx)(Ae.d, {
+       } = (0, kt.l)(["clientEscMenuOptions"]);
+       return (0, jt.e)() ? (0, Qt.jsx)(Ot.c, {
```

#### 204. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2912` → after: `L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2879) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2912)

```diff
-           oe.d.setClientEscMenuOptions({
+           kt.b.setClientEscMenuOptions({
```

#### 205. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2925-L2927` → after: `L2892-L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2892-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2892-L2894) · [Before (L2925-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2925-L2927)

```diff
-     var Jj = je(11114),
-       Wj = je(11105),
-       Cj = je(2052);
+     var gh = ht(11403),
+       Fh = ht(11397),
+       nh = ht(2084);
```

#### 206. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2932` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2899) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2932)

```diff
-       } = (0, le.F)(), Qe = (0, Jj.p)(), je = Wj.g.filter((ee => void 0 !== Qe[ee])).length;
+       } = (0, Lt.A)(), pt = (0, gh.l)(), ht = Fh.f.filter((tt => void 0 !== pt[tt])).length;
```

#### 207. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2938` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2905) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2938)

```diff
-           children: [Wj.g.map(((ee, je) => (0, ve.jsx)(Ij, {
+           children: [Fh.f.map(((tt, ht) => (0, Qt.jsx)(Zh, {
```

#### 208. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2942` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2909) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2942)

```diff
-           }, ee))), je > 1 && (0, ve.jsx)(re.T, {
+           }, tt))), ht > 1 && (0, Qt.jsx)(et.J, {
```

#### 209. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2944` → after: `L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2911) · [Before (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2944)

```diff
-             onClick: Jj.g,
+             onClick: gh.f,
```

#### 210. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2959` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2926) · [Before (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2959)

```diff
-       } = (0, le.F)(), ne = Re(Qe), Ye = null !== ae && void 0 !== ae ? ae : ne, oe = (0, Me.useRef)(null);
+       } = (0, Lt.A)(), Ut = bt(pt), Gt = null !== At && void 0 !== At ? At : Ut, kt = (0, Rt.useRef)(null);
```

#### 211. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2964` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2931) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2964)

```diff
-           ee && (null !== (je = (0, Jj.e)()[Qe]) && void 0 !== je ? je : ne) === Ye && (0, Jj.m)(Qe, ee.value, ne)
+           tt && (null !== (ht = (0, gh.b)()[pt]) && void 0 !== ht ? ht : Ut) === Gt && (0, gh.j)(pt, tt.value, Ut)
```

#### 212. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2972` → after: `L2939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2939) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2972)

```diff
-           maxLength: eQ.nd,
+           maxLength: pp.td,
```

#### 213. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2983` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2950) · [Before (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2983)

```diff
-             je && ((0, Jj.m)(Qe, je.value, ne), je.value = null !== (ee = (0, Jj.e)()[Qe]) && void 0 !== ee ? ee : ne)
+             ht && ((0, gh.j)(pt, ht.value, Ut), ht.value = null !== (tt = (0, gh.b)()[pt]) && void 0 !== tt ? tt : Ut)
```

#### 214. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2985` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2952) · [Before (L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L2985)

```diff
-         }, Ye), (0, ve.jsx)(re.$, {
+         }, Gt), (0, Qt.jsx)(et.S, {
```

#### 215. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3000` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2967) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3000)

```diff
-     var Hj = je(5913);
+     var yh = ht(6183);
```

#### 216. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3005` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2972) · [Before (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3005)

```diff
-       } = (0, le.F)(), {
+       } = (0, Lt.A)(), {
```

#### 217. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3009` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2976) · [Before (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3009)

```diff
-       } = (0, oe.n)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), ne = (0, we.k)("ezBridging"), Ye = (0, we.k)("ezTowering"), Ne = "inGame" !== Re || !0 === ne, Pe = (0, fe.i)(), pe = null !== Pe && ("inGame" !== Re || !0 === Ye), [, ce] = (0, Me.useReducer)((ee => ee  … [truncated]
+       } = (0, kt.l)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Ut = (0, rt.j)("ezBridging"), Gt = (0, rt.j)("ezTowering"), Kt = "inGame" !== bt || !0 === Ut, it = (0, ft.e)(), ot = null !== it && ("inGame" !== bt || !0 === Gt), [, It] = (0, Rt.useReducer)((tt => tt  … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3016` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2983) · [Before (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3016)

```diff
-           }), (0, ve.jsx)(re.$, {
+           }), (0, Qt.jsx)(et.S, {
```

#### 219. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3018` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2985) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3018)

```diff
-               oe.d.set({
+               kt.b.set({
```

#### 220. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3025` → after: `L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2992) · [Before (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3025)

```diff
-           children: (0, ve.jsx)(Ae.d, {
+           children: (0, Qt.jsx)(Ot.c, {
```

#### 221. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3032` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L2999) · [Before (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3032)

```diff
-         }) : null, Qe && (0, ve.jsx)(qj, {}), (Qe || Se) && (0, ve.jsx)(yj, {}), Ne && (0, ve.jsx)(Ae.d, {
+         }) : null, pt && (0, Qt.jsx)(Ph, {}), (pt || Yt) && (0, Qt.jsx)(vh, {}), Kt && (0, Qt.jsx)(Ot.c, {
```

#### 222. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3036` → after: `L3003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3003) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3036)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 223. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3041` → after: `L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3008) · [Before (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3041)

```diff
-         }), pe && (0, ve.jsx)(Ae.d, {
+         }), ot && (0, Qt.jsx)(Ot.c, {
```

#### 224. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3045` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3012) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3045)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 225. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3050` → after: `L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3017) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3050)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 226. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3054` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3021) · [Before (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3054)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 227. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3059` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3026) · [Before (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3059)

```diff
-         }), (0, ve.jsx)(Ae.d, {
+         }), (0, Qt.jsx)(Ot.c, {
```

#### 228. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3063` → after: `L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3030) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3063)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 229. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3068` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3035) · [Before (L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3068)

```diff
-         }), "mouseOnly" !== (0, ie.c)() && (0, ve.jsx)(Ae.i, {
+         }), "mouseOnly" !== (0, Tt.d)() && (0, Qt.jsx)(Ot.j, {
```

#### 230. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3075` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3042) · [Before (L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3075)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 231. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3079` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3046) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3079)

```diff
-         }), !(0, Ke.isMobile)() && (0, ve.jsx)(Ae.i, {
+         }), !(0, mt.isMobile)() && (0, Qt.jsx)(Ot.j, {
```

#### 232. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3086` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3053) · [Before (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3086)

```diff
-             oe.d.setClientEscMenuOptions({
+             kt.b.setClientEscMenuOptions({
```

#### 233. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3097` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3064) · [Before (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3097)

```diff
-             defaultOpen: ae.i.has(Qe.id),
+             defaultOpen: At.j.has(pt.id),
```

#### 234. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3104` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3071) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3104)

```diff
-           }, Qe.name.translationKey))), (0, ve.jsx)(re.T, {
+           }, pt.name.translationKey))), (0, Qt.jsx)(et.J, {
```

#### 235. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3107` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3074) · [Before (L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3107)

```diff
-               (0, ae.z)(), ce()
+               (0, At.D)(), It()
```

#### 236. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3155` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3122) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3155)

```diff
-       } = (0, le.F)(), ie = (0, Pe.d)(Qe), [Ae, we] = (0, Me.useState)(!1), [fe, me] = (0, Me.useState)("controls:clickToEnterNewBinding"), [pe, ce] = (0, Me.useState)(null), [Se, he] = (0, Me.useState)(null), Ge = (0, Me.useRef)(null);
+       } = (0, Lt.A)(), Tt = (0, it.d)(pt), [Ot, rt] = (0, Rt.useState)(!1), [ft, qt] = (0, Rt.useState)("controls:clickToEnterNewBinding"), [ot, It] = (0, Rt.useState)(null), [Yt, Bt] = (0, Rt.useState)(null), Dt = (0, Rt.useRef)(null);
```

#### 237. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3159` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3126) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3159)

```diff
-       const Fe = ae.r[Qe].filter((ee => Re.l[ee]));
+       const Mt = At.v[pt].filter((tt => bt.g[tt]));
```

#### 238. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3164` → after: `L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3131) · [Before (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3164)

```diff
-           return null !== (Qe = null === (je = ae.f.find((Qe => Qe.id === ee))) || void 0 === je ? void 0 : je.actions) && void 0 !== Qe ? Qe : []
+           return null !== (pt = null === (ht = At.f.find((pt => pt.id === tt))) || void 0 === ht ? void 0 : ht.actions) && void 0 !== pt ? pt : []
```

#### 239. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3168-L3169` → after: `L3135-L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3135-L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3135-L3136) · [Before (L3168-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3168-L3169)

```diff
-         const ee = ae.r[le];
-         for (const Qe of ee) Fe.includes(Qe) && te.push(Ke(ae.t[le].translationKey, ae.t[le].params))
+         const tt = At.v[Lt];
+         for (const pt of tt) Mt.includes(pt) && jt.push(mt(At.y[Lt].translationKey, At.y[Lt].params))
```

#### 240. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3184` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3151) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3184)

```diff
-             children: [Ke(ae.t[Qe].translationKey, ae.t[Qe].params), oe && ie && (0, ve.jsx)(Ne.e, {
+             children: [mt(At.y[pt].translationKey, At.y[pt].params), kt && Tt && (0, Qt.jsx)(Kt.d, {
```

#### 241. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3195` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3162) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3195)

```diff
-                   children: (0, ae.k)(ee)
+                   children: (0, At.n)(tt)
```

#### 242. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3200` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3167) · [Before (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3200)

```diff
-                     const le = (0, ae.v)(Qe, ee);
+                     const Lt = (0, At.A)(pt, tt);
```

#### 243. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3221` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3188) · [Before (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3221)

```diff
-                   children: pe ? (0, ae.k)(pe) : (0, ve.jsx)("div", {
+                   children: ot ? (0, At.n)(ot) : (0, Qt.jsx)("div", {
```

#### 244. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3233` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3200) · [Before (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3233)

```diff
-                     Re.d.includes(Qe) ? (he(null), ce(Qe)) : (he("controls:keyIsReserved"), ce(null)), ee.preventDefault(), ee.stopPropagation()
+                     bt.b.includes(pt) ? (Bt(null), It(pt)) : (Bt("controls:keyIsReserved"), It(null)), tt.preventDefault(), tt.stopPropagation()
```

#### 245. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3237` → after: `L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3204) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3237)

```diff
-                     document.activeElement && document.activeElement.id === Le() ? Re.d.includes(Qe) ? (he(null), ce(Qe)) : (he("controls:keyIsReserved"), ce(null)) : me("controls:enterNewBinding"), ee.stopPropagation()
+                     document.activeElement && document.activeElement.id === st() ? bt.b.includes(pt) ? (Bt(null), It(pt)) : (Bt("controls:keyIsReserved"), It(null)) : qt("controls:enterNewBinding"), tt.stopPropagation()
```

#### 246. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3243` → after: `L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3210) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3243)

```diff
-               }), (0, ve.jsx)(re.i, {
+               }), (0, Qt.jsx)(et.e, {
```

#### 247. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3248` → after: `L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3215) · [Before (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3248)

```diff
-                   (0, ae.e)(Qe, pe), je(), ze()
+                   (0, At.d)(pt, ot), ht(), Xt()
```

#### 248. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3272` → after: `L3239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3239) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3272)

```diff
-   11227: (ee, Qe, je) => {
+   11531: (tt, pt, ht) => {
```

#### 249. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3276-L3278` → after: `L3243-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3243-L3245) · [Before (L3276-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3276-L3278)

```diff
-     var le = je(69),
-       Me = je(1676),
-       ae = je(1515);
+     var Lt = ht(64),
+       Rt = ht(1679),
+       At = ht(1504);
```

#### 250. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3312` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3279) · [Before (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3312)

```diff
-   11288: (ee, Qe, je) => {
+   11592: (tt, pt, ht) => {
```

#### 251. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3314` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3281) · [Before (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3314)

```diff
-       c: () => Re
+       d: () => bt
```

#### 252. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3316` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3283) · [Before (L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3316)

```diff
-     var le = je(1315),
+     var Lt = ht(1330),
```

#### 253. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3318` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3285) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3318)

```diff
-       ae = je(1515);
+       At = ht(1504);
```

#### 254. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3375` → after: `L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3342) · [Before (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3375)

```diff
-   11284: (ee, Qe, je) => {
+   11283: (tt, pt, ht) => {
```

#### 255. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3377-L3395` → after: `L3344-L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3344-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3344-L3349) · [Before (L3377-L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3377-L3395)

```diff
-       d: () => Me
-     });
-     var le = je(69);
- 
-     function Me(ee, Qe) {
-       (0, le.useEffect)((() => {
-         var je;
-         null === (je = ee.current) || void 0 === je || je.toggleAttribute("inert", Qe)
-       }), [ee, Qe])
-     }
-   },
-   10993: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => Pe,
-       g: () => Ne,
-       h: () => oe,
- ... (3 more removed lines; see GitHub link above)
+       b: () => it,
+       f: () => Kt,
+       i: () => kt,
+       j: () => qt,
+       k: () => ot,
+       o: () => Tt
```

#### 256. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3397-L3398` → after: `L3351-L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3351-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3351-L3352) · [Before (L3397-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3397-L3398)

```diff
-     var le = je(2043),
-       Me = je(2121);
+     var Lt = ht(2071),
+       Rt = ht(2178);
```

#### 257. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3421-L3422` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3375-L3376) · [Before (L3421-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3421-L3422)

```diff
-           start: null !== (Qe = ee.selectionStart) && void 0 !== Qe ? Qe : le.length,
-           end: null !== (je = ee.selectionEnd) && void 0 !== je ? je : le.length
+           start: null !== (pt = tt.selectionStart) && void 0 !== pt ? pt : Lt.length,
+           end: null !== (ht = tt.selectionEnd) && void 0 !== ht ? ht : Lt.length
```

#### 258. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3428` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3382) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3428)

```diff
-         Object.getOwnPropertyDescriptor(Me, "value").set.call(ee, Qe.value), Ke(ee) && ee.setSelectionRange(Qe.start, Qe.end), (0, le.e)(ee, new InputEvent("input", {
+         Object.getOwnPropertyDescriptor(Rt, "value").set.call(tt, pt.value), mt(tt) && tt.setSelectionRange(pt.start, pt.end), (0, Lt.d)(tt, new InputEvent("input", {
```

#### 259. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3434` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3388) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3434)

```diff
-     const fe = (ee, Qe) => !!document.execCommand(ee, !1, Qe) || (we || (we = !0, console.warn(`execCommand("${ee}") failed; the on-screen keyboard is setting the value directly`)), !1),
+     const ft = (tt, pt) => !!document.execCommand(tt, !1, pt) || (rt || (rt = !0, console.warn(`execCommand("${tt}") failed; the on-screen keyboard is setting the value directly`)), !1),
```

#### 260. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3470` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3424) · [Before (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3470)

```diff
-   11178: (ee, Qe, je) => {
+   11473: (tt, pt, ht) => {
```

#### 261. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3472` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3426) · [Before (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3472)

```diff
-       c: () => Ye
+       d: () => Gt
```

#### 262. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3474-L3478` → after: `L3428-L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3428-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3428-L3432) · [Before (L3474-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3474-L3478)

```diff
-     var le = je(20),
-       Me = je(2716),
-       ae = je(1638),
-       Re = je(1704),
-       ne = je(5799);
+     var Lt = ht(22),
+       Rt = ht(2689),
+       At = ht(1631),
+       bt = ht(1702),
+       Ut = ht(6070);
```

#### 263. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3480` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3434) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3480)

```diff
-       if ((0, Re.k)()) {
+       if ((0, bt.j)()) {
```

#### 264. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3486` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3440) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3486)

```diff
-           }).getResult() || "inGame" !== le.d.get("gameState")) return
+           }).getResult() || "inGame" !== Lt.b.get("gameState")) return
```

#### 265. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3488-L3489` → after: `L3442-L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3442-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3442-L3443) · [Before (L3488-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3488-L3489)

```diff
-       const ee = await (0, ne.c)();
-       "stay" !== ee && "inGame" === le.d.get("gameState") && ("save" === ee && (0, ne.f)(), (0, Me.f)())
+       const tt = await (0, Ut.e)();
+       "stay" !== tt && "inGame" === Lt.b.get("gameState") && ("save" === tt && (0, Ut.h)(), (0, Rt.f)())
```

#### 266. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3492` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3446) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3492)

```diff
-   11180: (ee, Qe, je) => {
+   11479: (tt, pt, ht) => {
```

#### 267. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3494-L3495` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3448) · [Before (L3494-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3494-L3495)

```diff
-       b: () => Ye,
-       c: () => ae,
+       d: () => Gt,
```

#### 268. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3497-L3498` → after: `L3450-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3450-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3450-L3452) · [Before (L3497-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3497-L3498)

```diff
-       i: () => Me,
-       j: () => ne
+       k: () => bt,
+       m: () => Rt,
+       p: () => Ut
```

#### 269. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3500` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3454) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3500)

```diff
-     var le = je(2412);
+     var Lt = ht(2422);
```

#### 270. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3507-L3508` → after: `L3461-L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3461-L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3461-L3462) · [Before (L3507-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3507-L3508)

```diff
-           re = null !== Qe && ee.includes(Qe) ? Qe : null;
-         return null !== re && !ae(re) && je(re) ? re : null !== (le = null !== (Me = null !== (Re = null !== (ne = Ye.find(je)) && void 0 !== ne ? ne : Ye[0]) && void 0 !== Re ? Re : re) && void 0 !== Me ? Me : ee[0]) && void 0 !== le ? le : null
+           et = null !== pt && tt.includes(pt) ? pt : null;
+         return null !== et && !At(et) && ht(et) ? et : null !== (Lt = null !== (Rt = null !== (bt = null !== (Ut = Gt.find(ht)) && void 0 !== Ut ? Ut : Gt[0]) && void 0 !== bt ? bt : et) && void 0 !== Rt ? Rt : tt[0]) && void 0 !== Lt ? Lt : null
```

#### 271. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3512` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3466) · [Before (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3512)

```diff
-   11203: (ee, Qe, je) => {
+   11506: (tt, pt, ht) => {
```

#### 272. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3514-L3515` → after: `L3468-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3468-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3468-L3469) · [Before (L3514-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3514-L3515)

```diff
-       b: () => re,
-       f: () => oe
+       e: () => et,
+       h: () => kt
```

#### 273. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3517-L3522` → after: `L3471-L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3471-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3471-L3476) · [Before (L3517-L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3517-L3522)

```diff
-     var le = je(69),
-       Me = je(1765),
-       ae = je(2375),
-       Re = je(1726),
-       ne = je(1750),
-       Ye = je(1515);
+     var Lt = ht(64),
+       Rt = ht(1760),
+       At = ht(2385),
+       bt = ht(1716),
+       Ut = ht(1742),
+       Gt = ht(1504);
```

#### 274. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3524` → after: `L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3478) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3524)

```diff
-         const ee = (0, Re.v)();
+         const tt = (0, bt.u)();
```

#### 275. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3526` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3480) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3526)

```diff
-             (0, Re.l)()
+             (0, bt.k)()
```

#### 276. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3531` → after: `L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3485) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3531)

```diff
-         return (0, Ye.jsx)(ne.e, {
+         return (0, Gt.jsx)(Ut.b, {
```

#### 277. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3537` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3491) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3537)

```diff
-         const Qe = (0, Re.v)(),
+         const pt = (0, bt.u)(),
```

#### 278. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3539` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3493) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3539)

```diff
-         return (0, Me.e)(ae.e, je), null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.hasActivePad()) && void 0 !== ee && ee
+         return (0, Rt.e)(At.d, ht), null !== (tt = null === pt || void 0 === pt ? void 0 : pt.hasActivePad()) && void 0 !== tt && tt
```

#### 279. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3542` → after: `L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3496) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3542)

```diff
-   10984: (ee, Qe, je) => {
+   11276: (tt, pt, ht) => {
```

#### 280. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3544` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3498) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3544)

```diff
-       D: () => ge,
+       A: () => Dt,
```

#### 281. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3547` → after: `L3501-L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3501-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3501-L3502) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3547)

```diff
-       L: () => Ne,
+       J: () => Yt,
+       M: () => Bt,
```

#### 282. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3549-L3551` → after: `L3504-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3504-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3504-L3506) · [Before (L3549-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3549-L3551)

```diff
-       O: () => oe,
-       b: () => Pe,
-       f: () => Fe,
+       Q: () => Gt,
+       S: () => kt,
+       c: () => it,
```

#### 283. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3554-L3555` → after: `L3509-L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3509-L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3509-L3510) · [Before (L3554-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3554-L3555)

```diff
-       k: () => we,
-       m: () => fe,
+       l: () => It,
+       p: () => rt,
```

#### 284. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3558-L3559` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3513) · [Before (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3558-L3559)

```diff
-       w: () => Ge,
-       z: () => re
+       x: () => Ot
```

#### 285. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3561-L3566` → after: `L3515-L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3515-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3515-L3520) · [Before (L3561-L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3561-L3566)

```diff
-     var le = je(28),
-       Me = je(2043),
-       ae = je(10986),
-       Re = je(10993),
-       ne = je(2785);
-     const Ye = ee => (0, Re.h)(ee),
+     var Lt = ht(26),
+       Rt = ht(2071),
+       At = ht(11280),
+       bt = ht(11283),
+       Ut = ht(2828);
+     const Gt = tt => (0, bt.i)(tt),
```

#### 286. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3590` → after: `L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3544) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3590)

```diff
-         (0, Me.e)(ee, Qe)
+         (0, Rt.d)(tt, pt)
```

#### 287. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3647` → after: `L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3601) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3647)

```diff
-         le.i.iK(ae.f, ee)
+         Lt.m.bm(At.f, tt)
```

#### 288. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3652` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3606) · [Before (L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3652)

```diff
-           je = null !== Qe && void 0 !== Qe ? Qe : ee;
+           ht = null !== pt && void 0 !== pt ? pt : tt;
```

#### 289. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3662` → after: `L3616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3616) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3662)

```diff
-         const je = null !== (Qe = ee.closest(me)) && void 0 !== Qe ? Qe : ee.querySelector(me);
+         const ht = null !== (pt = tt.closest(qt)) && void 0 !== pt ? pt : tt.querySelector(qt);
```

#### 290. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3675` → after: `L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3629) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3675)

```diff
-         return null !== (Qe = [...ee.querySelectorAll("[data-pad-back]")].find(ne.m)) && void 0 !== Qe ? Qe : null
+         return null !== (pt = [...tt.querySelectorAll("[data-pad-back]")].find(Ut.p)) && void 0 !== pt ? pt : null
```

#### 291. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3683` → after: `L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR3637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/184.js#L3637) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/184.js#L3683)

```diff
-         return null !== (Qe = null !== (je = null !== (le = ee.getAttribute("data-pad-key")) && void 0 !== le ? le : ee.getAttribute("href")) && void 0 !== je ? je : null === (Me = ee.querySelector("a[href]")) || void 0 === Me ? void 0 : Me.getAttribute("href")) && void 0 !== Qe  … [truncated]
+         return null !== (pt = null !== (ht = null !== (Lt = tt.getAttribute("data-pad-key")) && void 0 !== Lt ? Lt : tt.getAttribute("href")) && void 0 !== ht ? ht : null === (Rt = tt.querySelector("a[href]")) || void 0 === Rt ? void 0 : Rt.getAttribute("href")) && void 0 !== pt  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (153 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   11267: (ee, Qe, je) => {
+   11571: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L8)

```diff
-       G: () => Ye,
+       E: () => Ot,
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L10)

```diff
-       J: () => Se,
+       K: () => Bt,
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L16-L19` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L14-L18) · [Before (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L16-L19)

```diff
-       g: () => Re,
-       j: () => pe,
-       n: () => oe,
-       q: () => ve,
+       i: () => ft,
+       k: () => bt,
+       m: () => ot,
+       o: () => kt,
+       s: () => Qt,
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L20-L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L21)

```diff
-       x: () => me
+       v: () => qt,
+       y: () => rt
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L23)

```diff
-     var le = je(11262);
+     var Lt = ht(11565);
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L110)

```diff
-         const Re = ae.reduce(((ee, Qe) => Qe.top < ee.top ? Qe : ee));
+         const bt = At.reduce(((tt, pt) => pt.top < tt.top ? pt : tt));
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L132)

```diff
-         je !== Qe && (0 === je ? le.style.removeProperty("--over-keys-lift") : le.style.setProperty("--over-keys-lift", `${je}px`))
+         ht !== pt && (0 === ht ? Lt.style.removeProperty("--over-keys-lift") : Lt.style.setProperty("--over-keys-lift", `${ht}px`))
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L150)

```diff
-         re = `${null===ne||void 0===ne?void 0:ne.innerWidth}x${null===ne||void 0===ne?void 0:ne.innerHeight}:${le}:${Math.round(je.rowTop)}`,
+         et = `${null===Ut||void 0===Ut?void 0:Ut.innerWidth}x${null===Ut||void 0===Ut?void 0:Ut.innerHeight}:${Lt}:${Math.round(ht.rowTop)}`,
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L152)

```diff
-         Ke = (null === oe || void 0 === oe ? void 0 : oe.at) === re ? (ie = oe.rise, Ae = Re, null === ie ? Ae : null === Ae ? ie : Math.max(ie, Ae)) : Re;
+         mt = (null === kt || void 0 === kt ? void 0 : kt.at) === et ? (Tt = kt.rise, Ot = bt, null === Tt ? Ot : null === Ot ? Tt : Math.max(Tt, Ot)) : bt;
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L162)

```diff
-       }), null !== we && void 0 !== we ? we : Ke
+       }), null !== rt && void 0 !== rt ? rt : mt
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L167)

```diff
-       return (null === Qe || void 0 === Qe ? void 0 : Qe.shift) !== je.shift && ee.style.setProperty(le.shift, `${je.shift}px`), (null === Qe || void 0 === Qe ? void 0 : Qe.rise) !== je.rise && he(ee, le.riseClass, le.rise, je.rise), (null !== (Me = null === Qe || void 0 === Qe ? … [truncated]
+       return (null === pt || void 0 === pt ? void 0 : pt.shift) !== ht.shift && tt.style.setProperty(Lt.shift, `${ht.shift}px`), (null === pt || void 0 === pt ? void 0 : pt.rise) !== ht.rise && Bt(tt, Lt.riseClass, Lt.rise, ht.rise), (null !== (Rt = null === pt || void 0 === pt ? … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L171)

```diff
-       ee.classList.toggle(Qe, null !== le), null === le ? ee.style.removeProperty(je) : ee.style.setProperty(je, `${le}px`)
+       tt.classList.toggle(pt, null !== Lt), null === Lt ? tt.style.removeProperty(ht) : tt.style.setProperty(ht, `${Lt}px`)
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L174)

```diff
-   11272: (ee, Qe, je) => {
+   11577: (tt, pt, ht) => {
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L176-L177` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L176-L177) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L176-L177)

```diff
-       e: () => Ye,
-       h: () => oe
+       c: () => Gt,
+       g: () => kt
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L179)

```diff
-     var le = je(11267);
+     var Lt = ht(11571);
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L205)

```diff
-       if (!Ke.contains("TouchHotbar") || !Ke.contains("TouchHotbarKeysAbove") || le.g.some((ee => Ke.contains(ee))) || !1 !== (null === (Qe = ee.defaultView) || void 0 === Qe || null === (je = Qe.matchMedia) || void 0 === je ? void 0 : je.call(Qe, Ye).matches)) return !1;
+       if (!mt.contains("TouchHotbar") || !mt.contains("TouchHotbarKeysAbove") || Lt.k.some((tt => mt.contains(tt))) || !1 !== (null === (pt = tt.defaultView) || void 0 === pt || null === (ht = pt.matchMedia) || void 0 === ht ? void 0 : ht.call(pt, Gt).matches)) return !1;
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L223)

```diff
-         me.shift = (0, le.R)({
+         qt.shift = (0, Lt.N)({
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L227)

```diff
-           zoneRight: (0, le.n)(ee)
+           zoneRight: (0, Lt.o)(tt)
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L230-L232` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L230-L232) · [Before (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L230-L232)

```diff
-           Ye = (0, le.j)(Ae, ne),
-           re = (0, le.B)(Ae).filter((ee => !ee.classList.contains("BottomScreenMessage"))),
-           oe = (null !== (ce = null === Pe || void 0 === Pe ? void 0 : Pe.shift) && void 0 !== ce ? ce : 0) === me.shift,
+           Gt = (0, Lt.m)(Ot, Ut),
+           et = (0, Lt.y)(Ot).filter((tt => !tt.classList.contains("BottomScreenMessage"))),
+           kt = (null !== (It = null === it || void 0 === it ? void 0 : it.shift) && void 0 !== It ? It : 0) === qt.shift,
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L235)

```diff
-             return (0, le.q)(ee, Ae, {
+             return (0, Lt.s)(tt, Ot, {
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L242)

```diff
-             }, `${Math.round(Qe.left)}+${Me}:${Math.round(je)}x${Math.round(Re)}`, oe)
+             }, `${Math.round(pt.left)}+${Rt}:${Math.round(ht)}x${Math.round(bt)}`, kt)
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L245)

```diff
-           const ee = ee => null === ee ? Ye : ne - ee;
+           const tt = tt => null === tt ? Gt : Ut - tt;
```

#### 24. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L249)

```diff
-       return Re.set(Ae, me), (null !== (oe = ne.get(Ae)) && void 0 !== oe ? oe : 0) !== pe && (0 === pe ? Ae.style.removeProperty("--touch-keys-above-moved-drop") : Ae.style.setProperty("--touch-keys-above-moved-drop", `${pe}px`), ne.set(Ae, pe)), (0, le.J)(Ae, Pe, me, {
+       return bt.set(Ot, qt), (null !== (kt = Ut.get(Ot)) && void 0 !== kt ? kt : 0) !== ot && (0 === ot ? Ot.style.removeProperty("--touch-keys-above-moved-drop") : Ot.style.setProperty("--touch-keys-above-moved-drop", `${ot}px`), Ut.set(Ot, ot)), (0, Lt.H)(Ot, it, qt, {
```

#### 25. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L256)

```diff
-   11253: (ee, Qe, je) => {
+   11556: (tt, pt, ht) => {
```

#### 26. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L258-L259` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L258-L259) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L258-L259)

```diff
-       d: () => Fe,
-       h: () => Le
+       e: () => Mt,
+       g: () => st
```

#### 27. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L261-L269` → after: `L261-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L261-L269) · [Before (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L261-L269)

```diff
-     var le = je(69),
-       Me = je(28),
-       ae = je(11239),
-       Re = je(4005),
-       ne = je(11262),
-       Ye = je(5546),
-       re = je(1329),
-       oe = je(11267),
-       Ke = je(11272);
+     var Lt = ht(64),
+       Rt = ht(26),
+       At = ht(11541),
+       bt = ht(4079),
+       Ut = ht(11565),
+       Gt = ht(5789),
+       et = ht(1339),
+       kt = ht(11571),
+       mt = ht(11577);
```

#### 28. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L280-L281` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L280-L281) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L280-L281)

```diff
-         re = parseFloat(null !== (le = null === (Me = ee.defaultView) || void 0 === Me ? void 0 : Me.getComputedStyle(ee.documentElement).fontSize) && void 0 !== le ? le : "") || 16,
-         Ke = [...(0, oe.B)(ae), ...Array.from(ae.querySelectorAll(oe.f)), ...Array.from(ae.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ee => ee.classList.contains("TouchInventoryKey") ? (0, ne.e)(ee) : ee.getBoundingClientRect())).filter((ee => null !== e … [truncated]
+         et = parseFloat(null !== (Lt = null === (Rt = tt.defaultView) || void 0 === Rt ? void 0 : Rt.getComputedStyle(tt.documentElement).fontSize) && void 0 !== Lt ? Lt : "") || 16,
+         mt = [...(0, kt.y)(At), ...Array.from(At.querySelectorAll(kt.i)), ...Array.from(At.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((tt => tt.classList.contains("TouchInventoryKey") ? (0, Ut.e)(tt) : tt.getBoundingClientRect())).filter((tt => null !== t … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L293)

```diff
-           return Ye >= ae ? Ye : null
+           return Gt >= At ? Gt : null
```

#### 30. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L302-L303) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L302-L303)

```diff
-         Ne = null === fe ? "" : `${fe}px`;
-       ae.style.getPropertyValue("--selected-name-room") !== Ne && (0, oe.N)(ae, "NameOverSlots", "--selected-name-room", fe)
+         Kt = null === ft ? "" : `${ft}px`;
+       At.style.getPropertyValue("--selected-name-room") !== Kt && (0, kt.K)(At, "NameOverSlots", "--selected-name-room", ft)
```

#### 31. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L305)

```diff
-     var Ne = je(11278);
+     var Kt = ht(11585);
```

#### 32. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L309)

```diff
-       let ae = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe => (0, oe.G)({
+       let At = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pt => (0, kt.C)({
```

#### 33. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L314) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L314)

```diff
-         const Qe = (0, oe.R)({
+         const pt = (0, kt.N)({
```

#### 34. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L333-L335` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L333-L335) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L333-L335)

```diff
-       const Re = null !== (Qe = ee.endLift) && void 0 !== Qe ? Qe : 0,
-         ne = Math.min(null !== (je = ee.roomWidth) && void 0 !== je ? je : ee.width, ee.width),
-         Ye = Math.min(null !== (le = ee.roomHeight) && void 0 !== le ? le : ee.height, ee.height),
+       const bt = null !== (pt = tt.endLift) && void 0 !== pt ? pt : 0,
+         Ut = Math.min(null !== (ht = tt.roomWidth) && void 0 !== ht ? ht : tt.width, tt.width),
+         Gt = Math.min(null !== (Lt = tt.roomHeight) && void 0 !== Lt ? Lt : tt.height, tt.height),
```

#### 35. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L346)

```diff
-           const Me = oe.b;
+           const Rt = kt.c;
```

#### 36. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L360)

```diff
-         we = null === ie ? Ae : Math.min(Ae, ee.rowTop - ie),
+         rt = null === Tt ? Ot : Math.min(Ot, tt.rowTop - Tt),
```

#### 37. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L368)

```diff
-         Ne = we === Ae ? ae(fe) : null !== (Me = ae(fe)) && void 0 !== Me ? Me : Math.ceil(ee.rowTop - we);
+         Kt = rt === Ot ? At(ft) : null !== (Rt = At(ft)) && void 0 !== Rt ? Rt : Math.ceil(tt.rowTop - rt);
```

#### 38. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L383)

```diff
-       return ce(ee, Qe, je, le, null !== (Me = ee.keyFaces) && void 0 !== Me ? Me : [], oe.c, (je => ({
+       return It(tt, pt, ht, Lt, null !== (Rt = tt.keyFaces) && void 0 !== Rt ? Rt : [], kt.f, (ht => ({
```

#### 39. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L392)

```diff
-       return (0, oe.H)(je, Me, (je => Re(null === je ? Qe.besideBottom : ee.rowTop - je)), (je => {
+       return (0, kt.E)(ht, Rt, (ht => bt(null === ht ? pt.besideBottom : tt.rowTop - ht)), (ht => {
```

#### 40. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L399)

```diff
-         })) && void 0 !== Me ? Me : Math.ceil(ee.rowTop - Re)
+         })) && void 0 !== Rt ? Rt : Math.ceil(tt.rowTop - bt)
```

#### 41. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L408)

```diff
-       ge(ee) && ge(ee), (0, Ke.h)(ee), (0, Ne.c)(ee), (0, oe.x)(ee), fe(ee)
+       Ct(tt) && Ct(tt), (0, mt.g)(tt), (0, Kt.e)(tt), (0, kt.v)(tt), ft(tt)
```

#### 42. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L414)

```diff
-       if (!(0, oe.t)(Me) || Me.contains("HudMove-shop") && (null === (Qe = ee.defaultView) || void 0 === Qe || null === (je = Qe.matchMedia) || void 0 === je || !je.call(Qe, re.d).matches)) return !1;
+       if (!(0, kt.t)(Rt) || Rt.contains("HudMove-shop") && (null === (pt = tt.defaultView) || void 0 === pt || null === (ht = pt.matchMedia) || void 0 === ht || !ht.call(pt, et.i).matches)) return !1;
```

#### 43. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L421-L432` → after: `L421-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L421-L430) · [Before (L421-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L421-L432)

```diff
-         ie = function(ee, Qe) {
-           var je;
-           const le = Qe.querySelector(".BagKey");
-           if (ee.documentElement.classList.contains("TouchHotbarHasBag") && le) {
-             const ee = Qe.getBoundingClientRect(),
-               je = le.offsetHeight,
-               Me = Math.max(0, le.getBoundingClientRect().height - je);
-             return je > 0 ? {
-               right: ee.right,
-               bottom: ee.bottom - je - Se,
-               lift: Me
-             } : null
+         Tt = function(tt) {
+           const pt = tt.querySelector(".BagKey"),
+             ht = pt.offsetHeight;
+           if (0 === ht) return null;
+           const Lt = tt.getBoundingClientRect(),
+             Rt = Math.max(0, pt.getBoundingClientRect().height - ht);
+           return {
+             right: Lt.right,
+             bottom: Lt.bottom - ht - Yt,
+             lift: Rt
```

#### 44. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L434-L441` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L432) · [Before (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L434-L441)

```diff
-           const Me = ee.querySelector(".HotBarContainer.Touch .HotBarArrow.Next"),
-             ae = null === Me || void 0 === Me || null === (je = Me.querySelector(":scope > .UiItemIcon")) || void 0 === je ? void 0 : je.getBoundingClientRect();
-           return Me && ae && ae.height > 0 ? {
-             right: Me.getBoundingClientRect().right,
-             bottom: ae.top - Se,
-             lift: 0
-           } : null
-         }(ee, Re);
+         }(bt);
```

#### 45. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L446` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L437) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L446)

```diff
-         Ne = (0, oe.B)(ne),
+         Kt = (0, kt.y)(Ut),
```

#### 46. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L454` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L445) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L454)

```diff
-           zoneRight: (0, oe.n)(ee),
+           zoneRight: (0, kt.o)(tt),
```

#### 47. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L456` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L447) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L456)

```diff
-           besideBottom: (0, oe.j)(ne, we),
+           besideBottom: (0, kt.m)(Ut, rt),
```

#### 48. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L470` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L461) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L470)

```diff
-           return (0, oe.q)(Ge, ne, {
+           return (0, kt.s)(Dt, Ut, {
```

#### 49. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L474` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L465) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L474)

```diff
-           }, `${je?`slots ${Me}`:`end ${Math.round(ie.bottom-ee.besideBottom)}`}:${Math.round(ee.right-ee.left)}x${Math.round(ee.height)}`, !le && (null !== (Qe = null === fe || void 0 === fe ? void 0 : fe.overSlots) && void 0 !== Qe && Qe) === je && (!je || (null === fe || void  … [truncated]
+           }, `${ht?`slots ${Rt}`:`end ${Math.round(Tt.bottom-tt.besideBottom)}`}:${Math.round(tt.right-tt.left)}x${Math.round(tt.height)}`, !Lt && (null !== (pt = null === ft || void 0 === ft ? void 0 : ft.overSlots) && void 0 !== pt && pt) === ht && (!ht || (null === ft || void  … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L477` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L468) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L477)

```diff
-       return (0, oe.J)(ne, fe, me, {
+       return (0, kt.H)(Ut, ft, qt, {
```

#### 51. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L486` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L477) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L486)

```diff
-         const Qe = ee.firstElementChild ? (0, ne.c)(ee) : null;
+         const pt = tt.firstElementChild ? (0, Ut.d)(tt) : null;
```

#### 52. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L495` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L486) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L495)

```diff
-         return Qe.width > 0 && Qe.height > 0 ? [(0, ae.h)(Qe)] : []
+         return pt.width > 0 && pt.height > 0 ? [(0, At.j)(pt)] : []
```

#### 53. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L520` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L511) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L520)

```diff
-             for (const je of [ee, document.querySelector(".BottomRightElements"), le, le.querySelector(".HotBarGameItemsContainer"), ...(0, oe.B)(le), ...le.querySelectorAll(oe.f)]) je && ae.observe(je)
+             for (const ht of [tt, document.querySelector(".BottomRightElements"), Lt, Lt.querySelector(".HotBarGameItemsContainer"), ...(0, kt.y)(Lt), ...Lt.querySelectorAll(kt.i)]) ht && At.observe(ht)
```

#### 54. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L535` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L526) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L535)

```diff
-         for (const ee of (0, oe.C)(le)) fe.observe(ee, {
+         for (const tt of (0, kt.B)(Lt)) ft.observe(tt, {
```

#### 55. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L543` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L534) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L543)

```diff
-           me = [(0, Me.k)(Re.e, Pe), (0, Me.k)(Ye.d, Pe)],
+           qt = [(0, Rt.o)(bt.f, it), (0, Rt.o)(Gt.c, it)],
```

#### 56. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L558` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L549) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L558)

```diff
-   11278: (ee, Qe, je) => {
+   11585: (tt, pt, ht) => {
```

#### 57. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L560` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L551) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L560)

```diff
-       c: () => fe,
+       e: () => ft,
```

#### 58. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L563-L566` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L554-L557) · [Before (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L563-L566)

```diff
-     var le = je(11239),
-       Me = je(11267),
-       ae = je(11272),
-       Re = je(5986);
+     var Lt = ht(11541),
+       Rt = ht(11571),
+       At = ht(11577),
+       bt = ht(6271);
```

#### 59. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L571` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L562) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L571)

```diff
-       let Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me.b;
+       let Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Rt.c;
```

#### 60. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L582` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L573) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L582)

```diff
-       if (!(0, le.o)(ee, re, 0)) return {
+       if (!(0, Lt.l)(tt, et, 0)) return {
```

#### 61. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L609` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L600) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L609)

```diff
-         Ae = null !== (Re = null !== (ne = oe.find((ee => ie(ee) && (ee => !ae.some((Qe => (0, le.o)(Ke(ee), Qe, 0))))(ee)))) && void 0 !== ne ? ne : oe.find(ie)) && void 0 !== Re ? Re : oe[0];
+         Ot = null !== (bt = null !== (Ut = kt.find((tt => Tt(tt) && (tt => !At.some((pt => (0, Lt.l)(mt(tt), pt, 0))))(tt)))) && void 0 !== Ut ? Ut : kt.find(Tt)) && void 0 !== bt ? bt : kt[0];
```

#### 62. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L617-L618` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L608-L609) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L617-L618)

```diff
-       let Re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me.b;
-       if (!Qe || !(0, le.o)(ee, {
+       let bt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Rt.c;
+       if (!pt || !(0, Lt.l)(tt, {
```

#### 63. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L627` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L618) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L627)

```diff
-       const ne = (0, Me.H)(Math.floor(Qe.top - Re - ee.bottom), ae, (Qe => ({
+       const Ut = (0, Rt.E)(Math.floor(pt.top - bt - tt.bottom), At, (pt => ({
```

#### 64. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L646-L647` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L637-L638) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L646-L647)

```diff
-       const le = `${Qe.x},${Qe.y}`;
-       if ((null !== (je = oe.get(ee)) && void 0 !== je ? je : "0,0") !== le) {
+       const Lt = `${pt.x},${pt.y}`;
+       if ((null !== (ht = kt.get(tt)) && void 0 !== ht ? ht : "0,0") !== Lt) {
```

#### 65. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L650-L651` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L641-L642) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L650-L651)

```diff
-             [Ke[0], 0 === Qe.x ? "" : `${Qe.x}px`],
-             [Ke[1], 0 === Qe.y ? "" : `${Qe.y}px`],
+             [mt[0], 0 === pt.x ? "" : `${pt.x}px`],
+             [mt[1], 0 === pt.y ? "" : `${pt.y}px`],
```

#### 66. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L656` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L647) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L656)

```diff
-     const Ae = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+     const Ot = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
```

#### 67. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L671` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L662) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L671)

```diff
-         Ke = null !== oe && void 0 !== oe ? oe : ee.querySelector(".BottomMiddleElements"),
+         mt = null !== kt && void 0 !== kt ? kt : tt.querySelector(".BottomMiddleElements"),
```

#### 68. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L674` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L665) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L674)

```diff
-       if (!le || !oe || !we || !je.contains("TouchHotbar") || !fe && (!je.contains("TouchHotbarKeysAbove") || !0 !== (null === (Qe = we.matchMedia) || void 0 === Qe ? void 0 : Qe.call(we, ae.e).matches)) || "hidden" === getComputedStyle(le).visibility) return void(Ke && ie(Ke, {
+       if (!Lt || !kt || !rt || !ht.contains("TouchHotbar") || !ft && (!ht.contains("TouchHotbarKeysAbove") || !0 !== (null === (pt = rt.matchMedia) || void 0 === pt ? void 0 : pt.call(rt, At.c).matches)) || "hidden" === getComputedStyle(Lt).visibility) return void(mt && Tt(mt, {
```

#### 69. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L716` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L707) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L716)

```diff
-           const ee = (null !== (oe = je.querySelector(".JoystickBase")) && void 0 !== oe ? oe : je).getBoundingClientRect();
+           const tt = (null !== (kt = ht.querySelector(".JoystickBase")) && void 0 !== kt ? kt : ht).getBoundingClientRect();
```

#### 70. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L756` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L747) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L756)

```diff
-         Se = fe ? (0, Me.B)(oe) : [],
+         Yt = ft ? (0, Rt.y)(kt) : [],
```

#### 71. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L766` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L757) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L766)

```diff
-       ie(oe, (fe ? re : Ye)(me, Ne, {
+       Tt(kt, (ft ? et : Gt)(qt, Kt, {
```

#### 72. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L774` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L765) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L774)

```diff
-   11262: (ee, Qe, je) => {
+   11565: (tt, pt, ht) => {
```

#### 73. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L776` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L767) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L776)

```diff
-       c: () => ie,
+       d: () => Tt,
```

#### 74. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L778` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L769) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L778)

```diff
-       g: () => fe
+       f: () => ft
```

#### 75. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L780-L786` → after: `L771-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L771-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L771-L777) · [Before (L780-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L780-L786)

```diff
-     var le = je(69),
-       Me = je(28),
-       ae = je(11239),
-       Re = je(4005),
-       ne = je(11249),
-       Ye = je(11241),
-       re = je(5546);
+     var Lt = ht(64),
+       Rt = ht(26),
+       At = ht(11541),
+       bt = ht(4079),
+       Ut = ht(11549),
+       Gt = ht(11544),
+       et = ht(5789);
```

#### 76. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L790` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L781) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L790)

```diff
-       return Qe.width > 0 && Qe.height > 0 ? (0, ae.h)(Qe) : null
+       return pt.width > 0 && pt.height > 0 ? (0, At.j)(pt) : null
```

#### 77. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L815` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L806) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L815)

```diff
-     const Ae = `.TouchInventoryKey, .TouchSprintKey, ${Re.b}`;
+     const Ot = `.TouchInventoryKey, .TouchSprintKey, ${bt.b}`;
```

#### 78. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L820` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L811) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L820)

```diff
-         return je.className = `TouchSlotProbe TouchSlot${Qe}`, {
+         return ht.className = `TouchSlotProbe TouchSlot${pt}`, {
```

#### 79. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L848` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L839) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L848)

```diff
-         const Me = [...ee.querySelectorAll(":scope > .TouchKeyHit")].filter((ee => ee.classList.contains("BoostKey") || !Qe.some((Qe => ee.classList.contains(`TouchSlot${Qe}`))))).map(ie),
+         const Rt = [...tt.querySelectorAll(":scope > .TouchKeyHit")].filter((tt => tt.classList.contains("BoostKey") || !pt.some((pt => tt.classList.contains(`TouchSlot${pt}`))))).map(Tt),
```

#### 80. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L858` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L849) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L858)

```diff
-             of ee) null !== ne && (je.some((ee => (0, ae.o)(ne, ee, Ye.e))) ? Me.push(re) : (le.push(re), je.push(ne)));
+             of tt) null !== Ut && (ht.some((tt => (0, At.l)(Ut, tt, Gt.e))) ? Rt.push(et) : (Lt.push(et), ht.push(Ut)));
```

#### 81. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L865` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L856) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L865)

```diff
-             return null === je ? Qe : Re.shift()
+             return null === ht ? pt : bt.shift()
```

#### 82. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L877` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L868) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L877)

```diff
-       const [je, ae] = (0, le.useState)((() => (0, ne.o)(ee)));
+       const [ht, At] = (0, Lt.useState)((() => (0, Ut.m)(tt)));
```

#### 83. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L882` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L873) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L882)

```diff
-         const Ye = (0, ne.o)(ee),
+         const Gt = (0, Ut.m)(tt),
```

#### 84. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L886-L887` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L877-L878) · [Before (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L886-L887)

```diff
-               const je = null !== ee && void 0 !== ee ? ee : Qe.length === Ye.length ? Qe : Ye;
-               return je.join() === Qe.join() ? Qe : je
+               const ht = null !== tt && void 0 !== tt ? tt : pt.length === Gt.length ? pt : Gt;
+               return ht.join() === pt.join() ? pt : ht
```

#### 85. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L892-L893` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L883-L884) · [Before (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L892-L893)

```diff
-         null === Ke || void 0 === Ke || Ke.observe(null !== (je = le.closest(".BottomRightElements")) && void 0 !== je ? je : le);
-         const ie = [(0, Me.k)(Re.e, oe), (0, Me.k)(re.d, oe), (0, Me.k)(Re.p, oe)];
+         null === mt || void 0 === mt || mt.observe(null !== (ht = Lt.closest(".BottomRightElements")) && void 0 !== ht ? ht : Lt);
+         const Tt = [(0, Rt.o)(bt.f, kt), (0, Rt.o)(et.c, kt), (0, Rt.o)(bt.w, kt)];
```

#### 86. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L898` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L889) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L898)

```diff
-       }), [ee, Qe]), je.length === (0, ne.o)(ee).length ? je : (0, ne.o)(ee)
+       }), [tt, pt]), ht.length === (0, Ut.m)(tt).length ? ht : (0, Ut.m)(tt)
```

#### 87. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L901` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L892) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L901)

```diff
-   11239: (ee, Qe, je) => {
+   11541: (tt, pt, ht) => {
```

#### 88. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L903-L907` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L894-L895) · [Before (L903-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L903-L907)

```diff
-       A: () => Ye,
-       D: () => ie,
-       F: () => re,
-       H: () => we,
-       L: () => ae,
+       B: () => rt,
+       C: () => At,
```

#### 89. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L909-L910` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L897-L898) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L909-L910)

```diff
-       g: () => ne,
-       h: () => le,
+       f: () => Ut,
+       j: () => Lt,
```

#### 90. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L915-L916` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L906-L907) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L915-L916)

```diff
-       v: () => Ne,
-       y: () => Ke
+       x: () => Tt,
+       z: () => et
```

#### 91. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1018` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1009) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1018)

```diff
-       const je = (ee, Qe, je, le) => Qe - ee > le - je ? je - ee > Qe - le ? le - Qe : je - ee : ee < je ? je - ee : Qe > le ? le - Qe : 0;
+       const ht = (tt, pt, ht, Lt) => pt - tt > Lt - ht ? ht - tt > pt - Lt ? Lt - pt : ht - tt : tt < ht ? ht - tt : pt > Lt ? Lt - pt : 0;
```

#### 92. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1047` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1038) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1047)

```diff
-   11232: (ee, Qe, je) => {
+   11537: (tt, pt, ht) => {
```

#### 93. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1050-L1053` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1041) · [Before (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1050-L1053)

```diff
-       F: () => re,
-       J: () => Ae,
-       N: () => ie,
-       O: () => Ke,
+       c: () => Ut,
```

#### 94. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1057` → after: `L1044-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1044-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1044-L1046) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1057)

```diff
-       l: () => me,
+       k: () => qt,
+       n: () => Gt,
+       o: () => rt,
```

#### 95. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1060-L1061` → after: `L1049-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1049-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1049-L1052) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1060-L1061)

```diff
-       u: () => oe,
-       y: () => Se
+       t: () => Qt,
+       v: () => et,
+       w: () => Ot,
+       x: () => Tt
```

#### 96. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1063-L1064` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1054-L1055) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1063-L1064)

```diff
-     var le = je(11239),
-       Me = je(3940);
+     var Lt = ht(11541),
+       Rt = ht(4e3);
```

#### 97. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1080` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1070) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1080)

```diff
-         ...Object.fromEntries(Me.G.map((ee => [ee, "menu"])))
+         ...Object.fromEntries(Rt.I.map((tt => [tt, "menu"])))
```

#### 98. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1082` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1072) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1082)

```diff
-       Re = ee => Me.z.filter((Qe => ae[Qe] === ee)),
+       bt = tt => Rt.A.filter((pt => At[pt] === tt)),
```

#### 99. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1098` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1088) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1098)

```diff
-             } = ae && Me(ee) ? (0, le.H)(ae, je) : {
+             } = At && Rt(tt) ? (0, Lt.B)(At, ht) : {
```

#### 100. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1113` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1103) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1113)

```diff
-           return ne && Ye && !(0, le.o)(ne, Ye, 0) ? ["shop", "bag"].filter(Me) : [ee]
+           return Ut && Gt && !(0, Lt.l)(Ut, Gt, 0) ? ["shop", "bag"].filter(Rt) : [tt]
```

#### 101. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1121` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1111) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1121)

```diff
-       Ne = [...fe, ...Me.z.filter((ee => !fe.includes(ee) && !ae[ee]))],
+       Kt = [...ft, ...Rt.A.filter((tt => !ft.includes(tt) && !At[tt]))],
```

#### 102. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1125` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1115) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1125)

```diff
-         label: `hudLayout:${ee}`,
+         label: `hudLayout:${tt}`,
```

#### 103. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1147` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1137) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1147)

```diff
-   11249: (ee, Qe, je) => {
+   11549: (tt, pt, ht) => {
```

#### 104. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1150` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1140) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1150)

```diff
-       d: () => ne,
+       e: () => Ut,
```

#### 105. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1152-L1154` → after: `L1142-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1142-L1145) · [Before (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1152-L1154)

```diff
-       l: () => Me,
-       o: () => Re,
-       s: () => ie,
+       i: () => Rt,
+       m: () => bt,
+       q: () => Tt,
+       r: () => et,
```

#### 106. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1156-L1157` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1147) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1156-L1157)

```diff
-       w: () => Ke,
-       z: () => oe
+       x: () => kt
```

#### 107. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1159` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1149) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1159)

```diff
-     var le = je(3940);
+     var Lt = ht(4e3);
```

#### 108. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1183` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1173) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1183)

```diff
-       rowIcons: le.G,
+       rowIcons: Lt.I,
```

#### 109. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1196` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1186) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1196)

```diff
-         const ee = le.querySelector(`.TouchSlot${ne} > .TouchKey`);
+         const tt = Lt.querySelector(`.TouchSlot${Ut} > .TouchKey`);
```

#### 110. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1200` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1190) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1200)

```diff
-           const Qe = (null !== (Ye = null === (re = ee.querySelector(".TouchKeyLabel")) || void 0 === re ? void 0 : re.textContent) && void 0 !== Ye ? Ye : "").split(/\s+/).filter((ee => !/[\d\xd7]/.test(ee))).join(" ");
+           const pt = (null !== (Gt = null === (et = tt.querySelector(".TouchKeyLabel")) || void 0 === et ? void 0 : et.textContent) && void 0 !== Gt ? Gt : "").split(/\s+/).filter((tt => !/[\d\xd7]/.test(tt))).join(" ");
```

#### 111. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1205` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1195) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1205)

```diff
-           const je = ee.querySelector(`.InGameUi ${Qe}`);
+           const ht = tt.querySelector(`.InGameUi ${pt}`);
```

#### 112. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1210` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1200) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1210)

```diff
-         faces: Object.keys(ae).length > 0 ? ae : null,
+         faces: Object.keys(At).length > 0 ? At : null,
```

#### 113. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1215` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1205) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1215)

```diff
-         items: Ke.length > 0 ? Ke : null,
+         items: mt.length > 0 ? mt : null,
```

#### 114. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1250` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1240) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1250)

```diff
-   11241: (ee, Qe, je) => {
+   11544: (tt, pt, ht) => {
```

#### 115. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1253` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1243) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1253)

```diff
-       f: () => oe
+       g: () => kt
```

#### 116. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1255-L1258` → after: `L1245-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1245-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1245-L1248) · [Before (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1255-L1258)

```diff
-     var le = je(11239),
-       Me = je(11232),
-       ae = je(3940),
-       Re = je(3994);
+     var Lt = ht(11541),
+       Rt = ht(11537),
+       At = ht(4e3),
+       bt = ht(4066);
```

#### 117. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1262` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1252) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1262)

```diff
-         const le = (0, Me.u)(Qe).includes(ee) ? ee : (0, Me.u)(ee).includes(Qe) ? Qe : null;
+         const Lt = (0, Rt.p)(pt).includes(tt) ? tt : (0, Rt.p)(tt).includes(pt) ? pt : null;
```

#### 118. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1264-L1268` → after: `L1254-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1254-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1254-L1258) · [Before (L1264-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1264-L1268)

```diff
-         const ne = le === ee ? Qe : ee;
-         if ("menu" === le) return (0, Re.y)(ne, je.hudElements[ne]);
-         if ("hotbar" !== le || !(0, Me.F)(ne)) return !0;
-         if ((0, ae.L)(je.hudElements[ne]) || (0, ae.L)(je.hudElements.inventory)) return !1;
-         return !(je.hudLocked.includes(ne) || je.hudLocked.includes("inventory")) || (0, ae.J)(je.hudElements.hotbar)
+         const Ut = Lt === tt ? pt : tt;
+         if ("menu" === Lt) return (0, bt.w)(Ut, ht.hudElements[Ut]);
+         if ("hotbar" !== Lt || !(0, Rt.v)(Ut)) return !0;
+         if ((0, At.R)(ht.hudElements[Ut]) || (0, At.R)(ht.hudElements.inventory)) return !1;
+         return !(ht.hudLocked.includes(Ut) || ht.hudLocked.includes("inventory")) || (0, At.P)(ht.hudElements.hotbar)
```

#### 119. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1272` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1262) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1272)

```diff
-       const Ke = ee => (0, Me.O)(ee).some((ee => (0, ae.w)(je.hudElements, ee) || (0, Re.w)(ee, je, oe)));
+       const mt = tt => (0, Rt.B)(tt).some((tt => (0, At.w)(ht.hudElements, tt) || (0, bt.v)(tt, ht, kt)));
```

#### 120. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1276` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1266) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1276)

```diff
-           return "shop" === ee && 1 !== (null !== (Qe = null === (le = je.hudElements.bag) || void 0 === le ? void 0 : le[2]) && void 0 !== Qe ? Qe : 1) || (0, Me.O)(ee).some((ee => void 0 !== je.hudElements[ee]))
+           return "shop" === tt && 1 !== (null !== (pt = null === (Lt = ht.hudElements.bag) || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== pt ? pt : 1) || (0, Rt.B)(tt).some((tt => void 0 !== ht.hudElements[tt]))
```

#### 121. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1278` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/185.js#L1268) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/185.js#L1278)

```diff
-         Ae = Me.r.get(ee),
+         Ot = Rt.o.get(tt),
```
